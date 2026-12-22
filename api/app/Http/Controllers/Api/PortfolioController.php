<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Experience;
use App\Models\Message;
use App\Models\Post;
use App\Models\Project;
use App\Models\Setting;
use App\Models\Skill;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;

class PortfolioController extends Controller
{
    /** Seluruh data portfolio dalam satu response, di-cache di Redis. */
    public function index()
    {
        $data = Cache::remember('portfolio', 300, fn () => Setting::all_merged() + [
            'experiences' => Experience::orderBy('sort')->get(),
            'projects' => Project::orderBy('sort')->get(),
            'skills' => Skill::orderBy('sort')->get(),
            'posts' => Post::whereNotNull('published_at')
                ->orderByDesc('published_at')
                ->get(['id', 'title', 'slug', 'excerpt', 'published_at']),
        ]);

        return response()->json($data);
    }

    public function post(string $slug)
    {
        return Post::where('slug', $slug)->whereNotNull('published_at')->firstOrFail();
    }

    public function contact(Request $request)
    {
        if (filled($request->input('website'))) {
            return response()->json(['ok' => true], 201);
        }

        $data = $request->validate([
            'name' => 'required|string|max:100',
            'email' => 'required|email|max:150',
            'message' => 'required|string|max:3000',
        ]);

        Message::create($data);

        return response()->json(['ok' => true], 201);
    }
}
