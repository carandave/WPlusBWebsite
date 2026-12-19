<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreEventRequest;
use App\Http\Resources\EventResource;
use App\Models\Event;
use App\Services\FilepondService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class EventController extends Controller
{
    public function index(Request $request)
    {
        $events = Event::query()
            ->when($request->filled('search'), function ($query) use ($request) {
                $search = $request->search;

                $query->where(function ($q) use ($search) {
                    $q->where('title', 'like', "%{$search}%")
                        ->orWhere('slug', 'like', "%{$search}%")
                        ->orWhere('location', 'like', "%{$search}%");
                });
            })
            ->when($request->filled('status'), function ($query) use ($request) {
                $query->where('status', $request->status);
            })
            ->when($request->filled('location'), function ($query) use ($request) {
                $query->where('location', 'like', "%{$request->location}%");
            })
            ->orderByDesc('start_date')
            ->orderByDesc('id')
            ->paginate($request->integer('per_page', 10));

        return EventResource::collection($events);
    }

    public function store(
        StoreEventRequest $request,
        FilepondService $filepondService
    ) {
        $data = $request->validated();

        $imageToken = $data['featured_image'] ?? null;

        unset($data['featured_image']);

        $data['slug'] = $this->generateUniqueSlug(
            $data['slug'] ?? $data['title']
        );

        $event = Event::create($data);

        if ($imageToken) {
            $imagePath = $filepondService->moveToPublic(
                $imageToken,
                "events/{$event->id}"
            );

            $event->update([
                'featured_image' => $imagePath,
            ]);
        }

        return (new EventResource($event->fresh()))
            ->response()
            ->setStatusCode(201);
    }

    public function show(Event $event)
    {
        return new EventResource($event);
    }

    public function update(
        StoreEventRequest $request,
        Event $event,
        FilepondService $filepondService
    ) {
        $data = $request->validated();

        $imageToken = $data['featured_image'] ?? null;

        unset($data['featured_image']);

        if (empty($data['slug']) && isset($data['title'])) {
            $data['slug'] = $this->generateUniqueSlug(
                $data['title'],
                $event->id
            );
        } elseif (!empty($data['slug'])) {
            $data['slug'] = $this->generateUniqueSlug(
                $data['slug'],
                $event->id
            );
        }

        $event->update($data);

        if ($imageToken) {
            $oldImage = $event->featured_image;

            $imagePath = $filepondService->moveToPublic(
                $imageToken,
                "events/{$event->id}"
            );

            $event->update([
                'featured_image' => $imagePath,
            ]);

            if ($oldImage) {
                Storage::disk('public')->delete($oldImage);
            }
        }

        return new EventResource($event->fresh());
    }

    public function destroy(Event $event)
    {
        $event->delete();

        return response()->json([
            'message' => 'Event deleted successfully.',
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
            Event::withTrashed()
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
