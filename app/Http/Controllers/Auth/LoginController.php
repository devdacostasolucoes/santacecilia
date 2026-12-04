<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Validation\ValidationException;
use Inertia\Inertia;
use Inertia\Response;

class LoginController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('auth/login');
    }

    public function store(Request $request): RedirectResponse
    {
        $credentials = $request->validate([
            'email' => ['required', 'email'],
            'password' => ['required'],
        ]);

        // Só entram os perfis previstos; o limitador de tentativas protege contra força bruta.
        if (! Auth::attempt($credentials + ['active' => true], $request->boolean('remember'))
            || ! in_array(Auth::user()->role, ['admin', 'comercial'], true)) {
            Auth::logout();
            throw ValidationException::withMessages(['email' => 'Estes dados não coincidem com os nossos registos.']);
        }

        $request->session()->regenerate();

        return redirect()->intended(route('admin.dashboard'))->with('success', 'Bem-vindo, '.explode(' ', Auth::user()->name)[0].'.');
    }

    public function destroy(Request $request): RedirectResponse
    {
        Auth::logout();
        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return redirect('/');
    }
}
