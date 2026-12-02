<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Photo extends Model
{
    public const CATEGORIES = ['Instalações', 'Equipa', 'Formação', 'Eventos'];

    protected $fillable = ['title', 'description', 'category', 'path', 'published', 'featured', 'user_id'];

    protected function casts(): array
    {
        return ['published' => 'boolean', 'featured' => 'boolean'];
    }

    public function scopePublished(Builder $q): Builder
    {
        return $q->where('published', true);
    }

    /** Forma esperada pelo frontend (resources/js/types: Photo). */
    public function toFront(): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'description' => $this->description,
            'category' => $this->category,
            'url' => Storage::disk('public')->url($this->path),
            'published' => $this->published,
            'featured' => $this->featured,
            'created_at' => $this->created_at?->toIso8601String(),
        ];
    }
}
