<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class ContactInquiryResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,

            'full_name' => $this->full_name,
            'company' => $this->company,
            'email' => $this->email,

            'consultation_arrangement' => $this->consultation_arrangement,
            'preferred_date' => $this->preferred_date?->format('Y-m-d'),
            'preferred_time' => $this->preferred_time,

            'area_of_interest' => $this->area_of_interest,
            'concerns' => $this->concerns,

            'status' => $this->status,
            'admin_notes' => $this->admin_notes,

            'created_at' => $this->created_at,
            'updated_at' => $this->updated_at,
        ];
    }
}
