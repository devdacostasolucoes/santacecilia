<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class Comment extends Model
{
    /** Chave pública (URL) → modelo. */
    public const TARGETS = ['noticia' => Article::class, 'foto' => Photo::class, 'formacao' => Course::class];

    protected $fillable = ['target_type', 'target_id', 'author_name', 'body', 'status', 'ip_hash'];

    public function scopeApproved(Builder $q): Builder
    {
        return $q->where('status', 'approved');
    }

    /** Alvo existente e visível ao público, ou null. */
    public static function publicTarget(string $type, int $id): ?Model
    {
        $class = self::TARGETS[$type] ?? null;
        if (! $class) {
            return null;
        }

        return match ($type) {
            'noticia' => Article::live()->find($id),
            default => $class::published()->find($id),
        };
    }

    public function toPublic(): array
    {
        return ['id' => $this->id, 'author' => $this->author_name, 'body' => $this->body, 'created_at' => $this->created_at?->toIso8601String()];
    }

    public function toAdmin(): array
    {
        $class = self::TARGETS[$this->target_type] ?? null;
        $t = $class ? $class::find($this->target_id) : null;
        $target = match ($this->target_type) {
            'noticia' => $t ? ['label' => 'Notícia', 'title' => $t->title, 'url' => '/noticias/'.$t->slug] : null,
            'foto' => $t ? ['label' => 'Fotografia', 'title' => $t->title, 'url' => '/galeria'] : null,
            'formacao' => $t ? ['label' => 'Formação', 'title' => $t->title, 'url' => '/formacao/'.$t->slug] : null,
            default => null,
        };

        return [...$this->toPublic(), 'status' => $this->status, 'target' => $target];
    }
}
