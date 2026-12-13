<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

/** Páginas públicas estáticas (o conteúdo vive no frontend). */
class PageController extends Controller
{
    public function specialties(): Response
    {
        return Inertia::render('specialties');
    }

    public function about(): Response
    {
        return Inertia::render('about');
    }
}
