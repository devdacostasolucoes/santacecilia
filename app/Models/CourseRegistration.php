<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class CourseRegistration extends Model
{
    public const STATUSES = ['new', 'contacted', 'confirmed', 'cancelled'];

    protected $fillable = ['course_id', 'name', 'phone', 'email', 'notes', 'waitlist', 'status'];

    protected function casts(): array
    {
        return ['waitlist' => 'boolean'];
    }

    public function course()
    {
        return $this->belongsTo(Course::class);
    }

    public function toAdmin(): array
    {
        return [
            'id' => $this->id, 'course_id' => $this->course_id, 'course_title' => $this->course?->title ?? '(removida)',
            'name' => $this->name, 'phone' => $this->phone, 'email' => $this->email, 'notes' => $this->notes,
            'waitlist' => $this->waitlist, 'status' => $this->status, 'created_at' => $this->created_at?->toIso8601String(),
        ];
    }
}
