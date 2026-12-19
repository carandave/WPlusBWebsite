<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreAuthorRequest;
use App\Http\Resources\AuthorResource;
use App\Models\Author;
use App\Services\FilepondService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class AuthorController extends Controller
{
    public function index(Request $request)
    {
        $authors = Author::query()
            ->when($request->filled('search'), function ($query) use ($request) {
                $search = $request->search;

                $query->where(function ($query) use ($search) {
                    $query->where('name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%")
                        ->orWhere('position', 'like', "%{$search}%");
                });
            })
            ->when($request->has('is_active'), function ($query) use ($request) {
                $query->where('is_active', $request->boolean('is_active'));
            })
            ->orderBy('name')
            ->paginate($request->integer('per_page', 10));

        return AuthorResource::collection($authors);
    }

    public function store(
        StoreAuthorRequest $request,
        FilepondService $filepondService
    ) {
        $data = $request->validated();

        $imageToken = $data['profile_image'] ?? null;

        unset($data['profile_image']);

        $author = Author::create($data);

        if ($imageToken) {
            $imagePath = $filepondService->moveToPublic(
                $imageToken,
                "authors/{$author->id}"
            );

            $author->update([
                'profile_image' => $imagePath,
            ]);
        }

        return response()->json([
            'message' => 'Author created successfully.',
            'data' => new AuthorResource($author->fresh()),
        ], 201);
    }

    public function show(Author $author)
    {
        return new AuthorResource($author);
    }

    
public function update(
    StoreAuthorRequest $request,
    Author $author,
    FilepondService $filepondService
) {
    $data = $request->validated();

    $oldImage = $author->profile_image;

    // Check whether profile_image was actually included in the request.
    $hasImageField = array_key_exists('profile_image', $data);

    $imageToken = $hasImageField
        ? $data['profile_image']
        : null;

    unset($data['profile_image']);

    // A new FilePond token means replace the existing image.
    if ($imageToken) {
        $newImage = $filepondService->moveToPublic(
            $imageToken,
            "authors/{$author->id}"
        );

        $data['profile_image'] = $newImage;
    }
    // Explicit null means remove the existing image.
    elseif ($hasImageField && $imageToken === null) {
        $data['profile_image'] = null;
    }

    $author->update($data);

    // Delete the old physical image after updating the database.
    if (
        $hasImageField &&
        $oldImage &&
        $oldImage !== $author->profile_image
    ) {
        Storage::disk('public')->delete($oldImage);
    }

    return response()->json([
        'message' => 'Author updated successfully.',
        'data' => new AuthorResource($author->fresh()),
    ]);
}


    public function destroy(Author $author)
    {
        $author->delete();

        return response()->json([
            'message' => 'Author deleted successfully.',
        ]);
    }
}
