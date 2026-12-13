<?php

namespace App\Http\Controllers;

use App\Models\Photo;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function __invoke(): Response
    {
        // Imagem fixa (resources/images/hero.*) tem prioridade no frontend;
        // só se não existir é usada esta foto da galeria (destacada, senão a mais recente).
        $hero = Photo::published()->orderByDesc('featured')->latest()->first();

        return Inertia::render('home', ['heroPhoto' => $hero?->toFront()]);
    }
}
