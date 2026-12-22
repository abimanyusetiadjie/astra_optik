# Asset Replacement Checklist (`public/images/`)

Panduan serah-terima aset visual untuk mengganti gambar *placeholder* studio dengan foto asli gerai dan koleksi produk klien.  
**Prinsip Utama:** Cukup simpan file `.webp` baru dengan **nama file yang persis sama** ke direktori target (*drag-and-drop replace*) — **tanpa perlu mengubah satu baris kode pun**.

---

## 1. Standar Teknis & Batas Ukuran

| Kategori | Direktori | Format | Rasio & Dimensi Ideal | Batas Ukuran | Catatan Pengambilan Foto |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Hero & Suasana Gerai** | `public/images/hero/` | `.webp` | `4:5` (`800 × 1000 px` atau `1000 × 1250 px`) | **Maks. 150 KB** | Pencahayaan hangat alami, editorial tenang, tanpa teks/watermark, cocok untuk `object-cover`. |
| **Foto Frame Katalog & PDP** | `public/images/frames/` | `.webp` | `4:3` (`800 × 600 px` atau `1200 × 900 px`) | **Maks. 80 KB** | Latar transparan (PNG→WebP) atau latar polos terang `#F2EFE9`, objek kacamata di tengah dengan margin seragam agar cocok dengan `object-contain`. |
| **Logo Brand Resmi** | `public/images/brands/` | `.svg` | Horizontal (`viewBox 180 × 48`) | **Maks. 10 KB** | Monokrom `#1E1C1A` (tanpa warna mencolok), latar transparan. |

