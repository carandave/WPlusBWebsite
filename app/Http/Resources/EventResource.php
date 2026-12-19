<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class EventResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,

            'title' => $this->title,
            'slug' => $this->slug,

            'short_description' => $this->short_description,
            'description' => $this->description,

            'featured_image' => $this->featured_image,
            'featured_image_url' => $this->featured_image
                ? asset('storage/' . $this->featured_image)
                : null,

            'location' => $this->location,

            'start_date' => $this->start_date?->toISOString(),
            'end_date' => $this->end_date?->toISOString(),

            'status' => $this->status,

            'created_at' => $this->created_at?->toISOString(),
            'updated_at' => $this->updated_at?->toISOString(),
        ];
    }
}
