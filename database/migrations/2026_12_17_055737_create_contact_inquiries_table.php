
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('contact_inquiries', function (Blueprint $table) {
            $table->id();

            $table->string('full_name');
            $table->string('company');
            $table->string('email');

            $table->string('consultation_arrangement');
            $table->date('preferred_date');
            $table->string('preferred_time');

            $table->string('area_of_interest')->nullable();
            $table->longText('concerns')->nullable();

            $table->string('status')->default('new');
            $table->longText('admin_notes')->nullable();

            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('contact_inquiries');
    }
};
