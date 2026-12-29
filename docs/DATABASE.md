# Database dan API WBGYM

## Teknologi

- PostgreSQL sebagai database relasional.
- `pg` sebagai driver PostgreSQL pada server Next.js.
- Next.js Route Handlers untuk endpoint baca data publik.

## Skema

```text
coaches ───────────────┐
                       ├── class_schedules ─── class_sessions ─── reservations ─── members
class_types ───────────┘

members ─── member_memberships ─── membership_plans

studio_areas (catalog area studio)
```

- `coaches`: profil pelatih.
- `members`: calon akun anggota; password hanya disimpan sebagai `password_hash` saat autentikasi dibuat.
- `class_types`: katalog jenis kelas.
- `class_schedules`: jadwal mingguan berulang, memakai nomor hari ISO (Senin `1` sampai Minggu `7`).
- `class_sessions`: sesi bertanggal yang nantinya dibuat dari jadwal mingguan untuk proses reservasi.
- `reservations`: pemesanan anggota pada sesi tertentu. Indeks unik parsial mencegah anggota tercatat dua kali pada sesi yang sama selama status pemesanan `confirmed` atau `attended`.
- `membership_plans`: katalog paket dan manfaat dalam JSONB.
- `member_memberships`: paket yang dimiliki anggota dan masa berlakunya.
- `studio_areas`: daftar fasilitas/area studio yang ditampilkan di landing page.

Struktur `studio_areas` yang dipakai database saat ini:

| Kolom | Tipe | Aturan |
| --- | --- | --- |
| `id` | `SERIAL` / `INTEGER` | Primary key |
| `slug` | `VARCHAR(100)` | `NOT NULL`, unik |
| `display_order` | `INTEGER` | `NOT NULL`, default `0` |
| `title` | `VARCHAR(150)` | `NOT NULL` |
| `description` | `TEXT` | Nullable |
| `is_active` | `BOOLEAN` | `NOT NULL`, default `TRUE` |
| `created_at` | `TIMESTAMP` | Default `NOW()` |
| `updated_at` | `TIMESTAMP` | Default `NOW()` |

Migration `002_studio_areas.sql` menggambarkan struktur ini untuk setup baru dan membuat index `studio_areas_active_order_idx` pada `display_order` untuk baris aktif. Database yang sudah memiliki tabel dan data tidak perlu menjalankan ulang migration ini; perubahan pada file migration tidak mengubah tabel yang telah dibuat oleh PostgreSQL.

## Menyiapkan PostgreSQL lokal

1. Pasang PostgreSQL dan pastikan `psql` tersedia di terminal.
2. Buat database kosong bernama `wbgym`:

   ```powershell
   psql -U postgres -d postgres -c "CREATE DATABASE wbgym;"
   ```

3. Salin `.env.example` menjadi `.env.local`, lalu ganti password koneksi dengan password PostgreSQL lokal Anda. File `.env.local` sudah diabaikan Git.
4. Terapkan migrasi dan data contoh:

   ```powershell
   psql -U postgres -d wbgym -f db/migrations/001_initial_schema.sql
   psql -U postgres -d wbgym -f db/migrations/002_studio_areas.sql
   psql -U postgres -d wbgym -f db/seed.sql
   ```

5. Jalankan Next.js dengan `npm run dev`. Untuk mengecek koneksi API, buka:
   - `http://localhost:3000/api/classes`
   - `http://localhost:3000/api/classes?day=senin`
   - `http://localhost:3000/api/membership-plans`
   - `http://localhost:3000/api/coaches`
   - `http://localhost:3000/api/studio-areas`

Seed bisa dijalankan ulang untuk memperbarui data contoh tanpa membuat duplikat. Untuk database yang sudah berisi tabel/data, periksa skemanya terlebih dahulu dan jangan menjalankan ulang migration secara otomatis. Perubahan skema baru dibuat dalam file migration bernomor berikutnya.

## API MVP

| Method | Endpoint | Hasil |
| --- | --- | --- |
| GET | `/api/classes` | Semua jadwal mingguan yang aktif. |
| GET | `/api/classes?day=senin` | Jadwal untuk satu hari; nilai hari yang diterima `senin`, `selasa`, `rabu`, `kamis`, `jumat`, `sabtu`, atau `minggu`. |
| GET | `/api/membership-plans` | Paket aktif berdasarkan urutan tier. |
| GET | `/api/coaches` | Pelatih aktif. |
| GET | `/api/studio-areas` | Area/fasilitas aktif berdasarkan urutan tampil. |

Endpoint mengembalikan HTTP `503` bila koneksi database belum tersedia dan tidak membocorkan detail koneksi ke browser. UI tetap memakai data lokal contoh saat API belum tersedia. Endpoint perubahan data, reservasi, dan autentikasi belum dibuka pada fase ini.

## Keamanan dan batasan

- `DATABASE_URL` hanya dibaca server. Jangan beri prefix `NEXT_PUBLIC_`.
- Query jadwal memakai parameter SQL; jangan membangun query dari string input pengguna.
- Belum ada kredensial anggota, reservasi aktif, pembayaran, atau dashboard admin.
- Seed berisi data demo, bukan informasi operasional gym yang terverifikasi.
