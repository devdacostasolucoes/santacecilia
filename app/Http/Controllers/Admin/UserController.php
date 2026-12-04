<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use App\Services\UserInvitations;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

/** Gestão de utilizadores: só o perfil admin (ver routes/web.php). Não há registo público. */
class UserController extends Controller
{
    private const ROLES = ['admin', 'comercial'];

    public function __construct(private UserInvitations $invitations)
    {
    }

    public function index(Request $request): Response
    {
        return Inertia::render('admin/users/index', [
            'users' => User::orderBy('name')->get()->map(fn (User $u) => $this->present($u, $request->user()))->values(),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email:rfc', 'max:150', 'unique:users,email'],
            'role' => ['required', Rule::in(self::ROLES)],
        ], [
            'name.required' => 'Indique o nome.',
            'email.required' => 'Indique o email.',
            'email.email' => 'Indique um email válido.',
            'email.unique' => 'Já existe um utilizador com este email.',
            'role.in' => 'Perfil inválido.',
        ]);

        $user = new User();
        // A palavra-passe aleatória nunca é conhecida: a pessoa define a sua através do convite.
        $user->forceFill([
            'name' => $data['name'],
            'email' => strtolower($data['email']),
            'role' => $data['role'],
            'active' => false, // passa a activo quando aceitar o convite
            'password' => Hash::make(str()->random(40)),
        ]);
        $user->save();

        return $this->invitationResult($user, 'Convite enviado para '.$user->email.'.');
    }

    public function update(Request $request, User $user): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['sometimes', 'required', 'string', 'max:120'],
            'role' => ['sometimes', Rule::in(self::ROLES)],
            'active' => ['sometimes', 'boolean'],
        ]);

        $deactivating = array_key_exists('active', $data) && ! $data['active'] && $user->active;
        $demoting = ($data['role'] ?? $user->role) !== 'admin' && $user->role === 'admin';

        if ($deactivating && $user->is($request->user())) {
            return back()->with('error', 'Não pode desactivar a sua própria conta.');
        }

        // Nunca deixar o sistema sem administradores activos.
        if (($deactivating || $demoting) && $user->role === 'admin' && $this->activeAdmins()->where('id', '!=', $user->id)->doesntExist()) {
            return back()->with('error', 'Tem de existir pelo menos um administrador activo.');
        }

        // Reactivar quem nunca chegou a definir palavra-passe = enviar-lhe novo convite.
        if (array_key_exists('active', $data) && $data['active'] && ! $user->activated_at) {
            return $this->invitationResult($user, 'Convite enviado para '.$user->email.'.');
        }

        $user->forceFill(collect($data)->only(['name', 'role', 'active'])->all())->save();

        if ($deactivating) {
            // termina as sessões abertas dessa conta (EnsureRole também a verifica a cada pedido)
            $user->forceFill(['invitation_token' => null, 'invitation_expires_at' => null, 'remember_token' => null])->save();
        }

        return redirect()->route('admin.users')->with('success', 'Alterações guardadas.');
    }

    /** Reenviar o convite (conta por activar) ou enviar ligação de reposição de palavra-passe (conta activa). */
    public function invite(User $user): RedirectResponse
    {
        if (! $user->active && $user->activated_at) {
            return back()->with('error', 'Esta conta está desactivada. Reactive-a primeiro.');
        }

        return $this->invitationResult($user, $user->activated_at ? 'Ligação para repor a palavra-passe enviada.' : 'Convite reenviado.');
    }

    private function invitationResult(User $user, string $success): RedirectResponse
    {
        return $this->invitations->send($user)
            ? redirect()->route('admin.users')->with('success', $success)
            : redirect()->route('admin.users')->with('error', 'A conta foi criada, mas não foi possível enviar o email. Verifique a configuração de email e use "Reenviar convite".');
    }

    private function activeAdmins()
    {
        return User::where('role', 'admin')->where('active', true)->whereNotNull('activated_at');
    }

    private function present(User $u, User $me): array
    {
        return [
            'id' => $u->id,
            'name' => $u->name,
            'email' => $u->email,
            'role' => $u->role,
            'status' => ! $u->activated_at ? 'invited' : ($u->active ? 'active' : 'inactive'),
            'invited_at' => ! $u->activated_at ? $u->invited_at?->toIso8601String() : null,
            'is_self' => $u->is($me),
        ];
    }
}
