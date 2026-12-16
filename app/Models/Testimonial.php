<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Model;

class Testimonial extends Model
{
    protected $fillable = ['name', 'context', 'body', 'rating', 'course_id', 'status', 'featured', 'ip_hash'];

    protected function casts(): array
    {
        return ['featured' => 'boolean', 'rating' => 'integer'];
    }

    public function scopeApproved(Builder $q): Builder
    {
        return $q->where('status', 'approved');
    }

    public function toPublic(): array
    {
        return [
            'id' => $this->id, 'name' => $this->name, 'context' => $this->context, 'body' => $this->body,
            'rating' => $this->rating, 'featured' => $this->featured, 'created_at' => $this->created_at?->toIso8601String(),
        ];
    }

    public function toAdmin(): array
    {
        $course = $this->course_id ? Course::find($this->course_id) : null;

        return [...$this->toPublic(), 'status' => $this->status, 'course_title' => $course?->title];
    }
}
