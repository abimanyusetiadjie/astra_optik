# Design System & UI Specification
**Konsep Visual:** Accessible Luxury (Hangat, Editorial, Terpercaya, Ramah UMKM)  
**Mode:** Light Mode Only (Dilarang menggunakan Dark Neon atau Glassmorphism berlebihan)

---

## 1. Filosofi Visual
Website harus memberikan kesan pertama **"butik optik rapi yang dikelola profesional"** sekaligus **"hangat dan tidak mengintimidasi secara harga"**. Kesan mewah dibangun lewat **disiplin ruang kosong (*whitespace*), tipografi serif-sans yang kontras, dan foto frame yang konsisten**, bukan lewat ornamen emas mencolok atau latar hitam pekat.

---

## 2. Design Tokens (Color Palette)

| Token CSS | Hex | Penggunaan |
| :--- | :--- | :--- |
| `--bg-canvas` | `#FAF8F5` | Latar belakang utama halaman (Warm Ivory / Alabaster) |
| `--bg-surface` | `#F2EFE9` | Latar kartu produk, seksi sekunder, dan kotak foto frame |
| `--bg-pure` | `#FFFFFF` | Latar modal, radio card aktif, dan navbar saat scroll |
| `--text-primary` | `#1E1C1A` | Heading utama, nama produk, harga (Deep Espresso) |
| `--text-secondary` | `#6E6A63` | Deskripsi, sub-label, spesifikasi teknis (Warm Taupe) |
| `--accent-primary` | `#1F3A32` | Tombol CTA utama, state aktif filter & radio (Deep Forest Green) |
| `--accent-hover` | `#162B25` | Hover state tombol utama |
| `--accent-warm` | `#8C6D46` | Badge halus, bintang rating, garis aksen kecil (Muted Bronze) |
| `--border-subtle` | `#E5E0D8` | Garis pemisah tipis (1px), border kartu sekunder |
| `--whatsapp-green` | `#1E7E45` | Ikon halus WhatsApp (gunakan secara terukur, jangan mencolok) |

---

## 3. Tipografi
- **Heading Font (`--font-serif`):** `DM Serif Display` atau `Playfair Display` (Google Fonts, fallback `Georgia, serif`). Digunakan khusus untuk `H1`, `H2`, dan judul editorial agar terasa mewah.
- **Body & UI Font (`--font-sans`):** `Plus Jakarta Sans` (fallback `Inter, system-ui, sans-serif`). Digunakan untuk paragraf, label navigasi, harga, tombol, dan angka spesifikasi agar sangat tajam di layar mobile.

### Skala Tipografi
- `H1 (Hero)`: Desktop `48px–56px` / Mobile `34px`, line-height `1.1`, tracking `-0.02em`.
- `H2 (Section Title)`: Desktop `32px–38px` / Mobile `26px`, line-height `1.2`.
- `H3 (Card / Subheading)`: `18px–20px`, font-sans semi-bold (`600`).
- `Body`: `15px–16px`, line-height `1.65`, warna `--text-secondary`.
- `Micro / Eyebrow Label`: `11px–12px`, uppercase, tracking `0.12em`, font-weight `600`, warna `--accent-warm`.
- `Price Display`: `16px–24px`, font-sans `tabular-nums` (agar angka sejajar rapi saat kalkulator lensa berubah).

---

## 4. Layout, Grid & Disiplin Whitespace
- **Container Max-Width:** `1200px` (`max-w-6xl` atau `max-w-7xl` dengan padding horizontal `px-5 md:px-8`).
- **Jarak Antar Seksi:** Minimal `py-16 md:py-24` (64px–96px) agar setiap blok memiliki ruang bernapas lega.
- **Grid Koleksi (<10 Frame):**
  - Desktop: `grid-cols-3`, gap `gap-x-6 gap-y-10`.
  - Tablet: `grid-cols-2`, gap `gap-6`.
  - Mobile: `grid-cols-1` atau `grid-cols-2` (utamakan `grid-cols-1` dengan gambar rasio `4:3` agar detail frame terlihat mewah, atau `2` kolom padat dengan ruang lega).
