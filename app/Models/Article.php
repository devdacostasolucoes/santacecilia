<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class Article extends Model
{
    public const CATEGORIES = ['Novidades', 'Saúde', 'Formação', 'Comunicados'];

    protected $fillable = ['slug', 'title', 'category', 'excerpt', 'body', 'cover_path', 'status', 'published_at', 'featured', 'user_id'];

    protected function casts(): array
    {
        return ['published_at' => 'datetime', 'featured' => 'boolean'];
    }

    public function author()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    /** Visível ao público: publicada e com data já atingida (as agendadas aparecem sozinhas). */
    public function scopeLive(Builder $q): Builder
    {
        return $q->where('status', 'published')->where('published_at', '<=', now());
    }

    /** draft | scheduled | published */
    public function getStateAttribute(): string
    {
        if ($this->status !== 'published') {
            return 'draft';
        }

        return $this->published_at && $this->published_at->isFuture() ? 'scheduled' : 'published';
    }

    public static function uniqueSlug(string $title, ?int $ignoreId = null): string
    {
        $base = Str::slug($title) ?: 'noticia';
        $slug = $base;
        $i = 2;
        while (static::where('slug', $slug)->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))->exists()) {
            $slug = $base.'-'.$i++;
        }

        return $slug;
    }

    /** ArticleSummary (listas). */
    public function toSummary(): array
    {
        return [
            'id' => $this->id,
            'slug' => $this->slug,
            'title' => $this->title,
            'excerpt' => $this->excerpt,
            'category' => $this->category,
            'cover_url' => $this->cover_path ? Storage::disk('public')->url($this->cover_path) : null,
            'state' => $this->state,
            'published_at' => $this->published_at?->toIso8601String(),
            'featured' => $this->featured,
            'author' => $this->author?->name,
        ];
    }

    /** Article (detalhe e edição). */
    public function toFront(): array
    {
        return $this->toSummary() + [
            'body' => $this->body ?? '',
            'created_at' => $this->created_at?->toIso8601String(),
            'updated_at' => $this->updated_at?->toIso8601String(),
        ];
    }
}
