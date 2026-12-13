<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class TeamMember extends Model
{
    public const DEPARTMENTS = ['Direcção', 'Corpo clínico', 'Enfermagem', 'Apoio'];

    protected $fillable = [
        'slug', 'name', 'title', 'role', 'department', 'photo_path', 'summary',
        'bio', 'experience', 'education', 'cv_path', 'sort_order', 'published',
    ];

    protected function casts(): array
    {
        return ['published' => 'boolean', 'sort_order' => 'integer'];
    }

    public function scopePublished(Builder $q): Builder
    {
        return $q->where('published', true);
    }

    public static function uniqueSlug(string $name, ?int $ignoreId = null): string
    {
        $base = Str::slug($name) ?: 'profissional';
        $slug = $base;
        $i = 2;
        while (static::where('slug', $slug)->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))->exists()) {
            $slug = $base.'-'.$i++;
        }

        return $slug;
    }

    /** Forma esperada pelo frontend (resources/js/types: TeamMember). */
    public function toFront(): array
    {
        return [
            'id' => $this->id,
            'slug' => $this->slug,
            'name' => $this->name,
            'title' => $this->title,
            'role' => $this->role,
            'department' => $this->department,
            'photo_url' => $this->photo_path ? '/storage/'.ltrim($this->photo_path, '/') : null,
            'summary' => $this->summary,
            'bio' => $this->bio,
            'experience' => $this->experience,
            'education' => $this->education,
            'cv_url' => $this->cv_path ? '/storage/'.ltrim($this->cv_path, '/') : null,
            'sort_order' => $this->sort_order,
            'published' => $this->published,
        ];
    }
}
