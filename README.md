# Portfolio Monorepo (Laravel + Next.js + Nuxt + MySQL + Redis)

Struktur situs mengikuti pola portfolio referensi (hero, tentang, pengalaman, proyek, blog, kontak). Tampilan dan konten dibuat sendiri (ATM: amati, tiru, modifikasi) — ganti placeholder dengan konten Anda.

| Folder | Fungsi | Port |
|---|---|---|
| `api/` | Laravel 12 REST API (MySQL, cache/queue/session di Redis via predis) | 8000 |
| `web-next/` | Frontend Next.js 15 (App Router, SSR + revalidate 60s) | 3000 |
| `web-nuxt/` | Frontend alternatif Nuxt 3 (tampilan sama) | 3001 |
| `docker-compose.yml` | MySQL 8.4 + Redis 7 | 3306 / 6379 |

## Menjalankan
```bash
docker compose up -d                       # MySQL + Redis
cd api && php artisan migrate --seed && php artisan serve   # http://localhost:8000
cd web-next && npm install && npm run dev  # http://localhost:3000
cd web-nuxt && npm install && npm run dev  # http://localhost:3001
```
Jika tanpa Docker, pakai MySQL/Redis lokal (XAMPP/Memurai) dan sesuaikan `api/.env`.

## Endpoint
- `GET /api/portfolio` — semua data (di-cache di Redis 5 menit; hapus dengan `php artisan cache:clear`)
- `GET /api/posts/{slug}`
- `POST /api/contact` — `name`, `email`, `message` (throttle 5/menit)

Profil diubah di `api/config/portfolio.php`; data lain di tabel MySQL (seed contoh di `DatabaseSeeder`).
Frontend punya data cadangan jika API mati. Atur URL API: `NEXT_PUBLIC_API_URL` (Next) / `NUXT_PUBLIC_API_URL` (Nuxt).

## Admin (CMS)
- Buka http://localhost:3000/admin, login dengan ADMIN_EMAIL / ADMIN_PASSWORD di api/.env (ganti sebelum deploy).
- Teks situs (profil, hero, poster, layanan, alur, FAQ) tersimpan di tabel settings; skill/pengalaman/proyek/artikel di tabelnya masing-masing; pesan kontak bisa dibaca dan dihapus.
- Endpoint: POST /api/admin/login, lalu header Authorization: Bearer token untuk /api/admin/*.

