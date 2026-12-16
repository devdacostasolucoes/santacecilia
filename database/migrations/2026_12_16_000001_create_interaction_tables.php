<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        // Comentários em notícias (noticia), fotografias (foto) e formações (formacao). Moderados.
        Schema::create('comments', function (Blueprint $table) {
            $table->id();
            $table->string('target_type', 20);
            $table->unsignedBigInteger('target_id');
            $table->string('author_name', 80);
            $table->text('body');
            $table->string('status', 12)->default('pending'); // pending | approved | rejected
            $table->string('ip_hash', 64)->nullable();
            $table->timestamps();
            $table->index(['target_type', 'target_id', 'status']);
        });

        Schema::create('testimonials', function (Blueprint $table) {
            $table->id();
            $table->string('name', 80);
            $table->string('context', 120)->nullable(); // ex.: Utente, Formando, Familiar
            $table->text('body');
            $table->unsignedTinyInteger('rating')->nullable();
            $table->unsignedBigInteger('course_id')->nullable();
            $table->string('status', 12)->default('pending');
            $table->boolean('featured')->default(false);
            $table->string('ip_hash', 64)->nullable();
            $table->timestamps();
            $table->index(['status', 'course_id']);
        });

        Schema::create('course_registrations', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('course_id');
            $table->string('name', 120);
            $table->string('phone', 40);
            $table->string('email', 150)->nullable();
            $table->string('notes', 500)->nullable();
            $table->boolean('waitlist')->default(false); // true = "avisem-me da próxima turma"
            $table->string('status', 12)->default('new'); // new | contacted | confirmed | cancelled
            $table->timestamps();
            $table->index(['course_id', 'status']);
        });

        // Reclamações, sugestões e elogios: PRIVADOS (só a administração vê).
        Schema::create('feedback_messages', function (Blueprint $table) {
            $table->id();
            $table->string('reference', 16)->unique();
            $table->string('type', 12); // reclamacao | sugestao | elogio
            $table->string('name', 120)->nullable();
            $table->string('contact', 150)->nullable();
            $table->string('subject', 150);
            $table->text('message');
            $table->string('status', 12)->default('new'); // new | in_progress | resolved
            $table->text('admin_notes')->nullable();
            $table->timestamp('resolved_at')->nullable();
            $table->string('ip_hash', 64)->nullable();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('feedback_messages');
        Schema::dropIfExists('course_registrations');
        Schema::dropIfExists('testimonials');
        Schema::dropIfExists('comments');
    }
};
