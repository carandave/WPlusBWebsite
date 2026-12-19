<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class BookResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,

            'title' => $this->title,
            'slug' => $this->slug,
            'author_name' => $this->author_name,
            'description' => $this->description,

            'cover_image' => $this->cover_image,
            'cover_image_url' => $this->cover_image
                ? asset('storage/' . $this->cover_image)
                : null,

            'downloadable_file' => $this->downloadable_file,
            'downloadable_file_url' => $this->downloadable_file
                ? asset('storage/' . $this->downloadable_file)
                : null,

            'published_at' => $this->published_at,
            'is_active' => $this->is_active,

            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
