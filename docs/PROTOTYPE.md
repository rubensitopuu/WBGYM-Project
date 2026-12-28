# Prototype — WBGYM

menetapkan susunan halaman, prioritas konten, dan alur dasar sebelum masuk ke implementasi template.

## 1. Arah prototype

- **Brand:** WBGYM
- **Bahasa:** Indonesia
- **Gaya:** gelap, kontras tinggi, tegas, dan lapang seperti referensi.
- **Hero:** judul besar dan CTA di atas latar abstrak gelap.
- **Prioritas MVP:** pengunjung bisa memahami gym, menemukan kelas, membandingkan membership, lalu menghubungi gym.

## 2. Sitemap MVP

MVP memakai satu halaman utama dengan navigasi anchor agar informasi cepat dijelajahi. Login dan dashboard anggota masuk tahap lanjutan.

```text
Beranda (/)
├── Kelas (#kelas)
├── Membership (#membership)
├── Pelatih (#pelatih)
├── Studio (#studio)
├── Kontak (#kontak)
└── CTA Gabung → #membership
```

Struktur halaman:

1. Header dan navigasi
2. Hero WBGYM
3. Ringkasan nilai/fasilitas
4. Jadwal kelas
5. Paket membership
6. Profil pelatih
7. Studio dan fasilitas
8. Kontak dan footer

## 3. Wireframe desktop

```text
┌──────────────────────────────────────────────────────────────────┐
│ WBGYM       KELAS  MEMBERSHIP  PELATIH  STUDIO  KONTAK    MASUK  │
├──────────────────────────────────────────────────────────────────┤
│                                                                  │
│  TRAIN WITH PURPOSE                    [latar abstrak gelap]     │
│  BANGUN KEKUATANMU                                               │
│  Deskripsi singkat WBGYM                                         │
│  [LIHAT MEMBERSHIP]  [JELAJAHI KELAS]                            │
│                                                                  │
├──────────────────────────────────────────────────────────────────┤
│ LATIHAN TERARAH  •  PELATIH BERPENGALAMAN  •  FASILITAS LENGKAP  │
├──────────────────────────────────────────────────────────────────┤
│ KELAS MINGGU INI        [Sen] [Sel] [Rab] [Kam] [Jum] [Sab] ...  │
│ Jam | Kelas + kategori | Pelatih | Area / slot       [DETAIL]    │
│ Jam | Kelas + kategori | Pelatih | Area / slot       [DETAIL]    │
├──────────────────────────────────────────────────────────────────┤
│ MEMBERSHIP                         [Bulanan] [Tahunan]           │
│ ┌────────────┐  ┌────────────┐  ┌────────────┐                   │
│ │ BASIC      │  │ PRO        │  │ VIP        │                   │
│ │ harga      │  │ harga      │  │ harga      │                   │
│ │ manfaat    │  │ manfaat    │  │ manfaat    │                   │
│ │ [PILIH]    │  │ [PILIH]    │  │ [PILIH]    │                   │
│ └────────────┘  └────────────┘  └────────────┘                   │
├──────────────────────────────────────────────────────────────────┤
│ PELATIH                     kartu profil pelatih                 │
├──────────────────────────────────────────────────────────────────┤
│ STUDIO & FASILITAS          blok fasilitas / galeri              │
├──────────────────────────────────────────────────────────────────┤
│ KONTAK                      alamat, jam buka, kanal kontak       │
└──────────────────────────────────────────────────────────────────┘
```

## 4. Wireframe mobile

```text
┌─────────────────────────────┐
│ WBGYM                 [☰]  │
├─────────────────────────────┤
│ TRAIN WITH PURPOSE          │
│ BANGUN                      │
│ KEKUATANMU                  │
│ Deskripsi singkat           │
│ [LIHAT MEMBERSHIP]          │
│ [JELAJAHI KELAS]            │
├─────────────────────────────┤
│ Keunggulan (geser/stack)    │
├─────────────────────────────┤
│ KELAS MINGGU INI            │
│ [Sen][Sel][Rab] →           │
│ ┌─────────────────────────┐ │
│ │ Jam + nama kelas        │ │
│ │ pelatih • area • slot   │ │
│ │ [DETAIL]                │ │
│ └─────────────────────────┘ │
├─────────────────────────────┤
│ MEMBERSHIP                  │
│ [Bulanan] [Tahunan]         │
│ ┌─────────────────────────┐ │
│ │ Paket aktif             │ │
│ │ harga, manfaat          │ │
│ │ [PILIH PAKET]           │ │
│ └─────────────────────────┘ │
│ (kartu paket ditumpuk)      │
├─────────────────────────────┤
│ PELATIH / STUDIO / KONTAK   │
└─────────────────────────────┘
```

## 5. Komponen dan perilaku

| Komponen | Perilaku prototype |
| --- | --- |
| Header | Anchor menuju section; menu mobile membuka daftar tautan. |
| CTA hero | Tombol membership menggulir ke katalog; tombol kelas menggulir ke jadwal. |
| Filter hari | Memilih satu hari dan memperbarui daftar sesi yang terlihat. |
| Toggle periode | Mengubah label harga membership bulanan/tahunan. |
| Kartu membership | Menjelaskan manfaat dan mengarahkan ke kontak untuk bergabung pada MVP. |
| Kartu pelatih | Menampilkan nama, spesialisasi, dan deskripsi singkat. |
| Kontak | Menampilkan kanal kontak dan informasi lokasi/jam operasional yang dapat diganti dengan data nyata. |

## 6. Alur pengguna

### Pengunjung mencari kelas

`Beranda → Kelas → pilih hari → lihat sesi, pelatih, area, dan slot → hubungi WBGYM`

### Pengunjung membandingkan membership

`Beranda → Membership → pilih periode harga → bandingkan Basic/Pro/VIP → pilih paket → kontak WBGYM`

### Pengunjung mengenal gym

`Beranda → Studio atau Pelatih → lihat fasilitas/profil → Kontak`

Reservasi langsung dan login belum termasuk alur MVP. Saat backend anggota dibuat, CTA kelas dapat dilanjutkan menjadi `Login/Daftar → pilih sesi → konfirmasi reservasi`.

## 7. Status dan pesan penting

- Jadwal kosong: “Belum ada kelas untuk hari ini.”
- Slot penuh: tampilkan “Penuh” dan nonaktifkan aksi reservasi pada fase backend.
- Menggunakan pola geometris/tekstur dan tipografi sebagai fokus visual.
- Tautan navigasi harus menuju section yang tepat dan tetap nyaman digunakan dengan keyboard.

## 8. Batas prototype

Prototype ini menjelaskan struktur dan interaksi utama, bukan keputusan pixel-perfect atau isi final. Harga, alamat, kontak, jadwal, nama pelatih, dan kapasitas pada UI nantinya memakai data contoh sampai pemilik memberikan data operasional sebenarnya.