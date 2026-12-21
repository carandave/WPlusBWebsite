<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreVideoRequest;
use App\Http\Resources\VideoResource;
use App\Models\Video;
use App\Services\FilepondService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class VideoController extends Controller
{
    public function index(Request $request)
    {
        $videos = Video::query()
            ->when($request->filled('search'), function ($query) use ($request) {
                $search = $request->search;

                $query->where(function ($q) use ($search) {
                    $q->where('title', 'like', "%{$search}%")
                        ->orWhere('slug', 'like', "%{$search}%")
                        ->orWhere('description', 'like', "%{$search}%");
                });
            })
            ->when($request->filled('video_type'), function ($query) use ($request) {
                $query->where('video_type', $request->video_type);
            })
            ->when($request->has('is_active'), function ($query) use ($request) {
                $query->where('is_active', $request->boolean('is_active'));
            })
            ->orderByDesc('published_at')
            ->orderByDesc('id')
            ->paginate($request->integer('per_page', 10));

        return VideoResource::collection($videos);
    }

    public function store(
        StoreVideoRequest $request,
        FilepondService $filepondService
    ) {
        $data = $request->validated();

        $videoToken = $data['video_file'] ?? null;
        $thumbnailToken = $data['thumbnail'] ?? null;

        unset($data['video_file'], $data['thumbnail']);

        $data['slug'] = $this->generateUniqueSlug(
            $data['slug'] ?? $data['title']
        );

        // External videos do not need an uploaded video file.
        if ($data['video_type'] !== 'upload') {
            $data['video_file'] = null;
        }

        // Uploaded videos do not need an external URL.
        if ($data['video_type'] === 'upload') {
            $data['video_url'] = null;
        }

        $video = Video::create($data);

        if ($videoToken) {
            $videoPath = $filepondService->moveVideoToPublic(
                $videoToken,
                "videos/{$video->id}"
            );

            $video->update([
                'video_file' => $videoPath,
            ]);
        }

        if ($thumbnailToken) {
            $thumbnailPath = $filepondService->moveToPublic(
                $thumbnailToken,
                "videos/{$video->id}/thumbnails"
            );

            $video->update([
                'thumbnail' => $thumbnailPath,
            ]);
        }

        return (new VideoResource($video->fresh()))
            ->response()
            ->setStatusCode(201);
    }

    public function show(Video $video)
    {
        return new VideoResource($video);
    }

    public function update(
        StoreVideoRequest $request,
        Video $video,
        FilepondService $filepondService
    ) {
        $data = $request->validated();

        $thumbnailProvided = array_key_exists('thumbnail', $data);
$thumbnailToken = $data['thumbnail'] ?? null;
$oldThumbnail = $video->thumbnail;

        $videoToken = $data['video_file'] ?? null;
        $thumbnailToken = $data['thumbnail'] ?? null;

        unset($data['video_file'], $data['thumbnail']);

        if (empty($data['slug']) && isset($data['title'])) {
            $data['slug'] = $this->generateUniqueSlug(
                $data['title'],
                $video->id
            );
        } elseif (!empty($data['slug'])) {
            $data['slug'] = $this->generateUniqueSlug(
                $data['slug'],
                $video->id
            );
        }

        $newVideoType = $data['video_type'] ?? $video->video_type;

        // Keep track of the old uploaded video.
        $oldVideoFile = $video->video_file;

        // Switch to external video.
        if (
            isset($data['video_type']) &&
            $newVideoType !== 'upload'
        ) {
            $data['video_file'] = null;
        }

        // Switch to uploaded video.
        if (
            isset($data['video_type']) &&
            $newVideoType === 'upload'
        ) {
            $data['video_url'] = null;
        }

        $video->update($data);

        if ($videoToken) {
            $videoPath = $filepondService->moveVideoToPublic(
                $videoToken,
                "videos/{$video->id}"
            );

            $video->update([
                'video_file' => $videoPath,
            ]);
        }

        // Delete the previous MP4 if it was replaced or the source changed.
        if (
            $oldVideoFile &&
            $oldVideoFile !== $video->fresh()->video_file
        ) {
            Storage::disk('public')->delete($oldVideoFile);
        }

        if ($thumbnailProvided) {
    // User removed the thumbnail.
    if (!$thumbnailToken) {
        $video->update([
            'thumbnail' => null,
        ]);

        if ($oldThumbnail) {
            Storage::disk('public')->delete($oldThumbnail);
        }
    } else {
        // User uploaded a replacement thumbnail.
        $thumbnailPath = $filepondService->moveToPublic(
            $thumbnailToken,
            "videos/{$video->id}/thumbnails"
        );

        $video->update([
            'thumbnail' => $thumbnailPath,
        ]);

        if ($oldThumbnail) {
            Storage::disk('public')->delete($oldThumbnail);
        }
    }
}

        return new VideoResource($video->fresh());
    }

    public function destroy(Video $video)
    {
        $video->delete();

        return response()->json([
            'message' => 'Video deleted successfully.',
        ]);
    }

    private function generateUniqueSlug(
        string $value,
        ?int $ignoreId = null
    ): string {
        $slug = Str::slug($value);
        $originalSlug = $slug;
        $counter = 1;

        while (
            Video::withTrashed()
                ->where('slug', $slug)
                ->when($ignoreId, function ($query) use ($ignoreId) {
                    $query->where('id', '!=', $ignoreId);
                })
                ->exists()
        ) {
            $slug = $originalSlug . '-' . $counter;
            $counter++;
        }

        return $slug;
    }
}
