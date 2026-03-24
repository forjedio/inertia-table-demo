<?php

use App\Models\Company;
use App\Tables\CompanyTable;
use App\Tables\CompanyWithActionsTable;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('demos/Basic', [
        'companies' => CompanyTable::make(Company::query())->paginate(),
    ]);
})->name('demo.basic');

Route::get('/actions', function () {
    return Inertia::render('demos/Actions', [
        'companies' => CompanyWithActionsTable::make(Company::query())->perPage(5)->paginate(),
    ]);
})->name('demo.actions');

Route::get('/pagination', function () {
    return Inertia::render('demos/Pagination', [
        'simpleCompanies' => CompanyTable::make(Company::query())
            ->identifier('simple')
            ->simplePaginate(),
        'fullCompanies' => CompanyTable::make(Company::query())
            ->identifier('full')
            ->paginate(),
    ]);
})->name('demo.pagination');
