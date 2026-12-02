<?php

namespace App\Http\Controllers;

use App\Models\Article;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class NewsController extends Controller
{
    public function index(Request $request): Response
    {
        $category = $request->string('category')->toString() ?: null;

        $articles = Article::live()->with('author')
            ->when($category, fn ($q) => $q->where('category', $category))
            ->orderByDesc('featured')->orderByDesc('published_at')
            ->paginate(6)->withQueryString()
            ->through(fn (Article $a) => $a->toSummary());

        return Inertia::render('news/index', [
            'articles' => $articles,
            'categories' => Article::live()->whereNotNull('category')->distinct()->orderBy('category')->pluck('category'),
            'filters' => ['category' => $category],
        ]);
    }

    public function show(string $slug): Response
    {
        $article = Article::live()->with('author')->where('slug', $slug)->firstOrFail();

        return Inertia::render('news/show', [
            'article' => $article->toFront(),
            'related' => Article::live()->with('author')->where('id', '!=', $article->id)
                ->orderByDesc('published_at')->limit(3)->get()->map->toSummary()->values(),
        ]);
    }
}
