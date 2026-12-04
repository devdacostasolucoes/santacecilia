<?php

namespace App\Services;

use App\Mail\UserInvitation;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Str;

/**
 * Convites e reposição de palavra-passe por email.
 * O token só existe em claro no email; na base de dados fica o hash (sha256).
 */
class UserInvitations
{
    public const VALID_DAYS = 7;

    /** Gera um novo token, guarda-o e envia o email. Devolve false se o envio falhar. */
    public function send(User $user): bool
    {
        $raw = Str::random(48);

        $user->forceFill([
            'invitation_token' => hash('sha256', $raw),
            'invited_at' => now(),
            'invitation_expires_at' => now()->addDays(self::VALID_DAYS),
        ])->save();

        try {
            Mail::to($user->email)->send(new UserInvitation($user, route('invitation.show', $raw), self::VALID_DAYS));

            return true;
        } catch (\Throwable $e) {
            report($e);

            return false;
        }
    }

    /** Encontra o utilizador de um token ainda válido. */
    public function find(string $raw): ?User
    {
        return User::where('invitation_token', hash('sha256', $raw))
            ->where('invitation_expires_at', '>', now())
            ->first();
    }

    /** Define a palavra-passe, activa a conta e invalida o token. */
    public function accept(User $user, string $password): void
    {
        $user->forceFill([
            'password' => Hash::make($password),
            'active' => true,
            'activated_at' => $user->activated_at ?? now(),
            'invitation_token' => null,
            'invitation_expires_at' => null,
            'email_verified_at' => $user->email_verified_at ?? now(),
        ])->save();
    }
}
