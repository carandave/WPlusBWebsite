<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class ArticleResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,

            'category_id' => $this->category_id,
            'category_name' => $this->category?->name,

            'excerpt' => $this->excerpt,
            'content' => $this->content,

            'featured_image' => $this->featured_image,

            'featured_image_url' => $this->featured_image
                ? asset('storage/' . $this->featured_image)
                : null,

            'status' => $this->status,
            'published_at' => $this->published_at?->format('Y-m-d H:i:s'),

            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
