<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreArticleRequest;
use App\Http\Resources\ArticleResource;
use App\Models\Article;
use App\Services\FilepondService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ArticleController extends Controller
{
    public function index(Request $request)
    {
        $articles = Article::query()
            ->with('category')
            ->when($request->search, function ($query, $search) {
                $query->where(function ($query) use ($search) {
                    $query->where('title', 'like', "%{$search}%")
                        ->orWhere('slug', 'like', "%{$search}%")
                        ->orWhere('excerpt', 'like', "%{$search}%");
                });
            })
            ->when($request->filled('category_id'), function ($query) use ($request) {
                $query->where('category_id', $request->category_id);
            })
            ->when($request->filled('status'), function ($query) use ($request) {
                $query->where('status', $request->status);
            })
            ->latest()
            ->paginate($request->integer('per_page', 10));

        return ArticleResource::collection($articles);
    }

    public function store(
        StoreArticleRequest $request,
        FilepondService $filepondService
    ) {
        $data = $request->validated();

        $imageToken = $data['featured_image'] ?? null;
        unset($data['featured_image']);

        if ($data['status'] === 'published' && empty($data['published_at'])) {
            $data['published_at'] = now();
        }

        $article = Article::create($data);

        if ($imageToken) {
            $imagePath = $filepondService->moveToPublic(
                $imageToken,
                "articles/{$article->id}"
            );

            $article->update([
                'featured_image' => $imagePath,
            ]);
        }

        return response()->json([
            'message' => 'Article created successfully.',
            'data' => new ArticleResource(
                $article->fresh()->load('category')
            ),
        ], 201);
    }

    public function show(Article $article)
    {
        return new ArticleResource($article->load('category'));
    }

    public function update(
        StoreArticleRequest $request,
        Article $article,
        FilepondService $filepondService
    ) {
        $data = $request->validated();

        $hasImageField = array_key_exists('featured_image', $data);
        $imageToken = $hasImageField ? $data['featured_image'] : null;

        unset($data['featured_image']);

        $oldImage = $article->featured_image;

        if ($imageToken) {
            $data['featured_image'] = $filepondService->moveToPublic(
                $imageToken,
                "articles/{$article->id}"
            );
        } elseif ($hasImageField && $imageToken === null) {
            $data['featured_image'] = null;
        }

        if ($data['status'] === 'published' && empty($data['published_at'])) {
            $data['published_at'] = $article->published_at ?? now();
        }

        $article->update($data);

        if (
            $hasImageField &&
            $oldImage &&
            $oldImage !== $article->featured_image
        ) {
            Storage::disk('public')->delete($oldImage);
        }

        return response()->json([
            'message' => 'Article updated successfully.',
            'data' => new ArticleResource(
                $article->fresh()->load('category')
            ),
        ]);
    }

    public function destroy(Article $article)
    {
        $article->delete();

        return response()->json([
            'message' => 'Article deleted successfully.',
        ]);
    }
}
