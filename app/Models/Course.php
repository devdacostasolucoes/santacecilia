<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Str;

class Course extends Model
{
    public const MODES = ['Presencial', 'Online', 'Híbrido'];

    protected $fillable = [
        'slug', 'title', 'summary', 'description', 'category', 'mode', 'duration', 'starts_on',
        'schedule', 'price', 'seats', 'audience', 'cover_path', 'registration_open', 'published', 'sort_order',
    ];

    protected function casts(): array
    {
        return [
            'starts_on' => 'date',
            'seats' => 'integer',
            'sort_order' => 'integer',
            'registration_open' => 'boolean',
            'published' => 'boolean',
        ];
    }

    public function registrations()
    {
        return $this->hasMany(CourseRegistration::class);
    }

    /** Vagas por preencher (null = sem limite). Só conta inscrições não canceladas nem em lista de espera. */
    public function seatsLeft(): ?int
    {
        if ($this->seats === null) {
            return null;
        }

        return max(0, $this->seats - $this->registrations()->where('waitlist', false)->where('status', '!=', 'cancelled')->count());
    }

    public function scopePublished(Builder $q): Builder
    {
        return $q->where('published', true);
    }

    /** Próximas primeiro (por data de início), depois a ordem manual. */
    public function scopeOrdered(Builder $q): Builder
    {
        return $q->orderBy('sort_order')->orderByRaw('starts_on is null')->orderBy('starts_on')->orderBy('title');
    }

    public static function uniqueSlug(string $title, ?int $ignoreId = null): string
    {
        $base = Str::slug($title) ?: 'formacao';
        $slug = $base;
        $i = 2;
        while (static::where('slug', $slug)->when($ignoreId, fn ($q) => $q->where('id', '!=', $ignoreId))->exists()) {
            $slug = $base.'-'.$i++;
        }

        return $slug;
    }

    /** Forma esperada pelo frontend (resources/js/types: Course). */
    public function toFront(): array
    {
        return [
            'id' => $this->id,
            'slug' => $this->slug,
            'title' => $this->title,
            'summary' => $this->summary,
            'description' => $this->description,
            'category' => $this->category,
            'mode' => $this->mode,
            'duration' => $this->duration,
            'starts_on' => $this->starts_on?->format('Y-m-d'),
            'schedule' => $this->schedule,
            'price' => $this->price,
            'seats' => $this->seats,
            'audience' => $this->audience,
            'cover_url' => $this->cover_path ? '/storage/'.ltrim($this->cover_path, '/') : null,
            'registration_open' => $this->registration_open,
            'published' => $this->published,
            'sort_order' => $this->sort_order,
        ];
    }
}
