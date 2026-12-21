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
        $isCreating = $this->isMethod('post');

        return [
            'title' => [
                'required',
                'string',
                'max:255',
            ],

            'slug' => [
                'required',
                'string',
                'max:255',
                Rule::unique('videos', 'slug')
                    ->ignore($this->route('video')?->id),
            ],

            'description' => [
                'nullable',
                'string',
            ],

            'video_type' => [
                'required',
                Rule::in(['youtube', 'upload']),
            ],

            'video_url' => [
                'nullable',
                'required_if:video_type,youtube',
                'url',
                'prohibited_unless:video_type,youtube',
            ],

            'video_file' => [
                'nullable',
                Rule::requiredIf(
                    $isCreating && $this->input('video_type') === 'upload'
                ),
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
                'required',
                'boolean',
            ],
        ];
    }

    public function messages(): array
    {
        return [
            'title.required' => 'Video title is required.',
            'slug.required' => 'Video slug is required.',
            'slug.unique' => 'This video slug is already taken.',
            'video_type.required' => 'Please select a video source.',
            'video_type.in' => 'The selected video source is invalid.',
            'video_url.required_if' => 'YouTube URL is required.',
            'video_url.url' => 'Please enter a valid YouTube URL.',
            'video_file.required' => 'Please upload an MP4 video.',
            'published_at.date' => 'Please enter a valid publication date.',
        ];
    }
}