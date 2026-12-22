export const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

// Data cadangan bila API belum jalan. Konten sebenarnya diatur dari /admin.
export const fallback = {
  profile: {
    brand: 'Ar Dev',
    name: 'Ari Candra Arkananta',
    title: 'Software Engineer & Technical Leader',
    tagline: 'Membangun produk web yang cepat, rapi, dan scalable dengan workflow AI-native.',
    badge: 'Web Developer & Technical Leader',
    subtitle: 'Butuh Website yang Cepat,',
    subtitle_em: 'Rapi, dan Scalable?',
    location: 'Indonesia',
    email: 'halo@example.com',
    whatsapp: '6285334958963',
    hero_image: '/images/hero.jpg',
    about: 'Software engineer berpengalaman membangun aplikasi web end-to-end dengan fokus pada performa, arsitektur bersih, dan pengalaman pengguna yang nyaman.',
  },
  poster: ['PERFORMA CEPAT', '3 STACK UTAMA', '20+ PROYEK', '5+ TAHUN PENGALAMAN', 'KODE TERUJI'],
  services: [
    { t: 'Web App Laravel', d: 'Sistem backend, dashboard, dan API yang rapi, aman, dan mudah dikembangkan.', i: '⚙️' },
    { t: 'Frontend Modern', d: 'Antarmuka cepat dengan Next.js atau Nuxt, responsif, dan ramah SEO.', i: '🖥️' },
    { t: 'Database & Cache', d: 'Desain MySQL yang efisien dengan Redis untuk performa tinggi.', i: '🗄️' },
    { t: 'Integrasi & Otomasi', d: 'Payment gateway, notifikasi WhatsApp, dan alur kerja berbasis AI.', i: '🔌' },
  ],
  steps: ['Konsultasi kebutuhan', 'Proposal & estimasi', 'Pengembangan bertahap', 'Rilis & dukungan'],
  faqs: [
    { q: 'Berapa lama pengerjaan sebuah website?', a: 'Tergantung skala. Landing page 1–2 minggu, aplikasi web 1–3 bulan.' },
    { q: 'Teknologi apa yang dipakai?', a: 'Laravel, Next.js/Nuxt, MySQL, dan Redis.' },
    { q: 'Apakah ada dukungan setelah rilis?', a: 'Ada. Pemeliharaan dan pengembangan lanjutan bisa disepakati sejak awal.' },
  ],
  experiences: [
    { id: 1, role: 'Technical Leader', company: 'Perusahaan A', period: '2022 – Sekarang', summary: 'Memimpin tim engineering dan menentukan standar arsitektur aplikasi.' },
    { id: 2, role: 'Full-stack Developer', company: 'Perusahaan B', period: '2018 – 2022', summary: 'Membangun dan memelihara sistem web berbasis Laravel, MySQL, dan JavaScript modern.' },
  ],
  projects: [
    { id: 1, title: 'System SPP — PBV PORVOS Sidoarjo', slug: 'system-spp-pbv-porvos-sidoarjo', description: 'Sistem manajemen SPP bulanan, rekonsiliasi kas, gaji pelatih, pengingat WhatsApp, dan laporan laba/rugi klub.', url: 'https://porvos-spp-upload.vercel.app/', image: '/images/project-porvos.jpg', tags: ['Web App', 'Sistem SPP', 'WhatsApp'] },
    { id: 2, title: 'Dashboard SaaS & CRM', slug: 'dashboard-saas-crm', description: 'Sistem manajemen pelanggan dan laporan real-time berbasis Laravel & MySQL.', url: '#contact', image: '/images/project-1.jpg', tags: ['Laravel', 'MySQL'] },
    { id: 3, title: 'Platform Analitik & Toko', slug: 'platform-analitik-toko', description: 'Storefront modern dengan analitik penjualan cepat menggunakan Next.js & Redis.', url: '#contact', image: '/images/project-2.jpg', tags: ['Next.js', 'Redis'] },
    { id: 4, title: 'Aplikasi Web Responsif', slug: 'aplikasi-web-responsif', description: 'Portal layanan mobile-first yang ringan dan ramah SEO dengan Nuxt & Tailwind.', url: '#contact', image: '/images/project-3.jpg', tags: ['Nuxt', 'Tailwind'] },
  ],
  skills: [
    { id: 1, name: 'Laravel', group: 'Backend' },
    { id: 2, name: 'MySQL', group: 'Backend' },
    { id: 3, name: 'Redis', group: 'Backend' },
    { id: 4, name: 'Next.js', group: 'Frontend' },
    { id: 5, name: 'Nuxt', group: 'Frontend' },
    { id: 6, name: 'Tailwind CSS', group: 'Frontend' },
  ],
  posts: [
    {
      id: 1,
      title: 'Membangun Arsitektur Web yang Cepat dengan Laravel & Next.js',
      slug: 'arsitektur-laravel-nextjs',
      excerpt: 'Panduan singkat memisahkan REST API Laravel dan frontend SSR Next.js agar scalable.',
      body: 'Memisahkan backend Laravel sebagai REST API dan frontend Next.js sebagai lapisan presentasi SSR memberikan fleksibilitas tinggi.\n\n1. Gunakan Redis untuk caching response endpoint yang sering diakses seperti /api/portfolio.\n2. Validasi seluruh input di sisi server menggunakan Form Request atau $request->validate().\n3. Terapkan fallback yang rapi di frontend agar antarmuka tetap informatif meski API sedang dalam pemeliharaan.',
      published_at: '2026-01-15',
    },
    {
      id: 2,
      title: 'Tips Optimasi Query MySQL untuk Aplikasi Skala Menengah',
      slug: 'optimasi-query-mysql',
      excerpt: 'Indeks yang tepat, eager loading, dan strategi caching dapat memangkas waktu respons secara drastis.',
      body: 'Performa aplikasi web sangat ditentukan oleh efisiensi akses basis data.\n\nPastikan kolom yang sering dipakai di WHERE, ORDER BY, atau JOIN sudah memiliki indeks. Hindari masalah N+1 dengan eager loading di Eloquent, dan manfaatkan caching untuk data referensi yang jarang berubah.',
      published_at: '2026-02-02',
    },
    {
      id: 3,
      title: 'Checklist Sebelum Deploy Website ke Production',
      slug: 'checklist-deploy-production',
      excerpt: 'Hal-hal penting dari konfigurasi .env, keamanan admin, hingga pengujian tampilan mobile.',
      body: 'Sebelum situs dibuka untuk publik, periksa kembali beberapa poin kunci:\n\n- Set APP_DEBUG=false dan ganti ADMIN_PASSWORD dengan kata sandi kuat.\n- Pastikan HTTPS aktif dan semua tautan eksternal menggunakan rel="noopener noreferrer".\n- Uji form kontak dan tampilan responsif di layar ponsel.',
      published_at: '2026-02-20',
    },
  ],
};

