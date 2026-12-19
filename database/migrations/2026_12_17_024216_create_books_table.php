<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    
    public function up(): void
    {
        Schema::create('books', function (Blueprint $table) {
            $table->id();

            // Book Information
            $table->string('title');
            $table->string('slug')->unique();
            $table->string('author_name')->nullable();
            $table->longText('description')->nullable();

            // Files
            $table->string('cover_image')->nullable();
            $table->string('downloadable_file')->nullable();

            // Publishing
            $table->date('published_at')->nullable();
            $table->boolean('is_active')->default(true);

            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('books');
    }

};
