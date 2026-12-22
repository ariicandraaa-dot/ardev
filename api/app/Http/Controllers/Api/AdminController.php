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
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class AdminController extends Controller
{
    /** Resource DB yang dapat di-CRUD: model + kolom yang boleh diisi. */
    private const RESOURCES = [
        'experiences' => [Experience::class, ['role', 'company', 'period', 'summary', 'sort']],
        'projects' => [Project::class, ['title', 'slug', 'description', 'url', 'image', 'tags', 'sort']],
        'skills' => [Skill::class, ['name', 'group', 'sort']],
        'posts' => [Post::class, ['title', 'slug', 'excerpt', 'body', 'published_at']],
    ];

    private const SETTING_KEYS = ['profile', 'poster', 'services', 'steps', 'faqs'];

    public function login(Request $request)
    {
        $data = $request->validate(['email' => 'required|email', 'password' => 'required|string']);

        $expectedEmail = (string) config('portfolio.admin.email');
        $expectedPassword = (string) config('portfolio.admin.password');

        if ($expectedEmail === '' || $expectedPassword === '') {
            return response()->json(['message' => 'Admin belum dikonfigurasi di server'], 503);
        }

        $ok = hash_equals($expectedEmail, $data['email'])
            && hash_equals($expectedPassword, $data['password']);
        if (! $ok) {
            return response()->json(['message' => 'Email atau password salah'], 422);
        }

        $token = Str::random(60);
        Cache::put('admin_token:'.hash('sha256', $token), true, now()->addHours(12));

        return ['token' => $token];
    }

    public function logout(Request $request)
    {
        Cache::forget('admin_token:'.hash('sha256', $request->bearerToken()));

        return ['ok' => true];
    }

    public function settings()
    {
        return Setting::all_merged();
    }

    public function saveSettings(Request $request)
    {
        $rules = [
            'profile' => 'sometimes|array',
            'profile.brand' => 'sometimes|required|string|max:60',
            'profile.name' => 'sometimes|required|string|max:120',
            'profile.title' => 'sometimes|required|string|max:160',
            'profile.tagline' => 'sometimes|nullable|string|max:500',
            'profile.badge' => 'sometimes|nullable|string|max:120',
            'profile.subtitle' => 'sometimes|nullable|string|max:160',
            'profile.subtitle_em' => 'sometimes|nullable|string|max:160',
            'profile.location' => 'sometimes|nullable|string|max:120',
            'profile.email' => 'sometimes|required|email|max:150',
            'profile.whatsapp' => 'sometimes|nullable|string|max:30',
            'profile.hero_image' => ['sometimes', 'nullable', 'string', 'max:500', $this->safeUrlRule(false)],
            'profile.about' => 'sometimes|nullable|string|max:3000',
            'poster' => 'sometimes|array',
            'poster.*' => 'required|string|max:120',
            'services' => 'sometimes|array',
            'services.*.i' => 'nullable|string|max:16',
            'services.*.t' => 'required|string|max:120',
            'services.*.d' => 'nullable|string|max:500',
            'steps' => 'sometimes|array',
            'steps.*' => 'required|string|max:160',
            'faqs' => 'sometimes|array',
            'faqs.*.q' => 'required|string|max:300',
            'faqs.*.a' => 'required|string|max:2000',
        ];
        $validated = $request->validate($rules);

        foreach (self::SETTING_KEYS as $key) {
            if (array_key_exists($key, $validated)) {
                $value = $validated[$key];
                if ($key === 'profile') {
                    $existing = Setting::find('profile')?->value;
                    $value = array_merge(
                        config('portfolio.profile'),
                        is_array($existing) ? $existing : [],
                        $value
                    );
                } elseif (in_array($key, ['poster', 'services', 'steps', 'faqs'], true)) {
                    $value = array_values($value);
                }
                Setting::updateOrCreate(['key' => $key], ['value' => $value]);
            }
        }
        Cache::forget('portfolio');

        return Setting::all_merged();
    }

    public function index(string $resource)
    {
        [$model] = $this->resolve($resource);

        return $model::orderByRaw($resource === 'posts' ? 'id desc' : 'sort asc, id asc')->get();
    }

    public function store(Request $request, string $resource)
    {
        [$model, $fields] = $this->resolve($resource);
        $data = $this->validateResource($request, $resource);
        $row = $model::create($this->payload($data, $fields, true));
        Cache::forget('portfolio');

        return response()->json($row, 201);
    }

    public function update(Request $request, string $resource, int $id)
    {
        [$model, $fields] = $this->resolve($resource);
        $row = $model::findOrFail($id);
        $data = $this->validateResource($request, $resource, $id);
        $row->update($this->payload($data, $fields, false));
        Cache::forget('portfolio');

        return $row;
    }

    public function destroy(string $resource, int $id)
    {
        [$model] = $this->resolve($resource);
        $model::findOrFail($id)->delete();
        Cache::forget('portfolio');

        return ['ok' => true];
    }

    public function messages()
    {
        return Message::orderByDesc('id')->get();
    }

    public function deleteMessage(int $id)
    {
        Message::findOrFail($id)->delete();

        return ['ok' => true];
    }

    private function resolve(string $resource): array
    {
        abort_unless(isset(self::RESOURCES[$resource]), 404);

        return self::RESOURCES[$resource];
    }

    private function validateResource(Request $request, string $resource, ?int $ignoreId = null): array
    {
        $uniqueRule = fn (string $table) => Rule::unique($table, 'slug')->ignore($ignoreId);

        $rules = match ($resource) {
            'experiences' => [
                'role' => 'required|string|max:150',
                'company' => 'required|string|max:150',
                'period' => 'required|string|max:100',
                'summary' => 'required|string|max:2000',
                'sort' => 'nullable|integer|min:0',
            ],
            'projects' => [
                'title' => 'required|string|max:150',
                'slug' => ['nullable', 'string', 'max:180', $uniqueRule('projects')],
                'description' => 'required|string|max:2000',
                'url' => ['nullable', 'string', 'max:500', $this->safeUrlRule(true)],
                'image' => ['nullable', 'string', 'max:500', $this->safeUrlRule(false)],
                'tags' => 'nullable',
                'sort' => 'nullable|integer|min:0',
            ],
            'skills' => [
                'name' => 'required|string|max:100',
                'group' => 'required|string|max:100',
                'sort' => 'nullable|integer|min:0',
            ],
            'posts' => [
                'title' => 'required|string|max:200',
                'slug' => ['nullable', 'string', 'max:220', $uniqueRule('posts')],
                'excerpt' => 'required|string|max:1000',
                'body' => 'nullable|string',
                'published_at' => 'nullable|date',
            ],
        };

        return $request->validate($rules);
    }

    private function safeUrlRule(bool $allowHash): \Closure
    {
        return function ($attribute, $value, $fail) use ($allowHash) {
            if ($value === null || $value === '') {
                return;
            }
            if ($allowHash && $value === '#') {
                return;
            }
            if (str_starts_with($value, '/') && ! str_starts_with($value, '//')) {
                return;
            }
            if (! preg_match('#^https?://#i', $value)) {
                $fail($allowHash
                    ? 'URL harus diawali http://, https://, /, atau #'
                    : 'URL gambar harus diawali http://, https://, atau /');
            }
        };
    }

    private function payload(array $validated, array $fields, bool $isCreate): array
    {
        $data = array_intersect_key($validated, array_flip($fields));

        if (in_array('slug', $fields, true)) {
            if (array_key_exists('slug', $data) && trim((string) $data['slug']) === '') {
                if ($isCreate && ! empty($data['title'])) {
                    $data['slug'] = Str::slug($data['title']).'-'.Str::lower(Str::random(4));
                } else {
                    unset($data['slug']);
                }
            } elseif ($isCreate && empty($data['slug']) && ! empty($data['title'])) {
                $data['slug'] = Str::slug($data['title']).'-'.Str::lower(Str::random(4));
            }
        }
        if (array_key_exists('tags', $data)) {
            if (is_string($data['tags'])) {
                $data['tags'] = array_values(array_filter(array_map('trim', explode(',', $data['tags']))));
            } elseif (is_array($data['tags'])) {
                $data['tags'] = array_values(array_filter(array_map('trim', array_map('strval', $data['tags']))));
            } else {
                $data['tags'] = [];
            }
        }
        if (array_key_exists('published_at', $data) && $data['published_at'] === '') {
            $data['published_at'] = null;
        }
        if (in_array('sort', $fields, true)) {
            $data['sort'] = isset($data['sort']) ? (int) $data['sort'] : 0;
        }

        return $data;
    }
}
