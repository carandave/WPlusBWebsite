<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreArticleCategoryRequest;
use App\Http\Resources\ArticleCategoryResource;
use App\Models\ArticleCategory;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

class ArticleCategoryController extends Controller
{
    public function index(Request $request)
    {
        $categories = ArticleCategory::query()
            ->withCount('articles')
            ->when($request->search, function ($query, $search) {
                $query->where(function ($query) use ($search) {
                    $query->where('name', 'like', "%{$search}%");
                });
            })
            ->when($request->has('is_active'), function ($query) use ($request) {
                $query->where(
                    'is_active',
                    $request->boolean('is_active')
                );
            })
            ->orderBy('name')
            ->paginate($request->integer('per_page', 10));

        return ArticleCategoryResource::collection($categories);
    }

    public function store(StoreArticleCategoryRequest $request)
    {
        $category = ArticleCategory::create($request->validated());

        return response()->json([
            'message' => 'Article category created successfully.',
            'data' => new ArticleCategoryResource($category),
        ], 201);
    }

    public function show(ArticleCategory $article_category)
    {
        $article_category->loadCount('articles');

        return new ArticleCategoryResource($article_category);
    }

    public function update(
    StoreArticleCategoryRequest $request,
    ArticleCategory $articleCategory
    ) {
        $articleCategory->update($request->validated());

        return response()->json([
            'message' => 'Article category updated successfully.',
            'data' => new ArticleCategoryResource($articleCategory->fresh()),
        ]);
    }

    public function destroy(ArticleCategory $article_category)
    {
        $article_category->delete();

        return response()->json([
            'message' => 'Article category deleted successfully.',
        ]);
    }
}
