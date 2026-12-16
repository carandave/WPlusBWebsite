<?php

namespace App\Services;

use App\Models\Filepond;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use RuntimeException;

class FilepondService
{
    public function moveToPublic(
        string $directory,
        string $destinationDirectory,
    ): string {
        $filepond = Filepond::where('directory', $directory)->firstOrFail();

        $filename = $filepond->blob . '.' . $filepond->file_extension;
        $temporaryPath = "{$directory}/{$filename}";

        $temporaryDisk = Storage::disk('filepond');
        $publicDisk = Storage::disk('public');

        if (!$temporaryDisk->exists($temporaryPath)) {
            throw new RuntimeException('Temporary FilePond image not found.');
        }

        $extension = strtolower($filepond->file_extension);

        if (!in_array($extension, ['jpg', 'jpeg', 'png', 'webp'], true)) {
            throw new RuntimeException('Invalid image extension.');
        }

        $newFilename = Str::uuid() . '.' . $extension;

        $destinationPath = "{$destinationDirectory}/{$newFilename}";

        $publicDisk->makeDirectory($destinationDirectory);

        $stream = $temporaryDisk->readStream($temporaryPath);

        if (!$stream) {
            throw new RuntimeException('Unable to read temporary image.');
        }

        try {
            $saved = $publicDisk->put($destinationPath, $stream);

            if (!$saved || !$publicDisk->exists($destinationPath)) {
                throw new RuntimeException('Failed to save image.');
            }
        } finally {
            if (is_resource($stream)) {
                fclose($stream);
            }
        }

        // Remove temporary upload after successful transfer.
        if ($temporaryDisk->deleteDirectory($directory)) {
            $filepond->delete();
        }

        return $destinationPath;
    }
}