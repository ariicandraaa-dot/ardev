<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Setting extends Model
{
    protected $primaryKey = 'key';
    public $incrementing = false;
    protected $keyType = 'string';
    protected $guarded = [];
    protected $casts = ['value' => 'array'];

    /** Seluruh pengaturan: nilai bawaan config digabung dengan nilai tersimpan di DB. */
    public static function all_merged(): array
    {
        $defaults = config('portfolio');
        unset($defaults['admin']);

        $out = $defaults;
        foreach (static::all() as $s) {
            if (is_array($s->value)) {
                $out[$s->key] = $s->value;
            }
        }
        // profil: gabung per-field agar field baru tetap punya nilai bawaan
        $out['profile'] = array_merge($defaults['profile'], (array) ($out['profile'] ?? []));

        foreach (['poster', 'services', 'steps', 'faqs'] as $key) {
            if (! is_array($out[$key] ?? null)) {
                $out[$key] = $defaults[$key] ?? [];
            }
        }

        return $out;
    }
}
