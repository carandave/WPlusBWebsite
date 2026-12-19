<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreContactInquiryRequest;
use App\Http\Requests\UpdateContactInquiryRequest;
use App\Http\Resources\ContactInquiryResource;
use App\Models\ContactInquiry;
use App\Mail\ContactInquiryReceived;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class ContactInquiryController extends Controller
{
    /**
     * Public contact / consultation submission.
     */
    public function submit(StoreContactInquiryRequest $request)
    {
        $inquiry = ContactInquiry::create([
            ...$request->validated(),
            'status' => 'new',
        ]);

        /*
        |--------------------------------------------------------------------------
        | EMAIL NOTIFICATION
        |--------------------------------------------------------------------------
        |
        | Uncomment this when your SMTP/email account is configured.
        |
        */

        // Mail::to(config('mail.contact_to'))
        //     ->send(new ContactInquiryReceived($inquiry));

        return response()->json([
            'message' => 'Your consultation inquiry has been submitted successfully. Our team will review your request and contact you.',
            'data' => new ContactInquiryResource($inquiry),
        ], 201);
    }

    /**
     * Display all inquiries.
     */
    public function index(Request $request)
    {
        $inquiries = ContactInquiry::query()
            ->when($request->filled('search'), function ($query) use ($request) {
                $search = $request->search;

                $query->where(function ($q) use ($search) {
                    $q->where('full_name', 'like', "%{$search}%")
                        ->orWhere('company', 'like', "%{$search}%")
                        ->orWhere('email', 'like', "%{$search}%");
                });
            })
            ->when($request->filled('status'), function ($query) use ($request) {
                $query->where('status', $request->status);
            })
            ->when($request->filled('preferred_date'), function ($query) use ($request) {
                $query->whereDate('preferred_date', $request->preferred_date);
            })
            ->orderByDesc('created_at')
            ->paginate($request->integer('per_page', 10));

        return ContactInquiryResource::collection($inquiries);
    }

    /**
     * Admin creates an inquiry manually.
     */
    public function store(StoreContactInquiryRequest $request)
    {
        $inquiry = ContactInquiry::create([
            ...$request->validated(),
            'status' => 'new',
        ]);

        return response()->json([
            'message' => 'Contact inquiry created successfully.',
            'data' => new ContactInquiryResource($inquiry),
        ], 201);
    }

    /**
     * Display a specific inquiry.
     */
    public function show(ContactInquiry $contactInquiry)
    {
        return new ContactInquiryResource($contactInquiry);
    }

    /**
     * Update an inquiry.
     */
    public function update(
        UpdateContactInquiryRequest $request,
        ContactInquiry $contactInquiry
    ) {
        $contactInquiry->update($request->validated());

        return response()->json([
            'message' => 'Contact inquiry updated successfully.',
            'data' => new ContactInquiryResource($contactInquiry->fresh()),
        ]);
    }

    /**
     * Delete an inquiry.
     */
    public function destroy(ContactInquiry $contactInquiry)
    {
        $contactInquiry->delete();

        return response()->json([
            'message' => 'Contact inquiry deleted successfully.',
        ]);
    }
}
