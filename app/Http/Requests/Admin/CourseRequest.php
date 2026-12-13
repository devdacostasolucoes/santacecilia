<?php

namespace App\Http\Requests\Admin;

use App\Models\Course;
use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class CourseRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // controlado por role:admin,comercial
    }

    public function rules(): array
    {
        $req = $this->isMethod('post') ? 'required' : 'sometimes';

        return [
            'title' => [$req, 'string', 'max:200'],
            'category' => ['nullable', 'string', 'max:80'],
            'mode' => ['sometimes', Rule::in(Course::MODES)],
            'summary' => ['nullable', 'string', 'max:300'],
            'description' => ['nullable', 'string', 'max:50000'],
            'duration' => ['nullable', 'string', 'max:80'],
            'starts_on' => ['nullable', 'date'],
            'schedule' => ['nullable', 'string', 'max:255'],
            'price' => ['nullable', 'string', 'max:80'],
            'seats' => ['nullable', 'integer', 'min:0', 'max:100000'],
            'audience' => ['nullable', 'string', 'max:255'],
            'registration_open' => ['sometimes', 'boolean'],
            'published' => ['sometimes', 'boolean'],
            'sort_order' => ['sometimes', 'integer', 'min:0', 'max:65000'],
            'cover' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
            'remove_cover' => ['sometimes', 'boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'title.required' => 'Indique o título da formação.',
            'starts_on.date' => 'Data de início inválida.',
            'seats.integer' => 'As vagas têm de ser um número.',
            'cover.uploaded' => 'Não foi possível enviar a imagem. Provavelmente excede o limite do servidor (upload_max_filesize no php.ini).',
            'cover.image' => 'O ficheiro tem de ser uma imagem.',
            'cover.mimes' => 'Use JPG, PNG ou WebP.',
            'cover.max' => 'A imagem não pode ter mais de 5 MB.',
        ];
    }
}
