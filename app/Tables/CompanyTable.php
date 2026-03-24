<?php

namespace App\Tables;

use Forjed\InertiaTable\Column;
use Forjed\InertiaTable\Columns\DateColumn;
use Forjed\InertiaTable\Columns\LinkColumn;
use Forjed\InertiaTable\Columns\TextColumn;
use Forjed\InertiaTable\Table;

class CompanyTable extends Table
{
    protected string $defaultSort = 'name';

    protected function columns(): array
    {
        return [
            TextColumn::make('name', 'Company')->sortable(),
            TextColumn::make('industry', 'Industry')->sortable(),
            TextColumn::make('website', 'Website')->sortable(),
            TextColumn::make('employees', 'Employees')->sortable(),
            DateColumn::make('founded_at', 'Founded')->format('YYYY')->sortable(),
            Column::data('id'),
        ];
    }

    protected function searchable(): array
    {
        return ['name', 'industry', 'website'];
    }
}
