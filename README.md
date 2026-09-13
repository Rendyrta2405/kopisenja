# Kopi Senja

Website landing page untuk **Kopi Senja**, specialty coffee shop dengan nuansa editorial yang hangat. Website ini menampilkan menu kopi dan makanan, cerita brand, testimonial pelanggan, Instagram feed, informasi lokasi, serta formulir reservasi melalui WhatsApp.

## Fitur

- Hero section responsif dengan fallback gambar untuk mobile dan video tertunda untuk desktop.
- Katalog menu dengan filter kategori:
  - Espresso Based
  - Manual Brew
  - Kitchen
- Dark mode.
- Animasi scroll, hover, testimonial slider, dan efek visual editorial.
- Custom cursor yang hanya aktif pada perangkat desktop dengan pointer presisi.
- Instagram feed dengan link ke profil sosial.
- Informasi kontak dan Google Maps embed lazy-loaded.
- Formulir reservasi yang membuat pesan WhatsApp secara otomatis.
- Metadata SEO, Open Graph image, sitemap, robots, dan structured data.
- Analytics PostHog yang dimuat secara dinamis setelah halaman siap.
- Optimasi gambar menggunakan `next/image` dan format AVIF/WebP.

## Teknologi

- [Next.js 16](https://nextjs.org/)
- [React 19](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS 4](https://tailwindcss.com/)
- [Framer Motion](https://motion.dev/)
- [next-themes](https://github.com/pacocoursey/next-themes)
- [PostHog](https://posthog.com/)

## Persyaratan

- Node.js 20 atau lebih baru
- npm 10 atau lebih baru

## Menjalankan Secara Lokal

1. Clone repository:

   ```bash
   git clone https://github.com/Rendyrta2405/kopi-senja.git
   cd kopi-senja
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Buat file `.env.local` jika ingin mengaktifkan PostHog:

   ```env
   NEXT_PUBLIC_POSTHOG_KEY=your_posthog_project_key
   NEXT_PUBLIC_POSTHOG_HOST=https://us.i.posthog.com
   ```

   Analytics bersifat opsional. Tanpa `NEXT_PUBLIC_POSTHOG_KEY`, aplikasi tetap berjalan tanpa inisialisasi PostHog.

4. Jalankan development server:

   ```bash
   npm run dev
   ```

5. Buka [http://localhost:3000](http://localhost:3000).

## Script NPM

| Perintah | Keterangan |
| --- | --- |
| `npm run dev` | Menjalankan development server dengan Webpack |
| `npm run build` | Membuat production build |
| `npm run start` | Menjalankan production server |
| `npm run lint` | Menjalankan ESLint |

## Struktur Proyek

```text
src/
├── app/
│   ├── globals.css       # Tema, utilitas, dan animasi global
│   ├── layout.tsx        # Root layout, font, metadata, provider
│   └── page.tsx          # Halaman utama
├── components/           # Komponen UI dan section halaman
└── data/                 # Data menu, kontak, dan testimonial
public/
├── menus/                # Gambar menu
├── ig-feed/              # Gambar Instagram feed
├── testimonials/         # Avatar testimonial
└── *.webp, *.mp4, *.webm # Media hero dan aset brand
```

## Optimasi Performa

Beberapa keputusan performa utama yang diterapkan:

- Hero memprioritaskan gambar ringan; video desktop baru dimuat setelah initial render.
- Video menggunakan `preload="metadata"` dan tidak digunakan pada mobile atau perangkat dengan reduced motion.
- Analytics PostHog dimuat secara dinamis setelah halaman siap.
- Custom cursor tidak dirender pada perangkat touch.
- Efek grain dan marquee dimatikan pada mobile serta `prefers-reduced-motion`.
- Section di bawah hero menggunakan `content-visibility: auto`.
- Gambar non-kritis menggunakan lazy loading melalui `next/image`.
- Ikon ringan digunakan sebagai pengganti pemuatan seluruh paket Font Awesome secara global.

## Deployment

Aplikasi dapat di-deploy ke platform yang mendukung Next.js, termasuk Vercel:

```bash
npm run build
npm run start
```

Pastikan environment variable PostHog dikonfigurasi di dashboard deployment jika analytics diperlukan.

## Konfigurasi Konten

Konten utama dapat diperbarui melalui file berikut:

- `src/data/menu-data.tsx` — daftar menu, harga, kategori, dan gambar.
- `src/data/contact-data.tsx` — WhatsApp, email, alamat, jam buka, dan sosial media.
- `src/data/testimonial-data.tsx` — testimonial pelanggan.
- `src/app/layout.tsx` — metadata SEO dan konfigurasi font.

## Lisensi

MIT — free to use for learning and commercial projects.

Built with ☕ by **[Rafael.dev](https://github.com/Rendyrta2405)**