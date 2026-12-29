# PRD — WB Gym Website

## 1. Deskripsi

WBGYM adalah website gym yang membantu calon member ataupun member untuk mengenal fasilitas, melihat jadwal kelas, membandingkan paket membership, dan menghubungi gym. Website dibuat secara bertahap, dengan dokumentasi dan database yang bisa dikembangkan.

## 2. Tujuan

- Membuat website gym yang profesional, responsif, dan mudah digunakan.
- Menyediakan informasi kelas, pelatih, paket membership, dan kontak dalam satu tempat.
- Menyiapkan fondasi database untuk jadwal kelas, anggota, membership, dan reservasi.
- Menampilkan proses pengembangan yang rapi per tahap.

## 3. Users / Role

- **Pengunjung:** mencari informasi gym, kelas, pelatih, dan harga.
- **Member:** melihat jadwal dan mengajukan reservasi kelas.
- **Admin (tahap lanjutan):** mengelola kelas, jadwal, pelatih, paket, anggota, dan reservasi.

## 4. Ruang lingkup

### MVP

1. Landing page dengan navigasi, hero, pengenalan fasilitas, dan ajakan bergabung.
2. Jadwal kelas mingguan dengan filter hari dan informasi jam, kelas, pelatih, area, serta slot.
3. Katalog membership bulanan/tahunan dengan tiga tingkat paket.
4. Bagian pelatih, studio/fasilitas, dan kontak.
5. Tampilan responsif untuk desktop dan ponsel.
6. Skema database relasional dan data contoh untuk konten utama.

### Pengembangan setelah MVP

- Registrasi dan login anggota.
- Reservasi kelas dengan validasi kapasitas dan pembatalan.
- Dashboard admin untuk mengelola konten dan reservasi.
- Pembayaran online dapat dipertimbangkan setelah alur MVP stabil.

## 5. Arahan desain

- Visual: tema gelap, tipografi tegas, aksen terang, border tipis, dan tombol berbentuk kapsul.
- Nama brand **WBGYM**.
- Layout harus tetap terbaca dan nyaman pada layar kecil; navigasi desktop disesuaikan untuk ponsel.

## 6. Fitur dan kriteria penerimaan MVP

| Area | Kriteria penerimaan |
| --- | --- |
| Navigasi | Tautan menuju bagian utama berfungsi dan mudah ditemukan. |
| Hero | Menjelaskan identitas gym dan memiliki CTA menuju membership/kontak. |
| Jadwal | Pengunjung dapat memilih hari dan melihat kelas yang sesuai. |
| Membership | Paket menampilkan nama, harga, periode, manfaat, dan CTA. |
| Pelatih/fasilitas | Konten ringkas dan konsisten dengan visual situs. |
| Kontak | Informasi kontak dan CTA mudah dijangkau. |
| Responsif | Konten tidak terpotong pada desktop maupun ponsel. |
| Database | Entitas inti primary key, relasi, batasan, dan indeks yang sesuai. |

## 7. Rancangan data awal

Database relasional direncanakan dengan tabel:

- `members`: profil anggota dan kredensial akun (password disimpan dalam bentuk hash saat autentikasi diimplementasikan).
- `coaches`: data pelatih.
- `studio_areas`: area/fasilitas studio yang ditampilkan di website.
- `class_types`: jenis kelas dan deskripsi.
- `class_schedules`: pola kelas mingguan berulang, coach, jam, area, dan kapasitas.
- `class_sessions`: kelas terjadwal, pelatih, waktu, lokasi, dan kapasitas.
- `reservations`: hubungan anggota dengan sesi kelas beserta status reservasi.
- `membership_plans`: paket, harga, periode, dan status aktif.
- `member_memberships`: paket yang dimiliki anggota beserta periode berlaku dan status.

## 8. Asumsi teknis

- Implementasi akan memakai Next.js App Router dengan JavaScript untuk antarmuka dan PostgreSQL untuk database.
- API/backend ditambahkan saat fitur data dinamis dan autentikasi dikerjakan; kredensial database tidak boleh ditaruh di frontend.
- Selama tahap UI awal, konten contoh dapat disimpan sebagai data lokal yang terpisah dari komponen.
- Bahasa utama UI adalah Indonesia; nama kelas/brand menggunakan istilah Inggris.

## 9. Tahapan kerja dan commit

1. **PRD** — tujuan, scope, alur, dan rancangan data awal.
2. **Prototype** — sitemap, wireframe, dan alur utama.
3. **Template** — setup project, design tokens, layout responsif, dan komponen dasar.
4. **Implementasi MVP** — halaman utama, jadwal, paket, pelatih, dan kontak.
5. **Database & backend** — migrasi skema, API, validasi, dan seed data.
6. **Fitur anggota/admin** — autentikasi, reservasi, dan pengelolaan data.
7. **Penyelesaian portofolio** — pemeriksaan kualitas, dokumentasi setup, dan deployment.


## 10. Di luar cakupan MVP

- Pemrosesan pembayaran nyata.
- Aplikasi mobile native.
- Integrasi perangkat akses gym.
- Klaim medis atau program latihan yang dipersonalisasi.