export const defaultProjectImages = [
  '/images/project-1.jpg',
  '/images/project-2.jpg',
  '/images/project-3.jpg',
];

export function getWhatsappUrl(profile, message) {
  const raw = String(profile?.whatsapp || '').replace(/\D/g, '');
  if (!raw || raw === '6280000000000') return null;
  const num = raw.startsWith('0') ? `62${raw.slice(1)}` : raw;
  const text = encodeURIComponent(
    message || `Halo ${profile?.brand || 'Ar Dev'}, saya ingin berkonsultasi mengenai pembuatan website.`
  );
  return `https://wa.me/${num}?text=${text}`;
}

export async function getPortfolio() {
  try {
    // no-store: perubahan dari /admin langsung tampil (API sendiri sudah di-cache di Redis/file)
    const res = await fetch(`${API}/api/portfolio`, { cache: 'no-store' });
    if (!res.ok) throw new Error('bad status');
    const data = await res.json();
    return {
      ...fallback,
      ...data,
      profile: { ...fallback.profile, ...(data.profile || {}) },
      poster: Array.isArray(data.poster) && data.poster.length ? data.poster : fallback.poster,
      services: Array.isArray(data.services) && data.services.length ? data.services : fallback.services,
      steps: Array.isArray(data.steps) && data.steps.length ? data.steps : fallback.steps,
      faqs: Array.isArray(data.faqs) && data.faqs.length ? data.faqs : fallback.faqs,
      experiences: Array.isArray(data.experiences) && data.experiences.length ? data.experiences : fallback.experiences,
      projects: Array.isArray(data.projects) && data.projects.length ? data.projects : fallback.projects,
      skills: Array.isArray(data.skills) && data.skills.length ? data.skills : fallback.skills,
      posts: Array.isArray(data.posts) && data.posts.length ? data.posts : fallback.posts,
    };
  } catch {
    return fallback;
  }
}

export async function getPost(slug) {
  try {
    const res = await fetch(`${API}/api/posts/${encodeURIComponent(slug)}`, { cache: 'no-store' });
    if (res.ok) return await res.json();
  } catch {
    // fallback ke artikel contoh saat API offline
  }
  return fallback.posts.find((p) => p.slug === slug) || null;
}
