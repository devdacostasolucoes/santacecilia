<?php

namespace App\Http\Middleware;

use App\Models\Comment;
use App\Models\CourseRegistration;
use App\Models\FeedbackMessage;
use App\Models\Testimonial;
use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /** Props partilhadas por todas as páginas (resources/js/types: SharedProps). */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'auth' => [
                'user' => $request->user()?->only('id', 'name', 'email', 'role'),
            ],
            // Contadores do que espera atenção (só para quem está na área reservada)
            'pending' => fn () => $request->user() ? [
                'comments' => Comment::where('status', 'pending')->count(),
                'testimonials' => Testimonial::where('status', 'pending')->count(),
                'registrations' => CourseRegistration::where('status', 'new')->count(),
                'feedback' => $request->user()->role === 'admin' ? FeedbackMessage::where('status', 'new')->count() : 0,
            ] : null,
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
            ],
        ];
    }
}
