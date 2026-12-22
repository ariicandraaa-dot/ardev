<?php

// Nilai bawaan konten situs. Dapat diubah dari halaman admin (/admin); data tersimpan di tabel `settings`.
return [
    'admin' => ['email' => env('ADMIN_EMAIL'), 'password' => env('ADMIN_PASSWORD')],
    'profile' => [
        'brand' => 'Ar Dev',
        'name' => 'Ari Candra Arkananta',
        'title' => 'Software Engineer & Technical Leader',
        'tagline' => 'Membangun produk web yang cepat, rapi, dan scalable dengan workflow AI-native.',
        'badge' => 'Web Developer & Technical Leader',
        'subtitle' => 'Butuh Website yang Cepat,',
        'subtitle_em' => 'Rapi, dan Scalable?',
        'location' => 'Indonesia',
        'email' => 'halo@example.com',
        'whatsapp' => '6285334958963',
        'hero_image' => '/images/hero.jpg',
        'about' => 'Tulis ringkasan singkat tentang perjalanan karier dan keahlian Anda di sini.',
    ],
    'poster' => ['PERFORMA CEPAT', '3 STACK UTAMA', '20+ PROYEK', '5+ TAHUN PENGALAMAN', 'KODE TERUJI'],
    'services' => [
        ['t' => 'Web App Laravel', 'd' => 'Sistem backend, dashboard, dan API yang rapi, aman, dan mudah dikembangkan.', 'i' => '⚙️'],
        ['t' => 'Frontend Modern', 'd' => 'Antarmuka cepat dengan Next.js atau Nuxt, responsif, dan ramah SEO.', 'i' => '🖥️'],
        ['t' => 'Database & Cache', 'd' => 'Desain MySQL yang efisien dengan Redis untuk performa tinggi.', 'i' => '🗄️'],
        ['t' => 'Integrasi & Otomasi', 'd' => 'Payment gateway, notifikasi WhatsApp, dan alur kerja berbasis AI.', 'i' => '🔌'],
    ],
    'steps' => ['Konsultasi kebutuhan', 'Proposal & estimasi', 'Pengembangan bertahap', 'Rilis & dukungan'],
    'faqs' => [
        ['q' => 'Berapa lama pengerjaan sebuah website?', 'a' => 'Tergantung skala. Landing page 1–2 minggu, aplikasi web 1–3 bulan.'],
        ['q' => 'Teknologi apa yang dipakai?', 'a' => 'Laravel, Next.js/Nuxt, MySQL, dan Redis.'],
        ['q' => 'Apakah ada dukungan setelah rilis?', 'a' => 'Ada. Pemeliharaan dan pengembangan lanjutan bisa disepakati sejak awal.'],
    ],
];
