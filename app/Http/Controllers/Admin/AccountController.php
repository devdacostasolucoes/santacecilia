<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Inertia\Inertia;
use Inertia\Response;

/** A própria conta: mudar a palavra-passe. */
class AccountController extends Controller
{
    public function show(): Response
    {
        return Inertia::render('admin/account');
    }

    public function update(Request $request): RedirectResponse
    {
        $request->validate([
            'current_password' => ['required', 'current_password'],
            'password' => ['required', 'string', 'min:10', 'confirmed', 'different:current_password'],
        ], [
            'current_password.required' => 'Indique a palavra-passe actual.',
            'current_password.current_password' => 'A palavra-passe actual está incorrecta.',
            'password.required' => 'Escolha uma nova palavra-passe.',
            'password.min' => 'A palavra-passe precisa de pelo menos 10 caracteres.',
            'password.confirmed' => 'As palavras-passe não coincidem.',
            'password.different' => 'A nova palavra-passe tem de ser diferente da actual.',
        ]);

        $request->user()->forceFill(['password' => Hash::make($request->string('password')->toString())])->save();

        return redirect()->route('admin.account')->with('success', 'Palavra-passe alterada.');
    }
}
