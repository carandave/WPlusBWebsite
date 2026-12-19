<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreArticleRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $article = $this->route('article');

        return [
            'title' => ['required', 'string', 'max:255'],

            'slug' => [
                'required',
                'string',
                'max:255',
                Rule::unique('articles', 'slug')->ignore($article?->id),
            ],

            'category_id' => [
                'nullable',
                'integer',
                'exists:article_categories,id',
            ],

            'excerpt' => ['nullable', 'string', 'max:1000'],
            'content' => ['nullable', 'string'],
            'featured_image' => ['nullable', 'string'],
            'published_at' => ['nullable', 'date'],

            'status' => [
                'required',
                Rule::in(['draft', 'published']),
            ],
        ];
    }
}
