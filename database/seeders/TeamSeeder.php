<?php

namespace Database\Seeders;

use App\Models\TeamMember;
use Illuminate\Database\Seeder;

/**
 * Nomes do relatório anual, como ponto de partida. Ficam OCULTOS (published=false):
 * confirme os dados em Admin → Equipa e só depois marque «Visível no site».
 * Executar: php artisan db:seed --class=TeamSeeder
 */
class TeamSeeder extends Seeder
{
    public function run(): void
    {
        $people = [
            ['Direcção', 'Hilária Nasoma Cambinda', null, 'Directora Geral'],
            ['Direcção', 'José Teófilo Salizi', 'Dr.', 'Director Clínico'],
            ['Direcção', 'Engrácia Rosa Pedro Gil', null, 'Directora de Enfermagem'],
            ['Direcção', 'Rui Amilton Puna', null, 'Director Administrativo e Financeiro'],
            ['Corpo clínico', 'Maria de Araujo Garcia', 'Dra.', 'Ginecologia e Obstetrícia'],
            ['Corpo clínico', 'Maria Alzira de Sousa Francisco', 'Dra.', 'Pediatria'],
            ['Corpo clínico', 'Osvaldo António Kiende Lourenço', 'Dr.', 'Cardiologia'],
            ['Corpo clínico', 'Afonso Ntoto', 'Dr.', 'Ortopedia'],
            ['Corpo clínico', 'Júlio Argamonte Diaz', 'Dr.', 'Neurocirurgia'],
            ['Corpo clínico', 'Luísa Augusto Teixeira', 'Dra.', 'Urologia'],
            ['Corpo clínico', 'Mirian Domingas da Cruz Francisco', 'Dra.', 'Estomatologia'],
            ['Corpo clínico', 'Jacinto Miguel Domingos', 'Dr.', 'Medicina Interna'],
            ['Corpo clínico', 'Manuel António Dala', 'Dr.', 'Medicina Geral e Familiar'],
        ];

        foreach ($people as $i => [$dept, $name, $title, $role]) {
            if (TeamMember::where('name', $name)->exists()) {
                continue;
            }
            TeamMember::create([
                'slug' => TeamMember::uniqueSlug($name),
                'name' => $name,
                'title' => $title,
                'role' => $role,
                'department' => $dept,
                'sort_order' => $i + 1,
                'published' => false,
            ]);
        }
    }
}
