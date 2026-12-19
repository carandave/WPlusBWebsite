<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Author;
use App\Models\Article;
use App\Models\Service;
use App\Models\Book;
use App\Models\ArticleCategory;
use App\Models\Event;
use App\Models\Video;
use App\Models\Subscriber;
use App\Models\ContactInquiry;
use App\Models\User;

class DashboardController extends Controller
{
    public function index()
    {
        return response()->json([
            'message' => 'Dashboard statistics retrieved successfully.',
            'data' => [
                'total_authors' => Author::count(),
                'total_articles' => Article::count(),
                'total_services' => Service::count(),
                'total_books' => Book::count(),
                'total_article_categories' => ArticleCategory::count(),
                'total_events' => Event::count(),
                'total_videos' => Video::count(),
                'total_subscribers' => Subscriber::count(),
                'total_contact_inquiries' => ContactInquiry::count(),
                'total_users' => User::count(),
            ],
        ]);
    }
}
