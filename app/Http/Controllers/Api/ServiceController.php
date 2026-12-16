<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreServiceRequest;
use App\Http\Resources\ServiceResource;
use App\Models\Service;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use App\Services\FilepondService;

class ServiceController extends Controller
{
    public function index(Request $request)
    {
        $services = Service::query()
            ->when($request->search, function ($query, $search) {
                $query->where(function ($query) use ($search) {
                    $query->where('title', 'like', "%{$search}%")
                        ->orWhere('slug', 'like', "%{$search}%");
                });
            })
            ->when($request->has('is_active'), function ($query) use ($request) {
                $query->where('is_active', $request->boolean('is_active'));
            })
            ->orderBy('sort_order')
            ->orderBy('id', 'desc')
            ->paginate($request->integer('per_page', 10));

        return ServiceResource::collection($services);
    }

    public function store(
    StoreServiceRequest $request,
    FilepondService $filepondService
) {
    $data = $request->validated();

    $imageToken = $data['featured_image'] ?? null;

    unset($data['featured_image']);

    $data['slug'] = $data['slug'] ?: Str::slug($data['title']);

    $service = Service::create($data);

    if ($imageToken) {
        $imagePath = $filepondService->moveToPublic(
            $imageToken,
            "services/{$service->id}",
        );

        $service->update([
            'featured_image' => $imagePath,
        ]);
    }

    return response()->json([
        'message' => 'Service created successfully.',
        'data' => new ServiceResource($service->fresh()),
    ], 201);
}

    public function show(Service $service)
    {
        return new ServiceResource($service);
    }

    public function update(
    StoreServiceRequest $request,
    Service $service,
    FilepondService $filepondService
) {
    $data = $request->validated();

    $imageToken = $data['featured_image'] ?? null;

    unset($data['featured_image']);

    if (empty($data['slug'])) {
        $data['slug'] = Str::slug($data['title'] ?? $service->title);
    }

    $oldImage = $service->featured_image;

    if ($imageToken) {
        $newImage = $filepondService->moveToPublic(
            $imageToken,
            "services/{$service->id}",
        );

        $data['featured_image'] = $newImage;
    }

    $service->update($data);

    // Delete previous image only after successful database update.
    if ($imageToken && $oldImage) {
        Storage::disk('public')->delete($oldImage);
    }

    return response()->json([
        'message' => 'Service updated successfully.',
        'data' => new ServiceResource($service->fresh()),
    ]);
}


}