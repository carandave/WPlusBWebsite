<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreBookRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $book = $this->route('book');

        return [
            'title' => ['required', 'string', 'max:255'],

            'slug' => [
                'nullable',
                'string',
                'max:255',
                Rule::unique('books', 'slug')->ignore($book?->id),
            ],

            'author_name' => ['nullable', 'string', 'max:255'],
            'description' => ['nullable', 'string'],

            // FilePond temporary upload tokens
            'cover_image' => ['nullable', 'string'],
            'downloadable_file' => ['nullable', 'string'],

            'published_at' => ['nullable', 'date'],
            'is_active' => ['sometimes', 'boolean'],
        ];
    }
}
