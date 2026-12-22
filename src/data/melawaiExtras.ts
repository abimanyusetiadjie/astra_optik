import type { ContactLensProduct } from '../types/optical';

export const contactLensProducts: ContactLensProduct[] = [
  {
    id: 'cl-acuvue-oasys-1day',
    brand: 'ACUVUE',
    name: 'Oasys 1-Day with HydraLuxe',
    category: 'harian',
    durationLabel: 'Harian (Sekali Pakai)',
    packContent: '30 lensa / box (15 pasang)',
    waterContent: '38% · Silicone Hydrogel',
    price: 495000,
    powerRange: 'Minus -0.50 s/d -12.00',
    summary:
      'Lensa kontak harian premium dengan teknologi air mata buatan HydraLuxe untuk kenyamanan tinggi di ruang ber-AC.',
    highlights: [
      'Higienis sekali pakai tanpa perlu cairan rendam harian',
      'Transmisi oksigen tinggi, ideal untuk pemakaian 10–12 jam',
      'Perlindungan UV Kelas 1 tertinggi di kelas lensa kontak',
    ],
    image: '/images/categories/cat-lens.webp',
    badge: 'Paling Nyaman',
  },
  {
    id: 'cl-alcon-airoptix-monthly',
    brand: 'ALCON',
    name: 'Air Optix Plus HydraGlyde',
    category: 'bulanan',
    durationLabel: 'Bulanan (30 Hari)',
    packContent: '6 lensa / box (3 pasang)',
    waterContent: '33% · Silicone Hydrogel',
    price: 385000,
    powerRange: 'Minus -0.50 s/d -10.00',
    summary:
      'Lensa kontak bulanan bening dengan teknologi SmartShield yang menahan endapan protein dan menjaga kelembapan seharian.',
    highlights: [
      'Aliran oksigen hingga 5x lebih tinggi dibanding hydrogel standar',
      'Permukaan tahan deposit kosmetik dan debu harian',
      'Sangat ekonomis untuk pemakai aktif setiap hari kerja',
    ],
    image: '/images/categories/cat-ganti-lensa.webp',
    badge: 'Best Seller',
  },
  {
    id: 'cl-bausch-soflens-59',
    brand: 'Bausch + Lomb',
    name: 'SofLens 59 Clear Monthly',
    category: 'bulanan',
    durationLabel: 'Bulanan (30 Hari)',
    packContent: '6 lensa / box (3 pasang)',
    waterContent: '59% · Hilafilcon B',
    price: 215000,
    powerRange: 'Minus -0.50 s/d -9.00',
    summary:
      'Pilihan ekonomis ramah pemula dengan kadar air tinggi yang lembut saat pertama kali dipasang di mata.',
    highlights: [
      'Mudah dipasang dan dilepas — ideal untuk pengguna baru (new wearer)',
      'Desain tipis merata untuk kejernihan penglihatan konsisten',
      'Termasuk konsultasi latihan pasang-lepas gratis di gerai',
    ],
    image: '/images/categories/cat-lens.webp',
  },
  {
    id: 'cl-freshlook-natural-color',
    brand: 'FreshLook',
    name: 'ColorBlends Natural Monthly',
    category: 'warna',
    durationLabel: 'Bulanan (30 Hari)',
    packContent: '2 lensa / box (1 pasang)',
    waterContent: '55% · Phemfilcon A',
    price: 245000,
    powerRange: 'Normal (0.00) & Minus -0.50 s/d -6.00',
    summary:
      'Lensa kontak warna natural 3-in-1 (Pure Hazel, Honey, Sterling Grey, Brilliant Brown) menyatu alami dengan iris mata.',
    highlights: [
      'Tersedia ukuran normal maupun minus hingga -6.00',
      'Pigmen warna terlapis aman di dalam material lensa',
      'Tampilan elegan natural untuk acara formal hingga harian',
    ],
    image: '/images/categories/cat-optical.webp',
    badge: 'Natural Tone',
  },
  {
    id: 'cl-renu-fresh-355ml',
    brand: 'Bausch + Lomb',
    name: 'ReNu Fresh Multi-Purpose Solution',
    category: 'cairan',
    durationLabel: 'Cairan Perawatan',
    packContent: 'Botol 355 ml + Lens Case',
    waterContent: 'Formula pH Seimbang',
    price: 115000,
    powerRange: 'Cocok untuk seluruh softlens bening & warna',
    summary:
      'Cairan serbaguna untuk membersihkan, membilas, mendisinfeksi, dan melembapkan lensa kontak bulanan secara menyeluruh.',
    highlights: [
      'Menghilangkan timbunan protein harian secara lembut',
      'Menjaga kelembapan lensa hingga 20 jam pemakaian',
      'Sudah termasuk tempat lensa kontak higienis di dalam kemasan',
    ],
    image: '/images/categories/cat-ganti-lensa.webp',
  },
];

export const insuranceReimburseDocs = [
  {
    title: 'Kuitansi Resmi & Stempel Optik',
    description:
      'Rincian transaksi terpisah antara harga frame dan lensa resep lengkap dengan stempel resmi gerai serta materai bila dipersyaratkan HRD atau polis asuransi.',
  },
  {
    title: 'Kartu Resep Bertanda Tangan RO',
    description:
      'Hasil pemeriksaan refraksi (OD/OS, SPH, CYL, AXIS, ADD, PD) yang ditandatangani Refraksionis Optisien (RO) berizin untuk kelengkapan klaim medis.',
  },
  {
    title: 'Dukungan Reimburse Asuransi & Perusahaan',
    description:
      'Dokumen standar siap diajukan ke manfaat kacamata karyawan (HRD) maupun asuransi kesehatan seperti AdMedika, Allianz, Prudential, Astra Life, AXA, dan Mandiri Inhealth.',
  },
  {
    title: 'Pembayaran Cashless Lengkap',
    description:
      'Menerima QRIS, transfer bank, kartu debit, dan kartu kredit di gerai dengan struk digital & cetak yang rapi untuk arsip klaim Anda.',
  },
] as const;

export const authorizedDealerPillars = [
  {
    code: '01',
    title: '100% Produk Original & Amplop Lensa Asli',
    description:
      'Seluruh frame multi-brand dan lensa (Essilor, Hoya, ZEISS, Domas) dilengkapi kode seri, kartu garansi resmi pabrikan, serta amplop lensa asli saat serah terima.',
  },
  {
    code: '02',
    title: 'Garansi Coating 12–24 Bulan & Adaptasi 14 Hari',
    description:
      'Perlindungan pengelupasan lapisan sesuai ketentuan pabrikan plus penyesuaian ulang resep gratis dalam 14 hari apabila kacamata masih terasa pusing.',
  },
  {
    code: '03',
    title: 'Refraksionis Optisien (RO) Berpengalaman',
    description:
      'Pemeriksaan refraksi objektif & subjektif dilakukan secara teliti, sabar, dan jujur — termasuk pengukuran khusus untuk lensa progresif serta pemula softlens.',
  },
  {
    code: '04',
    title: 'Perawatan & Stel Kacamata Gratis Seumur Hidup',
    description:
      'Pelanggan bebas singgah kapan saja untuk cuci mesin ultrasonik, penggantian nosepad silikon standar, dan penyetelan engsel/gagang tanpa biaya.',
  },
] as const;
