<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class UpdateContactInquiryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'full_name' => ['sometimes', 'required', 'string', 'max:255'],
            'company' => ['sometimes', 'required', 'string', 'max:255'],
            'email' => ['sometimes', 'required', 'email', 'max:255'],

            'consultation_arrangement' => [
                'sometimes',
                'required',
                'string',
                'max:100',
            ],

            'preferred_date' => [
                'sometimes',
                'required',
                'date',
            ],

            'preferred_time' => [
                'sometimes',
                'required',
                'string',
                'max:100',
            ],

            'area_of_interest' => ['nullable', 'string', 'max:255'],
            'concerns' => ['nullable', 'string', 'max:10000'],

            'status' => [
                'sometimes',
                'required',
                Rule::in([
                    'new',
                    'contacted',
                    'scheduled',
                    'completed',
                    'cancelled',
                ]),
            ],

            'admin_notes' => ['nullable', 'string', 'max:10000'],
        ];
    }
}
