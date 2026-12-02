<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\Photo;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function __invoke(): Response
    {
        $articles = Article::all();

        return Inertia::render('admin/dashboard', [
            'stats' => [
                'photos' => Photo::count(),
                'photosPublished' => Photo::published()->count(),
                'articles' => $articles->count(),
                'published' => $articles->where('state', 'published')->count(),
                'drafts' => $articles->where('state', 'draft')->count(),
                'scheduled' => $articles->where('state', 'scheduled')->count(),
            ],
            'recentArticles' => Article::with('author')->latest()->limit(5)->get()->map->toSummary()->values(),
            'recentPhotos' => Photo::latest()->limit(6)->get()->map->toFront()->values(),
        ]);
    }
}
