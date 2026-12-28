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
docs/       PRD dan prototype
app/        route, root layout, metadata, dan global stylesheet
src/        komponen halaman
```

Konten di tahap template masih berupa placeholder visual. Jadwal dan membership dinamis, database, API, autentikasi, serta reservasi akan dikerjakan pada fase berikutnya.
