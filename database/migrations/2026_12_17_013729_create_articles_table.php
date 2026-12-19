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
    Schema::create('articles', function (Blueprint $table) {
        $table->id();

        // Relationships
        $table->foreignId('category_id')
            ->nullable()
            ->constrained('article_categories')
            ->nullOnDelete();

        $table->foreignId('author_id')
            ->nullable()
            ->constrained('authors')
            ->nullOnDelete();

        // Article Information
        $table->string('title');
        $table->string('slug')->unique();
        $table->text('excerpt')->nullable();
        $table->longText('content')->nullable();

        // Featured Image
        $table->string('featured_image')->nullable();

        // Publishing
        $table->string('status')->default('draft');
        $table->timestamp('published_at')->nullable();

        $table->timestamps();
        $table->softDeletes();
    });
}

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('articles');
    }
};
