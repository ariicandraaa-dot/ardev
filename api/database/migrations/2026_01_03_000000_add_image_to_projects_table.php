<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        if (! Schema::hasColumn('projects', 'image')) {
            Schema::table('projects', function (Blueprint $t) {
                $t->string('image', 500)->nullable()->after('url');
            });
        }
    }

    public function down(): void
    {
        if (Schema::hasColumn('projects', 'image')) {
            Schema::table('projects', function (Blueprint $t) {
                $t->dropColumn('image');
            });
        }
    }
};
