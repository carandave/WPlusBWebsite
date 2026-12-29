<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Resources\ServiceResource;
use App\Models\Service;
use Illuminate\Http\Request;

class PublicController extends Controller
{
    /**
     * Display all active services.
     */
    public function services()
    {
        $services = Service::where('is_active', true)
            ->orderBy('sort_order', 'asc')
            ->orderBy('title', 'asc')
            ->get();

        return ServiceResource::collection($services);
    }

    /**
     * Display a specific active service by slug.
     */
    public function service(string $slug)
    {
        $service = Service::where('slug', $slug)
            ->where('is_active', true)
            ->firstOrFail();

        return new ServiceResource($service);
    }
}
