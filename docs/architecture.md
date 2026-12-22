# System Architecture Document
**Stack Utama:** Astro 5 + React (Islands) + Tailwind CSS v4 + TypeScript  
**Hosting Target:** Vercel (Static Site Generation / Hybrid)  
**Data Source:** Local TypeScript/JSON (Fase 1) — Siap migrasi ke Supabase PostgreSQL (Fase 2)

---

## 1. Alasan Pemilihan Arsitektur
Optik lokal membutuhkan **kecepatan muat instan di mobile** dan **SEO lokal maksimal** (agar muncul di pencarian Google area sekitar toko). Astro menghasilkan HTML statis hampir tanpa JavaScript bawaan, lalu menghidrasi komponen React **hanya pada bagian yang interaktif** (*Islands Architecture*).

### Pembagian Tanggung Jawab Komponen
| Bagian UI | Teknologi | Strategi Hidrasi |
| :--- | :--- | :--- |
| Navbar (static links), Hero, Brand Strip, Layanan, Testimoni, Lokasi, Footer | **Astro (`.astro`)** | Zero JS (Static HTML) |
| Curated Catalog Grid (Pill Filter + Color Swatch Switcher) | **React (`.tsx`)** | `client:visible` |
| PDP Interactive Workspace (Gallery Swatch + Live Lens Estimator + Dynamic WA Button) | **React (`.tsx`)** | `client:load` |
| Booking Cek Mata Modal + Mobile Drawer Menu | **React (`.tsx`)** | `client:idle` |
| Diagram Dimensi JINS & Fit Bar | **Astro (`.astro`)** | Zero JS (Static SVG) |

---

## 2. Struktur Direktori Proyek

```text
/
├── public/
│   ├── images/
│   │   ├── hero/              # Hero & foto suasana toko (.webp)
│   │   ├── frames/            # Foto produk per slug: {slug}-{color}-front.webp & -angle.webp
│   │   └── brands/            # Logo SVG monokrom brand frame & lensa
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.astro
│   │   │   ├── Footer.astro
│   │   │   └── BookingModal.tsx        # React Island (Modal reservasi WA)
│   │   ├── home/
│   │   │   ├── Hero.astro
│   │   │   ├── BrandStrip.astro
│   │   │   ├── CuratedCatalog.tsx      # React Island (Filter bentuk + Swatch)
│   │   │   ├── LensPackagesSection.astro
│   │   │   ├── StoreExperience.astro
│   │   │   ├── FaceShapeGuide.astro
│   │   │   ├── Testimonials.astro
│   │   │   └── StoreLocation.astro
│   │   └── product/
│   │       ├── ProductWorkspace.tsx    # React Island (Gallery + Lens Calculator + WA CTA)
│   │       ├── FrameDimensionSvg.astro # Diagram ukuran mm ala JINS
│   │       └── FitIndicator.astro      # Label Narrow / Medium / Wide
│   ├── data/
│   │   ├── store.ts           # Konfigurasi identitas toko, nomor WA, alamat, jam buka
│   │   ├── frames.ts          # Katalog 6-9 frame terkurasi (typed)
│   │   ├── lenses.ts          # Data paket lensa & harga tambahan
│   │   └── content.ts         # Testimoni, FAQ, panduan bentuk wajah, daftar brand
│   ├── layouts/
│   │   └── BaseLayout.astro   # Meta tags, Fonts, JSON-LD LocalBusiness, Booking Trigger
│   ├── lib/
│   │   ├── format.ts          # Format Rupiah (Intl.NumberFormat id-ID)
│   │   └── whatsapp.ts        # Builder URL WhatsApp (Order, Coba di Toko, Booking)
│   ├── pages/
│   │   ├── index.astro        # Homepage (8 seksi)
│   │   ├── lensa-dan-layanan.astro
│   │   └── koleksi/
│   │       └── [slug].astro   # Static paths digenerate dari frames.ts
│   └── styles/
│       └── global.css         # Tailwind v4 + Design Tokens CSS Variables
├── astro.config.mjs
├── package.json
└── tsconfig.json