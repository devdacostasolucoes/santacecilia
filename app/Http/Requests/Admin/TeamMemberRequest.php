<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class TeamMemberRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // controlado por role:admin,comercial
    }

    public function rules(): array
    {
        // "sometimes" permite actualizações parciais (ex.: só mostrar/ocultar a partir da lista).
        $req = $this->isMethod('post') ? 'required' : 'sometimes';

        return [
            'name' => [$req, 'string', 'max:150'],
            'title' => ['nullable', 'string', 'max:30'],
            'role' => [$req, 'string', 'max:150'],
            'department' => [$req, 'string', 'max:80'],
            'summary' => ['nullable', 'string', 'max:300'],
            'bio' => ['nullable', 'string', 'max:20000'],
            'experience' => ['nullable', 'string', 'max:20000'],
            'education' => ['nullable', 'string', 'max:20000'],
            'sort_order' => ['sometimes', 'integer', 'min:0', 'max:65000'],
            'published' => ['sometimes', 'boolean'],
            'photo' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
            'remove_photo' => ['sometimes', 'boolean'],
            'cv' => ['nullable', 'file', 'mimes:pdf', 'max:5120'],
            'remove_cv' => ['sometimes', 'boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Indique o nome.',
            'role.required' => 'Indique o cargo ou a especialidade.',
            'department.required' => 'Indique o grupo (ex.: Corpo clínico).',
            'photo.uploaded' => 'Não foi possível enviar a fotografia. Provavelmente excede o limite do servidor (upload_max_filesize no php.ini).',
            'photo.image' => 'A fotografia tem de ser uma imagem.',
            'photo.mimes' => 'Use JPG, PNG ou WebP.',
            'photo.max' => 'A fotografia não pode ter mais de 5 MB.',
            'cv.uploaded' => 'Não foi possível enviar o currículo. Provavelmente excede o limite do servidor (upload_max_filesize no php.ini).',
            'cv.mimes' => 'O currículo tem de ser um PDF.',
            'cv.max' => 'O currículo não pode ter mais de 5 MB.',
        ];
    }
}
