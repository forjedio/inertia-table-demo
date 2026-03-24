<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Company extends Model
{
    use HasFactory;

    protected $fillable = [
        'name',
        'industry',
        'website',
        'employees',
        'founded_at',
    ];

    protected function casts(): array
    {
        return [
            'founded_at' => 'date',
        ];
    }
}
