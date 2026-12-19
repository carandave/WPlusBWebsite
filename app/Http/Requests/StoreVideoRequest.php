<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreVideoRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        $video = $this->route('video');

        $isCreating = $this->isMethod('POST');

        return [
            'title' => [
                $isCreating ? 'required' : 'sometimes',
                'string',
                'max:255',
            ],

            'slug' => [
                'nullable',
                'string',
                'max:255',
                Rule::unique('videos', 'slug')->ignore($video?->id),
            ],

            'description' => [
                'nullable',
                'string',
            ],

            'video_type' => [
                $isCreating ? 'required' : 'sometimes',
                Rule::in(['youtube', 'vimeo', 'upload']),
            ],

            'video_url' => [
                'nullable',
                'required_if:video_type,youtube,vimeo',
                'prohibited_if:video_type,upload',
                'url',
                'max:2048',
            ],

            'video_file' => [
                'nullable',
                'required_if:video_type,upload',
                'prohibited_unless:video_type,upload',
                'string',
            ],

            'thumbnail' => [
                'nullable',
                'string',
            ],

            'published_at' => [
                'nullable',
                'date',
            ],

            'is_active' => [
                'sometimes',
                'boolean',
            ],
        ];
    }
}
