<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Services\UserInvitations;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use Inertia\Response;

class InvitationController extends Controller
{
    public function __construct(private UserInvitations $invitations)
    {
    }

    public function show(string $token): Response|RedirectResponse
    {
        $user = $this->invitations->find($token);

        if (! $user) {
            return $this->invalid();
        }

        return Inertia::render('auth/accept-invite', ['token' => $token, 'name' => $user->name, 'email' => $user->email]);
    }

    public function store(Request $request, string $token): RedirectResponse
    {
        $user = $this->invitations->find($token);

        if (! $user) {
            return $this->invalid();
        }

        $request->validate(
            ['password' => ['required', 'string', 'min:10', 'confirmed']],
            [
                'password.required' => 'Escolha uma palavra-passe.',
                'password.min' => 'A palavra-passe precisa de pelo menos 10 caracteres.',
                'password.confirmed' => 'As palavras-passe não coincidem.',
            ],
        );

        $this->invitations->accept($user, $request->string('password')->toString());

        Auth::login($user);
        $request->session()->regenerate();

        return redirect()->route('admin.dashboard')->with('success', 'Conta activada. Bem-vindo(a)!');
    }

    private function invalid(): RedirectResponse
    {
        return redirect()->route('login')->with('error', 'Este convite já não é válido. Peça um novo ao administrador.');
    }
}
