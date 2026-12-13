<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('courses', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->string('title');
            $table->string('summary', 300)->nullable();
            $table->longText('description')->nullable();
            $table->string('category', 80)->nullable();
            $table->string('mode', 20)->default('Presencial');
            $table->string('duration', 80)->nullable();
            $table->date('starts_on')->nullable();
            $table->string('schedule')->nullable();
            $table->string('price', 80)->nullable();
            $table->unsignedInteger('seats')->nullable();
            $table->string('audience')->nullable();
            $table->string('cover_path')->nullable();
            $table->boolean('registration_open')->default(true);
            $table->boolean('published')->default(false);
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('courses');
    }
};
