<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\FilepondController;
use App\Http\Controllers\Api\ServiceController;
use App\Http\Controllers\Api\AuthorController;
use App\Http\Controllers\Api\ArticleCategoryController;
use App\Http\Controllers\Api\ArticleController;
use App\Http\Controllers\Api\BookController;
use App\Http\Controllers\Api\EventController;
use App\Http\Controllers\Api\VideoController;
use App\Http\Controllers\Api\SubscriberController;
use App\Http\Controllers\Api\ContactInquiryController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\UserController;

use App\Http\Controllers\Api\ProfileController;


// Public Controller
use App\Http\Controllers\Api\PublicController;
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

// PUBLIC ROUTES
Route::prefix('public')->group(function () {

    // Services
    Route::get('/services', [PublicController::class, 'services']);
    Route::get('/services/{slug}', [PublicController::class, 'service']);

    // Newsletter Subscription and Contact Inquiry
    Route::middleware('throttle:10,1')->group(function () {

        Route::post('/subscribe', [
            SubscriberController::class,
            'subscribe'
        ]);

        Route::post('/contact-inquiries', [
            ContactInquiryController::class,
            'submit'
        ]);

    });

});

Route::middleware('auth:sanctum')->group(function () {

    // FilePond
    Route::post('/filepond/upload', [FilepondController::class, 'upload'])
        ->middleware('throttle:30,5');

    Route::post('/filepond/revoke', [FilepondController::class, 'revoke'])
        ->middleware('throttle:30,1');

    Route::get('/filepond/{directory}', [FilepondController::class, 'show']);

});

Route::middleware('auth:sanctum')->group(function () {

    // Authenticated User Profile
    Route::get('/profile', [ProfileController::class, 'show']);
    Route::put('/profile', [ProfileController::class, 'update']);
    Route::put('/profile/password', [ProfileController::class, 'updatePassword']);

});

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/dashboard', [DashboardController::class, 'index']);
    Route::apiResource('services', ServiceController::class);
    Route::apiResource('authors', AuthorController::class);

    Route::apiResource('article-categories', ArticleCategoryController::class);
    Route::apiResource('articles', ArticleController::class);
    Route::apiResource('books', BookController::class);
    Route::apiResource('events', EventController::class);
    Route::apiResource('videos', VideoController::class);

    Route::apiResource('subscribers', SubscriberController::class);
    Route::apiResource('contact-inquiries', ContactInquiryController::class)
    ->parameters([
        'contact-inquiries' => 'contactInquiry',
    ]);
});

Route::middleware(['auth:sanctum', 'super_admin'])->group(function () {
    Route::apiResource('users', UserController::class);
});

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
});
