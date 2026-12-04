<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->boolean('active')->default(true)->after('role');
            $table->string('invitation_token', 64)->nullable()->unique()->after('active'); // guarda só o hash (sha256)
            $table->timestamp('invited_at')->nullable()->after('invitation_token');
            $table->timestamp('invitation_expires_at')->nullable()->after('invited_at');
            $table->timestamp('activated_at')->nullable()->after('invitation_expires_at'); // quando definiu a palavra-passe
        });

        // Contas que já existiam (ex.: criadas pelo seeder) contam como activadas.
        DB::table('users')->update(['activated_at' => now()]);
    }

    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            $table->dropUnique(['invitation_token']);
            $table->dropColumn(['active', 'invitation_token', 'invited_at', 'invitation_expires_at', 'activated_at']);
        });
    }
};
