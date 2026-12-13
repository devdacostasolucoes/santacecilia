<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\CourseRequest;
use App\Models\Course;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class CourseController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/courses/index', [
            'courses' => Course::orderByDesc('created_at')->get()->map->toFront()->values(),
            'categories' => Course::whereNotNull('category')->distinct()->pluck('category')->values(),
        ]);
    }

    public function store(CourseRequest $request): RedirectResponse
    {
        $data = $request->safe()->except(['cover', 'remove_cover']);
        $data['slug'] = Course::uniqueSlug($data['title']);

        if ($request->hasFile('cover')) {
            $data['cover_path'] = $request->file('cover')->store('formacao', 'public');
        }

        Course::create($data);

        return redirect()->route('admin.courses')->with('success', 'Formação guardada.');
    }

    public function update(CourseRequest $request, Course $course): RedirectResponse
    {
        $data = $request->safe()->except(['cover', 'remove_cover']);

        if (isset($data['title']) && $data['title'] !== $course->title) {
            $data['slug'] = Course::uniqueSlug($data['title'], $course->id);
        }

        if ($request->hasFile('cover')) {
            $this->forget($course->cover_path);
            $data['cover_path'] = $request->file('cover')->store('formacao', 'public');
        } elseif ($request->boolean('remove_cover')) {
            $this->forget($course->cover_path);
            $data['cover_path'] = null;
        }

        $course->update($data);

        return redirect()->route('admin.courses')->with('success', 'Alterações guardadas.');
    }

    public function destroy(Course $course): RedirectResponse
    {
        $this->forget($course->cover_path);
        $course->delete();

        return redirect()->route('admin.courses')->with('success', 'Formação removida.');
    }

    private function forget(?string $path): void
    {
        if ($path) {
            Storage::disk('public')->delete($path);
        }
    }
}
