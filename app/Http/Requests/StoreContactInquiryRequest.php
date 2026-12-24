<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreContactInquiryRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'full_name' => ['required', 'string', 'max:255'],
            'company' => ['required', 'string', 'max:255'],
            'email' => ['required', 'email', 'max:255'],

            'consultation_arrangement' => [
                'required',
                'string',
                'max:100',
            ],

            'preferred_date' => [
                'required',
                'date',
                'after_or_equal:today',
            ],

            'preferred_time' => [
                'required',
                'string',
                'max:100',
            ],

            'area_of_interest' => [
                'nullable',
                'string',
                'max:255',
            ],

            'concerns' => [
                'nullable',
                'string',
                'max:10000',
            ],

            'status' => [
                'nullable',
                'in:new,contacted,scheduled,completed,cancelled',
            ],

            'admin_notes' => ['nullable', 'string', 'max:10000'],
        ];
    }
}