- **Radius Sudut:** Halus dan konsisten (`rounded-sm` / `rounded-md` 4px–8px untuk kartu & tombol; `rounded-full` khusus untuk pill filter dan color swatch). Hindari sudut terlalu bulat seperti mainan (`rounded-3xl`).

---

## 5. Spesifikasi Komponen Kunci

### A. Product Card (Gaya Bridges Eyewear)
- Tanpa border kotak tebal dan tanpa drop-shadow berat.
- **Area Gambar:** Rasio `4:3` (landscape), latar `#F2EFE9`, objek frame di tengah dengan padding internal lega. Saat hover desktop, transisi opacity halus (`duration-300`) menampilkan foto sudut 3/4.
- **Badge (Opsional, Maksimal 1):** Di pojok kiri atas, latar `#FAF8F5/90`, teks uppercase `10px`, tanpa warna merah/oranye promo.
- **Info Bawah:**
  1. Eyebrow nama brand (`11px uppercase tracking-widest`).
  2. Nama model frame (`16px font-medium`).
  3. Barisan titik *Color Swatch* (`w-4 h-4 rounded-full`, ring luar `ring-1 ring-offset-2 ring-[#1E1C1A]` saat aktif).
  4. Harga (`Rp450.000` + label tipis *"Frame saja"* atau *"Mulai dari"*).

### B. Pill Filter Bentuk Frame (Gaya OWNDAYS)
- Barisan tombol pill horizontal (scrollable rapi di mobile).
- Berisi **ikon SVG siluet kacamata tipis** (`strokeWidth="1.5"`) di samping label teks (`Semua`, `Bulat`, `Kotak`, `Aviator`, `Sunglasses`).
- Active state: latar `#1F3A32`, teks `#FAF8F5`. Inactive state: latar transparan, border `#E5E0D8`, teks `#1E1C1A`.

### C. Diagram Dimensi Frame (Gaya JINS — Halaman PDP)
- Komponen SVG garis tipis (`stroke="#6E6A63"`) bergambar sketsa tampak depan + samping gagang kacamata.
- Menampilkan 3 penanda ukuran jelas:
  - `Lebar Lensa: 52 mm`
  - `Jarak Hidung (Bridge): 18 mm`
  - `Panjang Gagang: 142 mm`
- Di bawahnya: 3 kolom ringkas (`Berat: 16g`, `Material: Acetate`, `Engsel: Spring Hinge`).

### D. Fit Indicator (Gaya Warby Parker — Halaman PDP)
- 3 segmen bar horizontal (`Sempit` | `Sedang` | `Lebar`) dengan segmen yang sesuai di-highlight warna `#1F3A32` + satu kalimat singkat rekomendasi wajah.

### E. Live Lens Price Estimator (Halaman PDP)
- Daftar Radio Card vertikal berlatar `#FFFFFF`, border `1px solid #E5E0D8`.
- State terpilih: border `1.5px solid #1F3A32`, latar `#F2EFE9/50`.
- Setiap baris menampilkan: Nama Paket Lensa, deskripsi 1 baris manfaatnya, dan biaya tambah di kanan (`+Rp0`, `+Rp150.000`, dst.).
- Sticky summary bar (atau blok total tegas di bawah list) menampilkan `Estimasi Total: RpXXX.000` dengan `tabular-nums`.

---

## 6. Standar Aset Visual & Media
- **Format Wajib:** `.webp` untuk semua foto; `.svg` inline untuk ikon UI, logo brand monokrom, dan diagram dimensi.
- **Batas Ukuran File:** Foto produk dan thumbnail maksimal `80 KB`; foto Hero maksimal `150 KB` (dikompresi via Squoosh / Sharp).
- **Konsistensi Foto Frame:** Wajib menggunakan rasio dan posisi tengah yang seragam di latar polos terang agar grid terlihat seperti katalog butik mahal.