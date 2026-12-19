<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ContactInquiry extends Model
{
    protected $fillable = [
        'full_name',
        'company',
        'email',
        'consultation_arrangement',
        'preferred_date',
        'preferred_time',
        'area_of_interest',
        'concerns',
        'status',
        'admin_notes',
    ];

    protected $casts = [
        'preferred_date' => 'date',
    ];
}
