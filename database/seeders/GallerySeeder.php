<?php

namespace Database\Seeders;

use App\Models\Photo;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\File;
use Illuminate\Support\Facades\Storage;

/** Importa as fotografias de resources/images/csc para a galeria (só se a galeria estiver vazia). */
class GallerySeeder extends Seeder
{
    public function run(): void
    {
        if (Photo::exists()) {
            return;
        }

        foreach (File::files(resource_path('images/csc')) as $i => $file) {
            if (! in_array(strtolower($file->getExtension()), ['jpg', 'jpeg', 'png', 'webp'], true)) {
                continue;
            }
            $title = ucfirst(str_replace(['-', '_'], ' ', preg_replace('/^\d+[-_]/', '', $file->getFilenameWithoutExtension())));
            $path = Storage::disk('public')->putFile('galeria', $file);
            Photo::create(['title' => $title, 'category' => 'Instalações', 'path' => $path, 'published' => true, 'featured' => $i < 3]);
        }
    }
}
