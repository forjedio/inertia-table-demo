<?php

namespace Database\Factories;

use App\Models\Company;
use Illuminate\Database\Eloquent\Factories\Factory;

class CompanyFactory extends Factory
{
    protected $model = Company::class;

    public function definition(): array
    {
        return [
            'name' => fake()->unique()->company(),
            'industry' => fake()->randomElement([
                'Technology', 'Healthcare', 'Finance', 'Education',
                'Retail', 'Manufacturing', 'Consulting', 'Real Estate',
                'Energy', 'Media',
            ]),
            'website' => fake()->unique()->domainName(),
            'employees' => fake()->numberBetween(5, 10000),
            'founded_at' => fake()->dateTimeBetween('-30 years', '-1 year'),
        ];
    }
}
