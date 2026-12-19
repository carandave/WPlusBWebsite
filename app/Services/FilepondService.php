<?php

namespace App\Services;

use App\Models\Filepond;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;
use RuntimeException;

class FilepondService
{
    /**
     * Move temporary image to permanent public storage.
     */
    public function moveToPublic(
        string $directory,
        string $destinationDirectory,
    ): string {
        $filepond = Filepond::where('directory', $directory)->firstOrFail();

        $extension = strtolower($filepond->file_extension);

        if (!in_array($extension, ['jpg', 'jpeg', 'png', 'webp'], true)) {
            throw new RuntimeException('Invalid image extension.');
        }

        return $this->transferFile(
            $filepond,
            $directory,
            $destinationDirectory,
            $extension
        );
    }

    /**
     * Move temporary PDF document to permanent public storage.
     */
    public function moveDocumentToPublic(
        string $directory,
        string $destinationDirectory,
    ): string {
        $filepond = Filepond::where('directory', $directory)->firstOrFail();

        $extension = strtolower($filepond->file_extension);

        if ($extension !== 'pdf') {
            throw new RuntimeException('Only PDF files are allowed.');
        }

        return $this->transferFile(
            $filepond,
            $directory,
            $destinationDirectory,
            'pdf'
        );
    }

    public function moveVideoToPublic(
        string $directory,
        string $destinationDirectory,
    ): string {
        $filepond = Filepond::where('directory', $directory)->firstOrFail();

        $extension = strtolower($filepond->file_extension);

        if ($extension !== 'mp4') {
            throw new RuntimeException('Only MP4 videos are allowed.');
        }

        return $this->transferFile(
            $filepond,
            $directory,
            $destinationDirectory,
            'mp4'
        );
    }

    /**
     * Shared file transfer logic.
     */
    private function transferFile(
        Filepond $filepond,
        string $directory,
        string $destinationDirectory,
        string $extension
    ): string {
        $filename = $filepond->blob . '.' . $filepond->file_extension;
        $temporaryPath = "{$directory}/{$filename}";

        $temporaryDisk = Storage::disk('filepond');
        $publicDisk = Storage::disk('public');

        if (!$temporaryDisk->exists($temporaryPath)) {
            throw new RuntimeException('Temporary FilePond file not found.');
        }

        $newFilename = Str::uuid() . '.' . $extension;

        $destinationPath = "{$destinationDirectory}/{$newFilename}";

        $publicDisk->makeDirectory($destinationDirectory);

        $stream = $temporaryDisk->readStream($temporaryPath);

        if (!$stream) {
            throw new RuntimeException('Unable to read temporary file.');
        }

        try {
            $saved = $publicDisk->put($destinationPath, $stream);

            if (!$saved || !$publicDisk->exists($destinationPath)) {
                throw new RuntimeException('Failed to save file.');
            }
        } finally {
            if (is_resource($stream)) {
                fclose($stream);
            }
        }

        // Delete temporary file and its database record.
        if ($temporaryDisk->deleteDirectory($directory)) {
            $filepond->delete();
        }

        return $destinationPath;
    }
}
