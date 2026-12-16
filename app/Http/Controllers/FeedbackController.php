<?php

namespace App\Http\Controllers;

use App\Models\FeedbackMessage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

/** Reclamações, sugestões e elogios. Nunca são mostrados ao público. */
class FeedbackController extends Controller
{
    public function show(): Response
    {
        return Inertia::render('feedback');
    }

    public function store(Request $request): JsonResponse
    {
        $data = $request->validate([
            'type' => ['required', Rule::in(FeedbackMessage::TYPES)],
            'name' => ['nullable', 'string', 'max:120'],
            'contact' => ['nullable', 'string', 'max:150'],
            'subject' => ['required', 'string', 'max:150'],
            'message' => ['required', 'string', 'min:10', 'max:4000'],
            'consent' => ['accepted'],
            'website' => ['nullable', 'max:0'],
        ], [
            'type.required' => 'Escolha o tipo de mensagem.',
            'subject.required' => 'Indique o assunto.',
            'message.required' => 'Escreva a sua mensagem.',
            'message.min' => 'Conte-nos um pouco mais (mínimo 10 caracteres).',
            'consent.accepted' => 'Precisamos da sua autorização para tratar estes dados.',
        ]);

        $msg = FeedbackMessage::create([
            'reference' => FeedbackMessage::newReference(),
            'type' => $data['type'],
            'name' => isset($data['name']) ? strip_tags($data['name']) : null,
            'contact' => isset($data['contact']) ? strip_tags($data['contact']) : null,
            'subject' => strip_tags($data['subject']),
            'message' => strip_tags($data['message']),
            'ip_hash' => hash('sha256', $request->ip().config('app.key')),
        ]);

        return response()->json(['message' => 'Mensagem recebida. Guarde o seu código de referência.', 'reference' => $msg->reference], 201);
    }
}
