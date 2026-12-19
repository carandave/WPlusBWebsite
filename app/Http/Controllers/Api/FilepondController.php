<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Filepond;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class FilepondController extends Controller
{
    /**
     * Upload temporary file.
     */
    public function upload(Request $request)
    {
        $request->validate([
            'filepond' => [
                'required',
                'file',
                'mimes:jpg,jpeg,png,webp,pdf,mp4',
                'max:204800',
            ],
        ]);

        $file = $request->file('filepond');

        $directoryToken = Str::random(32);

        while (Filepond::where('directory', $directoryToken)->exists()) {
            $directoryToken = Str::random(32);
        }

        $blob = Str::random(32);
        $extension = strtolower($file->getClientOriginalExtension());

        $filename = $blob . '.' . $extension;

        $file->storeAs(
            $directoryToken,
            $filename,
            'filepond'
        );

        $filepond = Filepond::create([
            'directory' => $directoryToken,
            'blob' => $blob,
            'file_extension' => $extension,
            'remarks' => $file->getClientOriginalName(),
        ]);

        return response()->json([
            'filepond_id' => $filepond->id,
            'filepond_dir' => $directoryToken,
        ], 201);
    }

    /**
     * Load temporary image.
     */
    public function show(string $directory)
    {
        $filepond = Filepond::where('directory', $directory)
            ->firstOrFail();

        $filename = $filepond->blob . '.'
            . $filepond->file_extension;

        $path = $directory . '/' . $filename;

        abort_unless(
            Storage::disk('filepond')->exists($path),
            404,
            'File not found.'
        );

        return Storage::disk('filepond')->response(
            $path,
            null,
            [
                'Cache-Control' => 'private, no-store',
                'X-Content-Type-Options' => 'nosniff',
            ]
        );
    }

    /**
     * Revoke temporary upload.
     */
    public function revoke(Request $request)
    {
        $request->validate([
            'filepond' => ['required', 'string'],
        ]);

        $directory = $request->input('filepond');

        DB::transaction(function () use ($directory) {
            Filepond::where('directory', $directory)->delete();

            Storage::disk('filepond')->deleteDirectory($directory);
        });

        return response()->json([
            'message' => 'Temporary upload removed successfully.',
        ]);
    }
}
