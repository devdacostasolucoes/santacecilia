<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

/**
 * Cria os acessos iniciais. Defina as palavras-passe no .env (SEED_ADMIN_PASSWORD, SEED_COMERCIAL_PASSWORD)
 * antes de correr; se faltarem, são geradas ao acaso e mostradas uma única vez.
 */
class UserSeeder extends Seeder
{
    public function run(): void
    {
        foreach ([
            ['Administração Santa Cecília', env('SEED_ADMIN_EMAIL', 'admin@santacecilia.ao'), 'admin', env('SEED_ADMIN_PASSWORD')],
            ['Equipa Comercial', env('SEED_COMERCIAL_EMAIL', 'comercial@santacecilia.ao'), 'comercial', env('SEED_COMERCIAL_PASSWORD')],
        ] as [$name, $email, $role, $password]) {
            if (User::where('email', $email)->exists()) {
                continue;
            }
            $generated = $password ?: str()->random(14);
            (new User())->forceFill(['name' => $name, 'email' => $email, 'role' => $role, 'active' => true, 'activated_at' => now(), 'password' => Hash::make($generated)])->save();
            $this->command?->info("{$role}: {$email} / ".($password ? '(a definida no .env)' : $generated));
        }
    }
}
