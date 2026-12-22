# Product Requirements Document (PRD)
**Proyek:** Website Optik Lokal Multi-Brand (Digital Boutique & Eye-Care Showcase)  
**Versi:** 1.0  
**Target Pasar:** Optik UMKM lokal multi-brand (katalog online terkurasi di bawah 10 frame)

---

## 1. Ringkasan Eksekutif & Positioning
Website ini dirancang untuk memposisikan optik lokal multi-brand sebagai **butik optik terpercaya yang modern dan transparan ("Accessible Luxury")**, bukan katalog e-commerce massal yang padat dan membingungkan.

Karena jumlah frame yang ditampilkan secara online sengaja dibatasi (6–9 SKU unggulan), pendekatan desain berfokus pada **kurasi produk, kejelasan harga paket lensa, presisi spesifikasi teknis frame, dan kemudahan konversi langsung ke WhatsApp / kunjungan gerai**.

## 2. Target Pengguna (User Personas)
1. **Pembeli Kacamata Harian / Pekerja & Mahasiswa (20–40 tahun):**
   - Mencari frame yang rapi dan nyaman dipakai lama, ingin tahu estimasi harga total (frame + lensa blueray/photochromic) secara jujur sebelum datang ke toko.
2. **Pelanggan Optik Lokal / Keluarga (30–55 tahun):**
   - Mengutamakan keaslian brand, ketelitian pemeriksaan mata, layanan ganti lensa pakai frame lama, dan garansi servis gratis di gerai terdekat.

## 3. Ruang Lingkup Halaman (Sitemap)
Website terdiri dari **3 rute utama** + **1 komponen Modal Booking**:
1. `/` — **Homepage (8 Seksi Kurasi & Konversi)**
2. `/koleksi/[slug]` — **Product Detail Page (PDP) dengan Live Lens Price Estimator**
3. `/lensa-dan-layanan` — **Halaman Edukasi Lensa, Ganti Lensa & FAQ**
4. **Booking Modal** — Dapat diakses dari tombol header atau CTA halaman untuk reservasi jadwal periksa mata via WhatsApp.

---

## 4. Spesifikasi Fitur Fungsional

### 4.1. Navigasi (Sticky Header)
- Logo optik di kiri (tautan ke `/`).
- Maksimal 4 tautan navigasi: `Koleksi` (`/#koleksi`), `Paket Lensa` (`/lensa-dan-layanan`), `Layanan` (`/#layanan`), `Lokasi` (`/#lokasi`).
- 1 tombol aksi utama di kanan: `Booking Cek Mata` (membuka Booking Modal).
- **Wajib Tanpa:** Search bar, ikon keranjang belanja, dan tombol login/daftar.

### 4.2. Homepage (`/`) — 8 Seksi Wajib
1. **Hero Section (Editorial Statis):**
   - 1 visual editorial berkualitas tinggi (bukan carousel/slider promo).
   - Headline nilai utama + sub-headline transparan (menyebutkan frame original, harga paket mulai RpXXX.000, gratis cek mata).
   - 2 CTA: `Lihat Koleksi Terkurasi` (scroll ke `#koleksi`) & `Konsultasi via WhatsApp`.
2. **Official Brand Strip:**
   - Barisan logo monokrom brand frame dan lensa resmi yang tersedia di gerai (misal: Essilor, Hoya, Zeiss, Domas, Ray-Ban, dll.) untuk membangun kredibilitas multi-brand.
3. **Koleksi Terkurasi (`#koleksi`):**
   - Menampilkan 6–9 frame pilihan dalam grid lega.
   - **Pill Filter Bentuk Frame** dengan ikon siluet kecil: `Semua`, `Bulat`, `Kotak`, `Aviator/Klasik`, `Sunglasses`.
   - Setiap kartu menampilkan: Foto frame (hover ganti sudut 3/4), 1 badge opsional (misal `Titanium` atau `Best Seller`), nama brand, nama model, *color swatch* interaktif (mengganti foto pratinjau langsung di kartu), dan harga dasar.
   - **Store Teaser Banner** di bawah grid: Ajakan datang ke toko karena tersedia puluhan koleksi frame tambahan di gerai fisik.
4. **Transparansi Paket Lensa (`#paket-lensa`):**
   - 4 kartu ringkas perbandingan jenis lensa: Standar CRMC, Blueray/Blue Light, Photochromic/Bluechromic, dan High-Index 1.67 (Tipis) lengkap dengan estimasi biaya tambah (`Mulai +Rp...`).
