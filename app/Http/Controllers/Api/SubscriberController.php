<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\SubscribeRequest;
use App\Http\Requests\StoreSubscriberRequest;
use App\Http\Requests\UpdateSubscriberRequest;
use App\Http\Resources\SubscriberResource;
use App\Models\Subscriber;
use Illuminate\Http\Request;

class SubscriberController extends Controller
{
    /**
     * Public newsletter subscription.
     */
    public function subscribe(SubscribeRequest $request)
    {
        $subscriber = Subscriber::create([
            'name' => $request->name,
            'email' => $request->email,
            'is_active' => true,
            'subscribed_at' => now(),
        ]);

        return response()->json([
            'message' => 'Successfully subscribed to the newsletter.',
            'data' => new SubscriberResource($subscriber),
        ], 201);
    }

    /**
     * Display all subscribers.
     */
    public function index(Request $request)
    {
        $subscribers = Subscriber::query()
            ->when($request->filled('search'), function ($query) use ($request) {
                $search = $request->search;

                $query->where(function ($q) use ($search) {
                    $q->where('name', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%");
                });
            })
            ->when($request->filled('is_active'), function ($query) use ($request) {
                $query->where(
                    'is_active',
                    filter_var($request->is_active, FILTER_VALIDATE_BOOLEAN)
                );
            })
            ->orderByDesc('subscribed_at')
            ->paginate($request->integer('per_page', 10));

        return SubscriberResource::collection($subscribers);
    }

    /**
     * Store a subscriber manually through the CMS.
     */
    public function store(StoreSubscriberRequest $request)
    {
        $data = $request->validated();

        $isActive = $data['is_active'] ?? true;

        $data['is_active'] = $isActive;
        $data['subscribed_at'] = now();
        $data['unsubscribed_at'] = $isActive ? null : now();

        $subscriber = Subscriber::create($data);

        return response()->json([
            'message' => 'Subscriber created successfully.',
            'data' => new SubscriberResource($subscriber),
        ], 201);
    }

    /**
     * Display a specific subscriber.
     */
    public function show(Subscriber $subscriber)
    {
        return new SubscriberResource($subscriber);
    }

    /**
     * Update a subscriber.
     */
    public function update(
        UpdateSubscriberRequest $request,
        Subscriber $subscriber
    ) {
        $data = $request->validated();

        if (array_key_exists('is_active', $data)) {
            if ($data['is_active']) {
                $data['unsubscribed_at'] = null;
            } else {
                $data['unsubscribed_at'] =
                    $subscriber->is_active
                        ? now()
                        : $subscriber->unsubscribed_at;
            }
        }

        $subscriber->update($data);

        return response()->json([
            'message' => 'Subscriber updated successfully.',
            'data' => new SubscriberResource($subscriber->fresh()),
        ]);
    }

    /**
     * Delete a subscriber.
     */
    public function destroy(Subscriber $subscriber)
    {
        $subscriber->delete();

        return response()->json([
            'message' => 'Subscriber deleted successfully.',
        ]);
    }
}