> **Tips Kompresi Cepat:** Gunakan [Squoosh.app](https://squoosh.app/) atau Sharp dengan encoder **WebP (Quality 80–85)** agar ketajaman detail engsel dan warna frame tetap terjaga di bawah batas KB.

---

## 2. Foto Editorial Gerai & 4 Kategori (`public/images/hero/` & `public/images/categories/`)

- [ ] `public/images/hero/hero-editorial.webp` — Foto utama Full-Bleed Hero Homepage (`16:9` / `1600 × 920 px`, maks. `150 KB`, `loading="eager" fetchpriority="high"`).
- [ ] `public/images/hero/store-experience.webp` — Foto suasana etalase gerai / ruang pemeriksaan mata (`5:4` / `1000 × 800 px`, maks. `150 KB`).
- [ ] `public/images/categories/cat-optical.webp` — Kartu Kategori 1: Kacamata Optik (`4:5` / `720 × 900 px`, maks. `95 KB`).
- [ ] `public/images/categories/cat-sunglasses.webp` — Kartu Kategori 2: Sunglasses (`4:5` / `720 × 900 px`, maks. `95 KB`).
- [ ] `public/images/categories/cat-lens.webp` — Kartu Kategori 3: Paket Lensa (`4:5` / `720 × 900 px`, maks. `95 KB`).
- [ ] `public/images/categories/cat-ganti-lensa.webp` — Kartu Kategori 4: Ganti Lensa Frame Lama (`4:5` / `720 × 900 px`, maks. `95 KB`).

---

## 3. Foto Produk Frame (`public/images/frames/`)

Setiap varian warna memiliki **3 sudut foto** (`-front.webp` untuk tampilan utama, `-angle.webp` untuk hover 3/4 & thumbnail ke-2, dan `-detail.webp` untuk detail engsel/marking di PDP). Semua berukuran rasio **`4:3`** dan maksimal **`80 KB`** per file.

### 1. Moscot — Lemtosh Optical (`moscot-lemtosh-optical`)
- **Tortoiseshell (`tortoise`)**
  - [ ] `public/images/frames/moscot-lemtosh-optical-tortoise-front.webp`
  - [ ] `public/images/frames/moscot-lemtosh-optical-tortoise-angle.webp`
  - [ ] `public/images/frames/moscot-lemtosh-optical-tortoise-detail.webp`
- **Gloss Black (`black`)**
  - [ ] `public/images/frames/moscot-lemtosh-optical-black-front.webp`
  - [ ] `public/images/frames/moscot-lemtosh-optical-black-angle.webp`
  - [ ] `public/images/frames/moscot-lemtosh-optical-black-detail.webp`
- **Sage Crystal (`sage`)**
  - [ ] `public/images/frames/moscot-lemtosh-optical-sage-front.webp`
  - [ ] `public/images/frames/moscot-lemtosh-optical-sage-angle.webp`
  - [ ] `public/images/frames/moscot-lemtosh-optical-sage-detail.webp`

### 2. Ray-Ban — Clubmaster Optics RX5154 (`rayban-rx5154-clubmaster`)
- **Ebony & Gold (`black-gold`)**
  - [ ] `public/images/frames/rayban-rx5154-clubmaster-black-gold-front.webp`
  - [ ] `public/images/frames/rayban-rx5154-clubmaster-black-gold-angle.webp`
  - [ ] `public/images/frames/rayban-rx5154-clubmaster-black-gold-detail.webp`
- **Mock Tortoise & Gold (`havana-gold`)**
  - [ ] `public/images/frames/rayban-rx5154-clubmaster-havana-gold-front.webp`
  - [ ] `public/images/frames/rayban-rx5154-clubmaster-havana-gold-angle.webp`
  - [ ] `public/images/frames/rayban-rx5154-clubmaster-havana-gold-detail.webp`
- **Matte Black & Silver (`black-silver`)**
  - [ ] `public/images/frames/rayban-rx5154-clubmaster-black-silver-front.webp`
  - [ ] `public/images/frames/rayban-rx5154-clubmaster-black-silver-angle.webp`
  - [ ] `public/images/frames/rayban-rx5154-clubmaster-black-silver-detail.webp`

### 3. New Balance — NB09284 Ultra-Light (`new-balance-nb09284-ultralight`)
- **Matte Charcoal (`matte-charcoal`)**
  - [ ] `public/images/frames/new-balance-nb09284-ultralight-matte-charcoal-front.webp`
  - [ ] `public/images/frames/new-balance-nb09284-ultralight-matte-charcoal-angle.webp`
  - [ ] `public/images/frames/new-balance-nb09284-ultralight-matte-charcoal-detail.webp`
- **Deep Navy (`deep-navy`)**
  - [ ] `public/images/frames/new-balance-nb09284-ultralight-deep-navy-front.webp`
  - [ ] `public/images/frames/new-balance-nb09284-ultralight-deep-navy-angle.webp`
  - [ ] `public/images/frames/new-balance-nb09284-ultralight-deep-navy-detail.webp`
- **Smoke Translucent (`smoke-grey`)**
  - [ ] `public/images/frames/new-balance-nb09284-ultralight-smoke-grey-front.webp`
  - [ ] `public/images/frames/new-balance-nb09284-ultralight-smoke-grey-angle.webp`
  - [ ] `public/images/frames/new-balance-nb09284-ultralight-smoke-grey-detail.webp`

### 4. BOSS — Boss 1458 Beta-Titanium (`boss-1458-titanium`)
- **Champagne Gold (`champagne-gold`)**
  - [ ] `public/images/frames/boss-1458-titanium-champagne-gold-front.webp`
  - [ ] `public/images/frames/boss-1458-titanium-champagne-gold-angle.webp`
  - [ ] `public/images/frames/boss-1458-titanium-champagne-gold-detail.webp`
- **Satin Gunmetal (`satin-gunmetal`)**
  - [ ] `public/images/frames/boss-1458-titanium-satin-gunmetal-front.webp`
  - [ ] `public/images/frames/boss-1458-titanium-satin-gunmetal-angle.webp`
  - [ ] `public/images/frames/boss-1458-titanium-satin-gunmetal-detail.webp`

### 5. Levi's — LV 5016 Heritage Round (`levis-lv5016-heritage-round`)
- **Antique Bronze (`antique-bronze`)**
  - [ ] `public/images/frames/levis-lv5016-heritage-round-antique-bronze-front.webp`
  - [ ] `public/images/frames/levis-lv5016-heritage-round-antique-bronze-angle.webp`
  - [ ] `public/images/frames/levis-lv5016-heritage-round-antique-bronze-detail.webp`
- **Matte Black (`matte-black`)**
  - [ ] `public/images/frames/levis-lv5016-heritage-round-matte-black-front.webp`
  - [ ] `public/images/frames/levis-lv5016-heritage-round-matte-black-angle.webp`
  - [ ] `public/images/frames/levis-lv5016-heritage-round-matte-black-detail.webp`
- **Soft Rose Gold (`soft-rose-gold`)**
  - [ ] `public/images/frames/levis-lv5016-heritage-round-soft-rose-gold-front.webp`
  - [ ] `public/images/frames/levis-lv5016-heritage-round-soft-rose-gold-angle.webp`
  - [ ] `public/images/frames/levis-lv5016-heritage-round-soft-rose-gold-detail.webp`

### 6. Oakley — Holbrook Polarized OO9102 (`oakley-oo9102-holbrook-sun`)
- **Matte Black / Prizm Grey (`matte-black-prizm`)**
  - [ ] `public/images/frames/oakley-oo9102-holbrook-sun-matte-black-prizm-front.webp`
  - [ ] `public/images/frames/oakley-oo9102-holbrook-sun-matte-black-prizm-angle.webp`
  - [ ] `public/images/frames/oakley-oo9102-holbrook-sun-matte-black-prizm-detail.webp`
- **Matte Tortoise / Warm Bronze (`matte-tortoise-bronze`)**
  - [ ] `public/images/frames/oakley-oo9102-holbrook-sun-matte-tortoise-bronze-front.webp`
  - [ ] `public/images/frames/oakley-oo9102-holbrook-sun-matte-tortoise-bronze-angle.webp`
  - [ ] `public/images/frames/oakley-oo9102-holbrook-sun-matte-tortoise-bronze-detail.webp`

---

## 4. Logo Monokrom Brand Partner (`public/images/brands/`)

Sudah tersedia dalam format `.svg` vektor ringan (dapat diganti dengan SVG resmi dari prinsipal jika tersedia):

- [x] `public/images/brands/essilor.svg` *(Homepage Brand Strip & Halaman Lensa)*
- [x] `public/images/brands/hoya.svg` *(Homepage Brand Strip & Halaman Lensa)*
- [x] `public/images/brands/zeiss.svg` *(Homepage Brand Strip & Halaman Lensa)*
- [x] `public/images/brands/domas.svg` *(Halaman Lensa)*
- [x] `public/images/brands/ray-ban.svg` *(Homepage Brand Strip)*
- [x] `public/images/brands/oakley.svg` *(Homepage Brand Strip)*
- [x] `public/images/brands/levis.svg` *(Homepage Brand Strip)*

---

## 5. Checklist Pembaruan Identitas Klien (1 File Saja)

Saat mengganti dari mode demo ke identitas gerai klien yang sebenarnya, cukup edit **[`src/data/store.ts`](../src/data/store.ts)**:
- `brandName`, `tagline`, `whatsappNumber`, `displayPhone`, `address`, `cityArea`, `googleMapsUrl`, `googleMapsEmbedUrl`, `coordinates`, `openingHours`, dan `instagramHandle`.
- Update domain produksi di `astro.config.mjs` (`site`) dan `public/robots.txt` (`Sitemap`).
