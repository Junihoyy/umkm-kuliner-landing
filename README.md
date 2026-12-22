# Lentera Rasa

Website restoran Lentera Rasa, dibuat dengan Next.js. Proyek ini menampilkan
informasi restoran, menu mie ayam, layanan, cerita, testimoni, dan pilihan
aplikasi pesan-antar.

## Fitur

- Halaman utama dengan informasi restoran, menu pilihan, layanan, dan testimoni.
- Halaman menu untuk melihat pilihan mie ayam.
- Halaman tentang restoran, nilai, cerita, dan layanan pesan-antar.
- Tampilan responsif untuk perangkat desktop dan mobile.
- Konten menu dan informasi restoran dikelola di `src/lib/data.ts`.

## Teknologi

- [Next.js](https://nextjs.org/) 16 dengan App Router
- [React](https://react.dev/) 19
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/) 4
- [ESLint](https://eslint.org/)

## Persyaratan

- [Node.js](https://nodejs.org/) 20.9 atau lebih baru
- npm

## Menjalankan secara lokal

1. Clone repository:

   ```bash
   git clone https://github.com/USERNAME/REPOSITORY.git
   cd REPOSITORY
   ```

   Ganti URL dan nama folder dengan alamat repository yang sebenarnya.

2. Pasang dependency:

   ```bash
   npm install
   ```

3. Jalankan server pengembangan:

   ```bash
   npm run dev
   ```

4. Buka [http://localhost:3000](http://localhost:3000).

Saat ini aplikasi tidak memerlukan file `.env` untuk dijalankan secara lokal.

## Perintah yang tersedia

| Perintah | Kegunaan |
| --- | --- |
| `npm run dev` | Menjalankan server pengembangan |
| `npm run lint` | Menjalankan ESLint |
| `npm run build` | Membuat build produksi |
| `npm run start` | Menjalankan build produksi |

Untuk menjalankan `npm run start`, buat build terlebih dahulu dengan
`npm run build`.

## Struktur proyek

```text
src/
├── app/                 # Halaman dan layout Next.js
├── components/
│   ├── home/            # Komponen halaman utama
│   ├── layout/          # Navigasi dan komponen layout
│   ├── tentang-kami/    # Komponen halaman tentang kami
│   └── ui/              # Komponen UI bersama
└── lib/
    └── data.ts          # Data menu, layanan, testimoni, dan restoran
public/
└── images/              # Gambar dan ikon
```

Rute utama:

- `/` — halaman utama
- `/menu-kami` — daftar menu
- `/tentang-kami` — informasi tentang restoran

## Berkontribusi

Kontribusi, laporan bug, dan saran pengembangan sangat terbuka.

1. Fork repository ini.
2. Buat branch untuk perubahan Anda:

   ```bash
   git checkout -b feat/nama-perubahan
   ```

3. Pasang dependency dan jalankan aplikasi secara lokal.
4. Pastikan pemeriksaan berikut berhasil:

   ```bash
   npm run lint
   npm run build
   ```

5. Commit perubahan Anda dan buka Pull Request dengan ringkasan serta alasan
   perubahan. Untuk laporan bug, sertakan langkah reproduksi dan tangkapan layar
   bila relevan.

## Lisensi dan aset

Lisensi proyek belum ditentukan dan belum tersedia file `LICENSE`. Sebelum
repository dipublikasikan sebagai open source, tambahkan lisensi yang sesuai
dengan izin pemilik proyek. Pastikan juga hak penggunaan gambar, logo, font,
dan aset lain telah diperiksa; lisensi kode saja belum tentu mencakup aset
pihak ketiga.