5. **Pengalaman Optik & Layanan Lokal (`#layanan`):**
   - Layout 2 kolom: Foto suasana toko/alat refraksi + 4 pilar keunggulan (Gratis Cek Mata Presisi, 100% Original & Bergaransi, Konsultasi Resep Jujur, Gratis Servis & Cuci Ultrasonik Seumur Hidup).
6. **Panduan Singkat Bentuk Wajah:**
   - 4 kartu ikon minimalis (Bulat, Oval, Kotak, Hati) beserta rekomendasi bentuk frame yang sesuai.
7. **Bukti Sosial (Testimoni):**
   - 3 kartu ulasan nyata pelanggan (diadaptasi dari ulasan Google Maps) lengkap dengan rating dan jenis layanan yang dibeli.
8. **Lokasi Gerai, Jam Buka & CTA Akhir (`#lokasi`):**
   - Embed peta ringan (atau tautan kartu peta) + tombol `Buka di Google Maps`, alamat lengkap, jam operasional, dan CTA reservasi cek mata.

### 4.3. Product Detail Page (`/koleksi/[slug]`)
- **Galeri Produk:** Foto utama resolusi tajam + thumbnail sudut depan, samping/3/4, dan detail engsel. Berubah otomatis saat user klik varian warna.
- **Diagram Dimensi Teknis (Gaya JINS):** Visualisasi SVG garis tipis menampilkan 3 angka dimensi standar optik (`Lebar Lensa □ Bridge - Panjang Gagang` dalam `mm`), bobot frame (`gram`), dan material frame.
- **Label Kecocokan Ukuran (Gaya Warby Parker):** Indikator visual `Sempit / Sedang / Lebar` beserta rekomendasi bentuk wajah.
- **Live Lens Price Estimator (Gaya OWNDAYS):**
  - Radio card interaktif untuk memilih: `Frame Saja`, `+ Lensa Standar`, `+ Lensa Blueray`, `+ Lensa Photochromic`, atau `+ Lensa Tipis High-Index`.
  - Harga total terhitung otomatis secara *real-time* (`basePrice + lensAddonPrice`).
- **Aksi Konversi WhatsApp Otomatis:**
  - Tombol Utama: `Pesan / Tanya Resep via WhatsApp` — menghasilkan tautan `https://wa.me/...` dengan pesan terisi otomatis:
    > `Halo [Nama Optik], saya tertarik dengan frame [Brand] [Model] (Warna: [Warna]) dengan pilihan [Paket Lensa] — Estimasi Rp[Total]. Apakah stoknya tersedia?`
  - Tombol Sekunder: `Coba Langsung di Toko` — mengirim pesan reservasi coba frame spesifik tersebut di gerai.
- **Rekomendasi Terkait:** 3 frame lain dari koleksi yang sama.

### 4.4. Halaman Paket Lensa & Layanan (`/lensa-dan-layanan`)
- Perbandingan detail 4–5 jenis lapisan lensa (*coating*) dan skenario penggunaan.
- Bagian khusus **"Ganti Lensa Pakai Frame Lama"** (sangat relevan untuk pelanggan UMKM).
- Daftar merek lensa rekanan (Essilor, Hoya, dll.).
- Accordion FAQ (lama pengerjaan lensa, garansi adaptasi resep, cara kirim resep mata dari dokter/optik lain).

### 4.5. Modal Booking Cek Mata
- Input ringkas (tanpa menyimpan ke database wajib): Nama, Pilihan Hari/Tanggal, Sesi Jam (`Pagi`, `Siang`, `Sore`), Keperluan (`Cek Mata & Cari Frame`, `Ganti Lensa Saja`, `Servis/Stel Kacamata`).
- Klik submit langsung membuka WhatsApp dengan format reservasi rapi.

---

## 5. Out of Scope (Wajib Dibuang)
- Sistem registrasi, login akun pelanggan, dan halaman profil.
- Keranjang belanja (cart) dan integrasi Payment Gateway (pembelian kacamata minus lokal membutuhkan verifikasi resep/PD via optometris).
- Search bar & filter sidebar bertingkat (membuat katalog di bawah 10 frame terlihat kosong).
- Slider banner promo berlapis, countdown timer palsu, dan pop-up diskon agresif.
- Halaman blog/artikel yang tidak dikelola aktif.

## 6. Kriteria Penerimaan (Acceptance Criteria)
- Waktu muat halaman (LCP) di bawah 2 detik pada jaringan 4G mobile.
- Seluruh kalkulasi harga lensa dan payload teks WhatsApp ter-encode dengan benar (`encodeURIComponent`) dan berfungsi di mobile maupun desktop.
- Skor Lighthouse Performance, Accessibility, Best Practices, dan SEO masing-masing minimal 90.