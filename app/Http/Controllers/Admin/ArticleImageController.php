<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

/** Envio de imagens para dentro do texto de uma notícia (editor). Devolve o endereço público. */
class ArticleImageController extends Controller
{
    public function __invoke(Request $request): JsonResponse
    {
        $request->validate(
            ['image' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120']],
            [
                'image.required' => 'Escolha uma imagem.',
                'image.uploaded' => 'Não foi possível enviar a imagem. Provavelmente é maior do que o limite do servidor.',
                'image.image' => 'O ficheiro tem de ser uma imagem.',
                'image.mimes' => 'Use JPG, PNG ou WebP.',
                'image.max' => 'A imagem não pode ter mais de 5 MB.',
            ],
        );

        $path = $request->file('image')->store('noticias/corpo', 'public');

        return response()->json(['url' => '/storage/'.$path]);
    }
}
