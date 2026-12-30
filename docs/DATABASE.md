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
members ─── member_sessions

studio_areas (catalog area studio)
```

- `coaches`: profil pelatih.
- `members`: calon akun anggota; password hanya disimpan sebagai `password_hash` saat autentikasi dibuat.
- `member_sessions`: token session anggota disimpan sebagai SHA-256 hash, dengan waktu kedaluwarsa dan pencabutan.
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
   psql -U postgres -d wbgym -f db/migrations/003_member_sessions.sql
   psql -U postgres -d wbgym -f db/seed.sql
   ```

Jika database sudah memiliki tabel dari migration `001` dan `002`, jangan ulangi keduanya. Terapkan hanya migration baru yang belum ada di database, misalnya `003_member_sessions.sql` untuk fitur akun.

5. Jalankan Next.js dengan `npm run dev`. Untuk mengecek koneksi API, buka:
   - `http://localhost:3000/api/classes`
   - `http://localhost:3000/api/classes?day=senin`
   - `http://localhost:3000/api/membership-plans`
   - `http://localhost:3000/api/coaches`
   - `http://localhost:3000/api/studio-areas`

Seed bisa dijalankan ulang untuk memperbarui data contoh tanpa membuat duplikat. Untuk database yang sudah berisi tabel/data, periksa skemanya terlebih dahulu dan jangan menjalankan ulang migration secara otomatis. Perubahan skema baru dibuat dalam file migration bernomor berikutnya.

### Database yang sudah memiliki migration 001 dan 002

Fitur akun membutuhkan tabel baru `member_sessions`. Terapkan hanya migration tambahan ini setelah memastikan `members` sudah tersedia:

```powershell
psql -U postgres -d wbgym -f db/migrations/003_member_sessions.sql
```

Migration ini hanya membuat tabel session dan index. Tidak mengubah atau menghapus baris anggota yang sudah ada.

## API MVP

| Method | Endpoint | Hasil |
| --- | --- | --- |
| GET | `/api/classes` | Semua jadwal mingguan yang aktif. |
| GET | `/api/classes?day=senin` | Jadwal untuk satu hari; nilai hari yang diterima `senin`, `selasa`, `rabu`, `kamis`, `jumat`, `sabtu`, atau `minggu`. |
| GET | `/api/membership-plans` | Paket aktif berdasarkan urutan tier. |
| GET | `/api/coaches` | Pelatih aktif. |
| GET | `/api/studio-areas` | Area/fasilitas aktif berdasarkan urutan tampil. |
| POST | `/api/auth/register` | Membuat akun anggota dan session. |
| POST | `/api/auth/login` | Memeriksa kredensial dan membuat session. |
| GET | `/api/auth/me` | Mengembalikan profil anggota pada session aktif. |
| POST | `/api/auth/logout` | Mencabut session aktif dan menghapus cookie. |

Endpoint publik mengembalikan HTTP `503` bila koneksi database belum tersedia dan tidak membocorkan detail koneksi ke browser. UI tetap memakai data lokal contoh saat API belum tersedia. Reservasi dan pengelolaan data admin belum dibuka.

## Keamanan dan batasan

- `DATABASE_URL` hanya dibaca server. Jangan beri prefix `NEXT_PUBLIC_`.
- Query jadwal memakai parameter SQL; jangan membangun query dari string input pengguna.
- Session menggunakan cookie `HttpOnly`, `SameSite=Lax`, dan `Secure` pada production; token acak yang diberikan ke browser tidak disimpan mentah di database.
- Password di-hash menggunakan `scrypt` dari modul crypto Node.js; aplikasi tidak pernah menyimpan password asli.
- Sebelum deployment publik, tambahkan pembatasan percobaan login dan proses pemulihan akun.
- Belum ada reservasi aktif, pembayaran, atau dashboard admin.
- Seed berisi data demo, bukan informasi operasional gym yang terverifikasi.
