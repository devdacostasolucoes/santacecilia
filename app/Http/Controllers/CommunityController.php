<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\Testimonial;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CommunityController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('community', [
            'testimonials' => Testimonial::approved()->orderByDesc('featured')->latest()->limit(60)->get()->map->toPublic()->values(),
            'courses' => Course::published()->ordered()->get(['id', 'title'])->map(fn ($c) => ['id' => $c->id, 'title' => $c->title])->values(),
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:80'],
            'context' => ['nullable', 'string', 'max:120'],
            'body' => ['required', 'string', 'min:10', 'max:1000'],
            'rating' => ['nullable', 'integer', 'between:1,5'],
            'course_id' => ['nullable', 'integer', 'exists:courses,id'],
            'consent' => ['accepted'],
            'website' => ['nullable', 'max:0'],
        ], [
            'name.required' => 'Indique o seu nome.',
            'body.required' => 'Escreva o seu testemunho.',
            'body.min' => 'Conte-nos um pouco mais (mínimo 10 caracteres).',
            'consent.accepted' => 'Precisamos da sua autorização para publicar o testemunho.',
        ]);

        Testimonial::create([
            'name' => strip_tags($data['name']),
            'context' => isset($data['context']) ? strip_tags($data['context']) : null,
            'body' => strip_tags($data['body']),
            'rating' => $data['rating'] ?? null,
            'course_id' => $data['course_id'] ?? null,
            'ip_hash' => hash('sha256', $request->ip().config('app.key')),
        ]);

        return response()->json(['message' => 'Obrigado pelo seu testemunho! Será publicado depois de revisto pela equipa.'], 201);
    }
}
