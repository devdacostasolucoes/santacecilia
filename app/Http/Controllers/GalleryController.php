<?php

namespace App\Http\Controllers;

use App\Models\Photo;
use Inertia\Inertia;
use Inertia\Response;

class GalleryController extends Controller
{
    public function __invoke(): Response
    {
        $photos = Photo::published()->orderByDesc('featured')->latest()->get();

        return Inertia::render('gallery/index', [
            'photos' => $photos->map->toFront()->values(),
            'categories' => $photos->pluck('category')->unique()->values(),
        ]);
    }
}
