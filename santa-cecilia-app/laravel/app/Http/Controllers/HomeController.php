<?php

namespace App\Http\Controllers;

use App\Models\Article;
use App\Models\Photo;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('home', [
            'photos' => Photo::published()->orderByDesc('featured')->latest()->limit(12)->get()->map->toFront()->values(),
            'news' => Article::live()->with('author')->orderByDesc('featured')->orderByDesc('published_at')->limit(3)->get()->map->toSummary()->values(),
        ]);
    }
}
