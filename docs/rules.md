---

## 5. `rules.md`

```markdown
# Engineering & AI Agent Guardrails (`rules.md`)
Aturan ketat ini wajib dipatuhi selama proses penulisan kode dan pengembangan website optik lokal.

---

## 1. Aturan Arsitektur & Performa
1. **Astro-First, Minimal JS:** Gunakan komponen `.astro` untuk semua elemen statis. Hanya gunakan React (`.tsx`) untuk `CuratedCatalog`, `ProductWorkspace`, dan `BookingModal`.
2. **Dilarang Menambah Dependency Berat:** Jangan install library UI berat (MUI, AntD, Chakra), slider carousel pihak ketiga (Swiper/Slick), atau state manager eksternal (Redux/Zustand). Gunakan Tailwind CSS murni + `lucide-react` untuk ikon standar + SVG inline ringan untuk siluet kacamata & diagram JINS.
3. **Zero Hardcoded Identity:** Jangan menulis nama toko, alamat, atau nomor WhatsApp langsung di dalam komponen JSX/Astro. Selalu impor dari `src/data/store.ts`.
4. **Type Safety:** Mode strict TypeScript wajib aktif. Dilarang menggunakan tipe `any`.

---

## 2. Larangan Keras UI/UX (Anti-Patterns)
- **JANGAN** menggunakan tema gelap, warna neon, gradient mencolok, atau efek glassmorphism murahan. Patuhi 100% palet warna di `design.md`.
- **JANGAN** membuat Hero Slider / Carousel promo otomatis. Hero harus statis, tenang, dan editorial.
- **JANGAN** menambahkan Search Bar, Sidebar Filter, Login/Register, Shopping Cart, atau Badge Diskon merah ("DISKON 50%!!", "FLASH SALE").
- **JANGAN** menumpuk lebih dari 1 badge pada satu kartu produk.
- **JANGAN** memotong foto frame kacamata secara aneh (`object-cover` yang memotong gagang). Gunakan `object-contain` dengan padding seragam di dalam kontainer rasio `4:3` berlatar `#F2EFE9`, kecuali untuk foto editorial/model yang memang dirancang `object-cover`.

---

## 3. Aturan Copywriting & Lokalisasi (Bahasa Indonesia)
- Gunakan Bahasa Indonesia yang **sopan, hangat, rapi, dan jelas**—bukan bahasa kaku birokratis dan bukan bahasa promo berteriak (*ALL CAPS*).
- Semua angka mata uang wajib diformat lewat helper `formatRupiah()` (contoh: `Rp450.000`, tanpa `,00` di belakang agar bersih dan cepat dipindai).
- Pastikan pesan WhatsApp otomatis selalu menyertakan sapaan sopan dan detail lengkap pilihan pengguna (Brand, Model, Warna, Paket Lensa, Estimasi Harga).

---

## 4. Standar Aksesibilitas & Mobile-First
- Seluruh interaksi (Pill Filter, Color Swatch, Lens Radio Card, Booking Modal) wajib nyaman diklik di layar HP (target sentuh minimal `40x40px` atau padding area klik memadai).
- Wajib menyertakan `aria-label` pada tombol swatch warna (misal: `aria-label="Pilih warna Matte Black"`) dan tombol penutup modal.
- Gunakan `loading="eager"` dan `fetchpriority="high"` hanya pada gambar Hero; semua gambar katalog dan seksi bawah wajib `loading="lazy" decoding="async"`.
- Rasio kontras teks terhadap latar wajib memenuhi WCAG AA.

---

## 5. Urutan Eksekusi Bertahap (Phased Build Discipline)
Saat mengeksekusi proyek di IDE, kerjakan secara berurutan agar struktur tetap bersih:
- **Fase 1 (Foundation):** Setup Astro + Tailwind v4 + React + Fonts + `global.css` tokens + `src/types/optical.ts` + `src/data/*` + `src/lib/*`.
- **Fase 2 (Layout & Core UI):** Bangun `BaseLayout.astro` (termasuk JSON-LD), `Navbar.astro`, `Footer.astro`, dan `BookingModal.tsx`.
- **Fase 3 (Homepage):** Bangun ke-8 seksi homepage secara modular, pastikan `CuratedCatalog.tsx` (filter siluet + swatch switcher) bekerja mulus.
- **Fase 4 (PDP & Layanan):** Bangun `/koleksi/[slug].astro` beserta `ProductWorkspace.tsx`, `FrameDimensionSvg.astro`, `FitIndicator.astro`, dan `/lensa-dan-layanan.astro`.
- **Fase 5 (Polish & QA):** Cek tampilan mobile (375px) & desktop (1440px), uji semua tautan WhatsApp (`encodeURIComponent`), cek broken image/fallback, dan verifikasi build produksi (`npm run build`).