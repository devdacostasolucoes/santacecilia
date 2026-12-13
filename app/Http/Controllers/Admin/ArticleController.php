<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\ArticleRequest;
use App\Models\Article;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class ArticleController extends Controller
{
    public function index(Request $request): Response
    {
        $status = $request->string('status')->toString();
        $q = trim($request->string('q')->toString());

        $query = Article::with('author')->latest('id')
            ->when($q !== '', fn ($b) => $b->where('title', 'like', "%{$q}%"))
            ->when($status === 'draft', fn ($b) => $b->where('status', '!=', 'published'))
            ->when($status === 'published', fn ($b) => $b->live())
            ->when($status === 'scheduled', fn ($b) => $b->where('status', 'published')->where('published_at', '>', now()));

        $all = Article::all();

        return Inertia::render('admin/news/index', [
            'articles' => $query->paginate(8)->withQueryString()->through(fn (Article $a) => $a->toSummary()),
            'filters' => ['status' => $status ?: null, 'q' => $q ?: null],
            'counts' => [
                'all' => $all->count(),
                'published' => $all->where('state', 'published')->count(),
                'scheduled' => $all->where('state', 'scheduled')->count(),
                'draft' => $all->where('state', 'draft')->count(),
            ],
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('admin/news/create', ['article' => null, 'categories' => $this->categories()]);
    }

    public function edit(Article $article): Response
    {
        return Inertia::render('admin/news/edit', ['article' => $article->load('author')->toFront(), 'categories' => $this->categories()]);
    }

    public function store(ArticleRequest $request): RedirectResponse
    {
        $data = $this->payload($request);
        $data['slug'] = Article::uniqueSlug($data['title']);
        $data['user_id'] = $request->user()->id;

        $article = Article::create($data);

        return redirect()->route('admin.news')->with('success', $this->message($article));
    }

    public function update(ArticleRequest $request, Article $article): RedirectResponse
    {
        $data = $this->payload($request, $article);

        if ($request->boolean('remove_cover') || $request->hasFile('cover')) {
            $article->cover_path && Storage::disk('public')->delete($article->cover_path);
        }

        $article->update($data); // o endereço (slug) não muda, para não partir ligações já partilhadas

        return redirect()->route('admin.news')->with('success', $this->message($article->fresh()));
    }

    public function destroy(Article $article): RedirectResponse
    {
        $article->cover_path && Storage::disk('public')->delete($article->cover_path);
        $article->delete();

        return redirect()->route('admin.news')->with('success', 'Notícia removida.');
    }

    /** Converte o pedido validado nas colunas da tabela. */
    private function payload(ArticleRequest $request, ?Article $article = null): array
    {
        $v = $request->validated();
        $status = $v['status'];
        $body = $v['body'] ?? '';

        $data = [
            'title' => $v['title'],
            'category' => $v['category'] ?? null,
            'excerpt' => ($v['excerpt'] ?? null) ?: Str::limit(trim(strip_tags(preg_replace('/[#>*_`\-]/', '', $body))), 160) ?: null,
            'body' => $body,
            'status' => $status,
            'featured' => $request->boolean('featured'),
            // vazio = publicar já; datetime-local chega na hora local (APP_TIMEZONE=Africa/Luanda)
            // publish_now = agora; senão a data escolhida; senão mantém a existente; senão agora
            'published_at' => $status === 'draft' ? null : ($request->boolean('publish_now') ? now() : (($v['published_at'] ?? null) ?: ($article?->published_at ?? now()))),
        ];

        if ($request->hasFile('cover')) {
            $data['cover_path'] = $request->file('cover')->store('noticias', 'public');
        } elseif ($request->boolean('remove_cover')) {
            $data['cover_path'] = null;
        }

        return $data;
    }

    private function message(Article $a): string
    {
        return match ($a->state) {
            'draft' => 'Rascunho guardado.',
            'scheduled' => 'Publicação agendada.',
            default => 'Notícia publicada.',
        };
    }

    private function categories(): array
    {
        return collect(Article::CATEGORIES)->merge(Article::whereNotNull('category')->distinct()->pluck('category'))->unique()->values()->all();
    }
}
