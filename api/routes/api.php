<?php

use App\Http\Controllers\Api\AdminController;
use App\Http\Controllers\Api\PortfolioController;
use App\Http\Middleware\AdminToken;
use Illuminate\Support\Facades\Route;

Route::get('/portfolio', [PortfolioController::class, 'index']);
Route::get('/posts/{slug}', [PortfolioController::class, 'post']);
Route::post('/contact', [PortfolioController::class, 'contact'])->middleware('throttle:5,1');

Route::post('/admin/login', [AdminController::class, 'login'])->middleware('throttle:10,1');

Route::prefix('admin')->middleware(AdminToken::class)->group(function () {
    Route::post('/logout', [AdminController::class, 'logout']);
    Route::get('/settings', [AdminController::class, 'settings']);
    Route::put('/settings', [AdminController::class, 'saveSettings']);
    Route::get('/messages', [AdminController::class, 'messages']);
    Route::delete('/messages/{id}', [AdminController::class, 'deleteMessage']);
    Route::get('/{resource}', [AdminController::class, 'index']);
    Route::post('/{resource}', [AdminController::class, 'store']);
    Route::put('/{resource}/{id}', [AdminController::class, 'update']);
    Route::delete('/{resource}/{id}', [AdminController::class, 'destroy']);
});
