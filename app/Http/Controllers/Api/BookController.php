<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreBookRequest;
use App\Http\Resources\BookResource;
use App\Models\Book;
use App\Services\FilepondService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class BookController extends Controller
{
    public function index(Request $request)
    {
        $books = Book::query()
            ->when($request->search, function ($query, $search) {
                $query->where(function ($query) use ($search) {
                    $query->where('title', 'like', "%{$search}%")
                        ->orWhere('slug', 'like', "%{$search}%")
                        ->orWhere('author_name', 'like', "%{$search}%");
                });
            })
            ->when($request->has('is_active'), function ($query) use ($request) {
                $query->where(
                    'is_active',
                    $request->boolean('is_active')
                );
            })
            ->orderByDesc('created_at')
            ->paginate($request->integer('per_page', 10));

        return BookResource::collection($books);
    }

    public function store(
        StoreBookRequest $request,
        FilepondService $filepondService
    ) {
        $data = $request->validated();

        $coverToken = $data['cover_image'] ?? null;
        $documentToken = $data['downloadable_file'] ?? null;

        unset($data['cover_image'], $data['downloadable_file']);

        $data['slug'] = $this->generateUniqueSlug(
            $data['slug'] ?? $data['title']
        );

        $book = Book::create($data);

        if ($coverToken) {
            $coverPath = $filepondService->moveToPublic(
                $coverToken,
                "books/{$book->id}/covers"
            );

            $book->update([
                'cover_image' => $coverPath,
            ]);
        }

        if ($documentToken) {
            $documentPath = $filepondService->moveDocumentToPublic(
                $documentToken,
                "books/{$book->id}/documents"
            );

            $book->update([
                'downloadable_file' => $documentPath,
            ]);
        }

        return response()->json([
            'message' => 'Book created successfully.',
            'data' => new BookResource($book->fresh()),
        ], 201);
    }

    public function show(Book $book)
    {
        return new BookResource($book);
    }

    

    public function update(
        StoreBookRequest $request,
        Book $book,
        FilepondService $filepondService
    ) {
        $data = $request->validated();

        $oldCover = $book->cover_image;
        $oldPdf = $book->downloadable_file;

        $hasCoverField = array_key_exists('cover_image', $data);
        $hasPdfField = array_key_exists('downloadable_file', $data);

        $coverValue = $hasCoverField ? $data['cover_image'] : null;
        $pdfValue = $hasPdfField ? $data['downloadable_file'] : null;

        unset($data['cover_image'], $data['downloadable_file']);

        /*
        |--------------------------------------------------------------------------
        | Cover Image
        |--------------------------------------------------------------------------
        */

        if ($hasCoverField) {
            if ($coverValue === null) {
                // Remove existing cover.
                $data['cover_image'] = null;
            } elseif ($coverValue !== $oldCover) {
                // New FilePond token: upload replacement.
                $data['cover_image'] = $filepondService->moveToPublic(
                    $coverValue,
                    "books/{$book->id}/covers"
                );
            }
            // If same as old path, retain existing cover.
        }

        /*
        |--------------------------------------------------------------------------
        | Downloadable PDF
        |--------------------------------------------------------------------------
        */

        if ($hasPdfField) {
            if ($pdfValue === null) {
                // Remove existing PDF.
                $data['downloadable_file'] = null;
            } elseif ($pdfValue !== $oldPdf) {
                // New FilePond token: upload replacement.
                $data['downloadable_file'] = $filepondService->moveDocumentToPublic(
                    $pdfValue,
                    "books/{$book->id}/documents"
                );
            }
            // If same as old path, retain existing PDF.
        }

        $book->update($data);

        /*
        |--------------------------------------------------------------------------
        | Delete Old Files
        |--------------------------------------------------------------------------
        */

        if (
            $hasCoverField &&
            $oldCover &&
            $oldCover !== $book->cover_image
        ) {
            Storage::disk('public')->delete($oldCover);
        }

        if (
            $hasPdfField &&
            $oldPdf &&
            $oldPdf !== $book->downloadable_file
        ) {
            Storage::disk('public')->delete($oldPdf);
        }

        return response()->json([
            'message' => 'Book updated successfully.',
            'data' => new BookResource($book->fresh()),
        ]);
    }



    public function destroy(Book $book)
    {
        $book->delete();

        return response()->json([
            'message' => 'Book deleted successfully.',
        ]);
    }

    private function generateUniqueSlug(
        string $value,
        ?int $ignoreId = null
    ): string {
        $baseSlug = Str::slug($value);
        $slug = $baseSlug;
        $counter = 1;

        while (
            Book::withTrashed()
                ->where('slug', $slug)
                ->when($ignoreId, function ($query) use ($ignoreId) {
                    $query->where('id', '!=', $ignoreId);
                })
                ->exists()
        ) {
            $slug = $baseSlug . '-' . $counter;
            $counter++;
        }

        return $slug;
    }
}
