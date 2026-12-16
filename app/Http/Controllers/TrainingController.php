<?php

namespace App\Http\Controllers;

use App\Models\Course;
use App\Models\Testimonial;
use Inertia\Inertia;
use Inertia\Response;

class TrainingController extends Controller
{
    public function index(): Response
    {
        $courses = Course::published()->ordered()->get();

        return Inertia::render('training/index', [
            'courses' => $courses->map->toFront()->values(),
            'categories' => $courses->pluck('category')->filter()->unique()->values(),
        ]);
    }

    public function show(string $slug): Response
    {
        $course = Course::published()->where('slug', $slug)->firstOrFail();

        $related = Course::published()->where('id', '!=', $course->id)
            ->when($course->category, fn ($q) => $q->where('category', $course->category))
            ->ordered()->limit(3)->get();

        return Inertia::render('training/show', [
            'course' => $course->toFront(),
            'seats_left' => $course->seatsLeft(),
            'testimonials' => Testimonial::approved()->where('course_id', $course->id)->latest()->limit(20)->get()->map->toPublic()->values(),
            'related' => $related->map->toFront()->values(),
        ]);
    }
}
