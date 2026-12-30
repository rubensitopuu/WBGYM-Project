# WBGYM

Website gym responsif dengan identitas visual gelap dan aksen lime. Project menggunakan Next.js App Router dan JavaScript. Dokumen kebutuhan dan prototype tersedia di folder `docs/`.

## Teknologi

- Next.js (App Router)
- React
- JavaScript
- CSS biasa dengan design tokens pada `app/globals.css`

## Menjalankan project

Pastikan Node.js 20.9 atau lebih baru dan npm sudah terpasang, lalu jalankan:

```bash
npm install
npm run dev
```

Buka `http://localhost:3000`. Untuk membuat build produksi:

```bash
npm run build
npm run start
```

## Struktur saat ini

```text
docs/       PRD, prototype, dan panduan database
db/         migrasi PostgreSQL dan seed data
app/        halaman, layout, global stylesheet, dan API Route Handlers
src/        komponen halaman, data contoh, dan helper koneksi database
```

## Fitur MVP saat ini

- Jadwal kelas contoh dengan filter hari.
- Katalog Basic, Pro, dan VIP dengan pilihan tagihan bulanan/tahunan.
- Profil pelatih, area studio, dan kontak.
- Layout responsif dengan menu mobile.
- Jadwal, membership, pelatih, dan area studio dapat dimuat melalui API PostgreSQL.
- Registrasi, login, profil anggota, dan logout dengan database session.

Data contoh UI berada di `src/data/gymData.js`. Ikuti `docs/DATABASE.md` untuk menyiapkan PostgreSQL dan endpoint. Harga, slot, nama pelatih, email, serta jam operasional belum merupakan data operasional WBGYM. Reservasi dan dashboard admin menjadi lanjutan fase fitur anggota.
