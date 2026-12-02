<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\PhotoRequest;
use App\Models\Photo;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class PhotoController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('admin/gallery/index', [
            'photos' => Photo::latest()->get()->map->toFront()->values(),
            'categories' => collect(Photo::CATEGORIES)->merge(Photo::distinct()->pluck('category'))->unique()->values(),
        ]);
    }

    public function store(PhotoRequest $request): RedirectResponse
    {
        $data = $request->safe()->except('image');
        $data['path'] = $request->file('image')->store('galeria', 'public');
        $data['user_id'] = $request->user()->id;

        Photo::create($data);

        return redirect()->route('admin.gallery')->with('success', 'Fotografia adicionada.');
    }

    public function update(PhotoRequest $request, Photo $photo): RedirectResponse
    {
        $data = $request->safe()->except('image');

        if ($request->hasFile('image')) {
            Storage::disk('public')->delete($photo->path);
            $data['path'] = $request->file('image')->store('galeria', 'public');
        }

        $photo->update($data);

        return redirect()->route('admin.gallery')->with('success', 'Alterações guardadas.');
    }

    public function destroy(Photo $photo): RedirectResponse
    {
        Storage::disk('public')->delete($photo->path);
        $photo->delete();

        return redirect()->route('admin.gallery')->with('success', 'Fotografia removida.');
    }
}
