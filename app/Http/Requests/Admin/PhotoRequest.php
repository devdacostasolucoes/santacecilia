<?php

namespace App\Http\Requests\Admin;

use Illuminate\Foundation\Http\FormRequest;

class PhotoRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true; // o acesso é controlado pelo middleware role:admin,comercial
    }

    public function rules(): array
    {
        $creating = $this->isMethod('post');
        // "sometimes" permite actualizações parciais (ex.: só publicar/despublicar a partir do cartão).
        $s = $creating ? 'required' : 'sometimes|required';

        return [
            'title' => [...explode('|', $s), 'string', 'max:150'],
            'description' => ['nullable', 'string', 'max:500'],
            'category' => [...explode('|', $s), 'string', 'max:80'],
            'published' => ['sometimes', 'boolean'],
            'featured' => ['sometimes', 'boolean'],
            'image' => [$creating ? 'required' : 'nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
        ];
    }

    public function messages(): array
    {
        return [
            'title.required' => 'Indique um título.',
            'category.required' => 'Escolha ou escreva uma categoria.',
            'image.required' => 'Escolha uma imagem.',
            'image.uploaded' => 'Não foi possível enviar a imagem. Provavelmente é maior do que o limite do servidor (ver upload_max_filesize no php.ini).',
            'image.image' => 'O ficheiro tem de ser uma imagem.',
            'image.mimes' => 'Use JPG, PNG ou WebP.',
            'image.max' => 'A imagem não pode ter mais de 5 MB.',
        ];
    }
}
