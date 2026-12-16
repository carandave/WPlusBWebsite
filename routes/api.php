<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\FilepondController;
use App\Http\Controllers\Api\ServiceController;
/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

// Public routes
Route::post('/login', [AuthController::class, 'login']);


Route::middleware('auth:sanctum')->group(function () {

    // FilePond
    Route::post('/filepond/upload', [FilepondController::class, 'upload'])
        ->middleware('throttle:30,5');

    Route::post('/filepond/revoke', [FilepondController::class, 'revoke'])
        ->middleware('throttle:30,1');

    Route::get('/filepond/{directory}', [FilepondController::class, 'show']);

});

Route::middleware('auth:sanctum')->group(function () {
    Route::apiResource('services', ServiceController::class);
});

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
});
