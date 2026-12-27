# Lentera Rasa

Website restoran mie ayam: beranda, tentang kami, menu, layanan catering, dan kontak.
Proyek portofolio UI/UX dan frontend. Desain dan kode dikerjakan sendiri.

*A responsive restaurant website built with Next.js, Tailwind CSS and TypeScript. Portfolio project, all content is placeholder.*

![Tampilan beranda](docs/screenshots/home.png)

> Semua data (menu, harga, testimoni, alamat, nomor telepon, angka catering) adalah **contoh**. Restoran ini fiktif. Beberapa foto dibuat dengan AI.

## Halaman

| Halaman | Rute | Isi singkat |
|---|---|---|
| Beranda | `/` | Hero, menu favorit & reguler, layanan, testimoni berjalan |
| Tentang Kami | `/tentang-kami` | Cerita, video, nilai, statistik, linimasa, proses memasak |
| Menu | `/menu-kami` | 16 menu dalam 3 kategori dengan navigasi menempel (scroll-spy) |
| Layanan | `/layanan` | Paket catering per porsi, ketentuan, form permintaan penawaran |
| Kontak | `/kontak` | Info, peta, form pesan, FAQ |

## Fitur yang layak dilihat

- **Pesan lewat WhatsApp:** tombol "Pesan Sekarang" membuka WhatsApp dengan nama menu dan harga sudah terisi. Tanpa backend.
- **Form catering:** validasi sendiri, perkiraan tanggal paling cepat otomatis menyesuaikan jumlah porsi (H-1 sampai H-7), lalu mengirim ringkasan ke WhatsApp.
- **Navigasi menu menempel:** tab kategori mengikuti posisi scroll memakai `IntersectionObserver`.
- **Testimoni dua baris:** bergerak berlawanan arah, berhenti saat di-hover, dan mengikuti `prefers-reduced-motion`.
- **Satu sumber data:** brand, kontak, dan angka catering dipusatkan di `config/site.ts`, `lib/data.ts`, dan `lib/catering.ts`.
- **Aksesibilitas:** landmark dan heading berurutan, `aria-current`, FAQ memakai `<details>`, pesan error form dibacakan (`role="alert"`), fokus terlihat.

## Teknologi

Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion, `next/font`, `next/image`.

## Menjalankan di lokal

Butuh Node.js 20 atau lebih baru.

```bash
git clone https://github.com/USERNAME/lentera-rasa.git
cd lentera-rasa
npm install
npm run dev
```

Buka <http://localhost:3000>. Perintah lain: `npm run build`, `npm run lint`.

## Struktur folder

```
src/
├─ app/                 rute halaman (page.tsx per halaman) dan layout.tsx
├─ components/
│  ├─ layout/           Navbar, Footer
│  ├─ ui/               Button, MenuCard
│  └─ home | tentang-kami | menu-kami | layanan | kontak/   komponen per halaman
├─ config/site.ts       data brand: nama, kontak, jam buka, sosial media
└─ lib/                 data.ts (menu, testimoni), catering.ts, whatsapp.ts
public/images/          aset gambar
docs/                   studi kasus dan screenshot
```

## Menyesuaikan data

1. Ubah nama, nomor WhatsApp, alamat, dan akun sosial di `src/config/site.ts`.
2. Ubah menu dan harga di `src/lib/data.ts`.
3. Ubah paket dan angka catering di `src/lib/catering.ts` dan `src/components/layanan/`.

## Catatan

- Belum ada backend. Form mengirim ke WhatsApp, bukan menyimpan data.
- Video di halaman Tentang Kami masih placeholder (`VIDEO_ID` di `StoryVideo.tsx`).
- Hasil audit Lighthouse akan ditambahkan setelah deploy.

## Rencana

- Keranjang sederhana yang membuat satu pesan WhatsApp untuk banyak menu
- Metadata SEO (Open Graph, JSON-LD Restaurant, sitemap)
- Versi bahasa Inggris

## Lisensi

Kode: MIT. Foto dan ilustrasi hanya untuk keperluan portofolio ini.
