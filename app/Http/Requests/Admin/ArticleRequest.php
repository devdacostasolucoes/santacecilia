<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class ArticleRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:180'],
            'category' => ['nullable', 'string', 'max:80'],
            'excerpt' => ['nullable', 'string', 'max:400'],
            'body' => ['nullable', 'required_if:status,published', 'string'],
            'status' => ['required', 'in:draft,published'],
            'published_at' => ['nullable', 'date'],
            'publish_now' => ['sometimes', 'boolean'],
            'featured' => ['sometimes', 'boolean'],
            'cover' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
            'remove_cover' => ['sometimes', 'boolean'],
        ];
    }

    public function messages(): array
    {
        return [
            'title.required' => 'Indique um título.',
            'body.required_if' => 'Escreva o texto antes de publicar.',
            'cover.uploaded' => 'Não foi possível enviar a imagem. Provavelmente é maior do que o limite do servidor (ver upload_max_filesize no php.ini).',
            'cover.image' => 'A capa tem de ser uma imagem.',
            'cover.max' => 'A capa não pode ter mais de 5 MB.',
        ];
    }
}
