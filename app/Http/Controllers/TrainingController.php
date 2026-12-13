<?php

namespace App\Http\Controllers;

use App\Models\Course;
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
            'related' => $related->map->toFront()->values(),
        ]);
    }
}
