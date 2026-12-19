
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('videos', function (Blueprint $table) {
            $table->id();

            $table->string('title');
            $table->string('slug')->unique();

            $table->longText('description')->nullable();

            // youtube, vimeo, upload
            $table->string('video_type');

            // External video URL
            $table->string('video_url')->nullable();

            // Uploaded MP4 path
            $table->string('video_file')->nullable();

            // Thumbnail image path
            $table->string('thumbnail')->nullable();

            $table->timestamp('published_at')->nullable();

            $table->boolean('is_active')->default(true);

            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('videos');
    }
};
