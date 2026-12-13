<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('team_members', function (Blueprint $table) {
            $table->id();
            $table->string('slug')->unique();
            $table->string('name');
            $table->string('title', 30)->nullable();
            $table->string('role');
            $table->string('department', 80)->default('Corpo clínico');
            $table->string('photo_path')->nullable();
            $table->string('summary', 300)->nullable();
            $table->text('bio')->nullable();
            $table->text('experience')->nullable();
            $table->text('education')->nullable();
            $table->string('cv_path')->nullable();
            $table->unsignedInteger('sort_order')->default(0);
            $table->boolean('published')->default(true);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('team_members');
    }
};
