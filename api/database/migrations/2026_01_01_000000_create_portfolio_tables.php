<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    public function up(): void
    {
        Schema::create('projects', function (Blueprint $t) {
            $t->id();
            $t->string('title');
            $t->string('slug')->unique();
            $t->text('description');
            $t->string('url')->nullable();
            $t->json('tags')->nullable();
            $t->unsignedInteger('sort')->default(0);
            $t->timestamps();
        });
        Schema::create('experiences', function (Blueprint $t) {
            $t->id();
            $t->string('role');
            $t->string('company');
            $t->string('period');
            $t->text('summary');
            $t->unsignedInteger('sort')->default(0);
            $t->timestamps();
        });
        Schema::create('skills', function (Blueprint $t) {
            $t->id();
            $t->string('name');
            $t->string('group')->default('Backend');
            $t->unsignedInteger('sort')->default(0);
            $t->timestamps();
        });
        Schema::create('posts', function (Blueprint $t) {
            $t->id();
            $t->string('title');
            $t->string('slug')->unique();
            $t->text('excerpt');
            $t->longText('body')->nullable();
            $t->timestamp('published_at')->nullable();
            $t->timestamps();
        });
        Schema::create('messages', function (Blueprint $t) {
            $t->id();
            $t->string('name');
            $t->string('email');
            $t->text('message');
            $t->timestamps();
        });
    }

    public function down(): void
    {
        foreach (['messages', 'posts', 'skills', 'experiences', 'projects'] as $n) {
            Schema::dropIfExists($n);
        }
    }
};
