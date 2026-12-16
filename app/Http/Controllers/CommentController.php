<?php

namespace App\Http\Controllers;

use App\Models\Comment;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/** API JSON dos comentários públicos (noticia | foto | formacao). Novos comentários ficam pendentes até serem aprovados. */
class CommentController extends Controller
{
    public function index(string $type, int $id): JsonResponse
    {
        abort_unless(Comment::publicTarget($type, $id), 404);

        $comments = Comment::approved()->where('target_type', $type)->where('target_id', $id)->oldest()->limit(200)->get();

        return response()->json(['comments' => $comments->map->toPublic()->values()]);
    }

    public function store(Request $request, string $type, int $id): JsonResponse
    {
        abort_unless(Comment::publicTarget($type, $id), 404);

        $data = $request->validate([
            'name' => ['required', 'string', 'max:80'],
            'body' => ['required', 'string', 'min:3', 'max:1000'],
            'consent' => ['accepted'],
            'website' => ['nullable', 'max:0'], // armadilha para robôs
        ], [
            'name.required' => 'Indique o seu nome.',
            'body.required' => 'Escreva o comentário.',
            'body.min' => 'O comentário é demasiado curto.',
            'body.max' => 'O comentário pode ter até 1000 caracteres.',
            'consent.accepted' => 'Aceite que o seu nome e comentário sejam mostrados.',
        ]);

        Comment::create([
            'target_type' => $type, 'target_id' => $id,
            'author_name' => strip_tags($data['name']), 'body' => strip_tags($data['body']),
            'ip_hash' => hash('sha256', $request->ip().config('app.key')),
        ]);

        return response()->json(['message' => 'Obrigado! O seu comentário será publicado depois de revisto pela equipa.'], 201);
    }
}
