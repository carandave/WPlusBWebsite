<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class VideoResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,

            'title' => $this->title,
            'slug' => $this->slug,
            'description' => $this->description,

            'video_type' => $this->video_type,
            'video_url' => $this->video_url,

            'video_file' => $this->video_file,
            'video_file_url' => $this->video_file
                ? asset('storage/' . $this->video_file)
                : null,

            'thumbnail' => $this->thumbnail,
            'thumbnail_url' => $this->thumbnail
                ? asset('storage/' . $this->thumbnail)
                : null,

            'published_at' => $this->published_at?->toISOString(),

            'is_active' => $this->is_active,

            'created_at' => $this->created_at?->toISOString(),
            'updated_at' => $this->updated_at?->toISOString(),
        ];
    }
}
