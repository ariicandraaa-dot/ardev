<?php

namespace Database\Seeders;

use App\Models\Experience;
use App\Models\Post;
use App\Models\Project;
use App\Models\Skill;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        foreach ([
            ['Technical Leader', 'Perusahaan A', '2022 – Sekarang', 'Memimpin tim dan menentukan standar engineering.'],
            ['Full-stack Developer', 'Perusahaan B', '2018 – 2022', 'Membangun sistem web berbasis Laravel.'],
        ] as $i => [$role, $company, $period, $summary]) {
            Experience::firstOrCreate(
                compact('role', 'company'),
                compact('period', 'summary') + ['sort' => $i]
            );
        }

        foreach ([
            ['System SPP — PBV PORVOS Sidoarjo', 'system-spp-pbv-porvos-sidoarjo', 'Sistem manajemen SPP bulanan, rekonsiliasi kas, gaji pelatih, pengingat WhatsApp, dan laporan laba/rugi klub.', 'https://porvos-spp-upload.vercel.app/', '/images/project-porvos.jpg', ['Web App', 'Sistem SPP', 'WhatsApp']],
            ['Proyek Satu', 'proyek-satu', 'Deskripsi singkat proyek.', '#', '/images/project-1.jpg', ['Laravel', 'MySQL']],
            ['Proyek Dua', 'proyek-dua', 'Deskripsi singkat proyek.', '#', '/images/project-2.jpg', ['Next.js', 'Redis']],
            ['Proyek Tiga', 'proyek-tiga', 'Deskripsi singkat proyek.', '#', '/images/project-3.jpg', ['Nuxt', 'Tailwind']],
        ] as $i => [$title, $slug, $description, $url, $image, $tags]) {
            Project::updateOrCreate(
                compact('slug'),
                compact('title', 'description', 'url', 'image', 'tags') + ['sort' => $i]
            );
        }

        foreach ([
            'Backend' => ['Laravel', 'MySQL', 'Redis'],
            'Frontend' => ['Next.js', 'Nuxt', 'Tailwind CSS'],
        ] as $group => $names) {
            foreach ($names as $i => $name) {
                Skill::firstOrCreate(
                    compact('name', 'group'),
                    ['sort' => $i]
                );
            }
        }

        Post::firstOrCreate(
            ['slug' => 'artikel-pertama'],
            [
                'title' => 'Artikel Pertama',
                'excerpt' => 'Ringkasan artikel.',
                'body' => 'Isi artikel.',
                'published_at' => now(),
            ]
        );
    }
}
