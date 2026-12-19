<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreArticleCategoryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $category = $this->route('article_category');

        return [
            'name' => ['required', 'string', 'max:255'],

            'description' => ['nullable', 'string'],

            'is_active' => ['sometimes', 'boolean'],
        ];
    }
}
