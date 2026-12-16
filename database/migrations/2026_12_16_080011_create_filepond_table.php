<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('filepond', function (Blueprint $table) {
            $table->id();
            $table->string('directory', 32)->index();
            $table->string('blob', 32);
            $table->string('file_extension', 20);
            $table->string('remarks')->nullable();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('filepond');
    }
};
