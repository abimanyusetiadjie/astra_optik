import type {
  BrandPartner,
  FaceShapeGuideItem,
  FaqItem,
  Testimonial,
} from '../types/optical';

export const brandPartners: BrandPartner[] = [
  {
    name: 'Essilor',
    category: 'lens',
    logoSvgPath: '/images/brands/essilor.svg',
  },
  {
    name: 'Hoya',
    category: 'lens',
    logoSvgPath: '/images/brands/hoya.svg',
  },
  {
    name: 'ZEISS',
    category: 'lens',
    logoSvgPath: '/images/brands/zeiss.svg',
  },
  {
    name: 'Ray-Ban',
    category: 'frame',
    logoSvgPath: '/images/brands/ray-ban.svg',
  },
  {
    name: 'Oakley',
    category: 'frame',
    logoSvgPath: '/images/brands/oakley.svg',
  },
  {
    name: "Levi's",
    category: 'frame',
    logoSvgPath: '/images/brands/levis.svg',
  },
];

export const testimonials: Testimonial[] = [
  {
    id: 'testi-nadia',
    customerName: 'Nadia Pramesti',
    rating: 5,
    serviceTag: 'Frame Moscot + Lensa Blueray',
    quote:
      'Pemeriksaan matanya sabar dan teliti sekali, tidak terburu-buru seperti di mal. Semua pilihan harga lensa dijelaskan dari awal tanpa biaya tersembunyi. Dipakai kerja 9 jam di depan laptop terasa jauh lebih nyaman.',
    source: 'Google Maps',
  },
  {
    id: 'testi-hendra',
    customerName: 'Hendra Wijaya',
    rating: 5,
    serviceTag: 'Ganti Lensa Bluechromic',
    quote:
      'Awalnya cuma mau ganti lensa pakai frame lama yang masih bagus. Optometrisnya ramah, tidak memaksa beli frame baru, malah sekalian dibantu stel ulang gagang dan cuci ultrasonik sampai seperti baru lagi.',
    source: 'Google Maps',
  },
  {
    id: 'testi-ratna',
    customerName: 'Drg. Ratna Kusuma',
    rating: 5,
    serviceTag: 'Frame Titanium + High-Index 1.67',
    quote:
      'Minus saya sudah -6.25 sehingga biasanya lensa terlihat tebal dan berat. Di sini direkomendasikan kombinasi frame beta-titanium dan lensa tipis 1.67, hasilnya rapi, ringan di hidung, dan adaptasinya langsung pas sejak hari pertama.',
    source: 'Google Maps',
  },
];

export const faceShapeGuides: FaceShapeGuideItem[] = [
  {
    shape: 'bulat',
    label: 'Wajah Bulat',
    characteristic:
      'Garis pipi lembut dengan panjang dan lebar wajah yang hampir seimbang.',
    recommendedFrameShapes: ['kotak', 'sunglasses'],
    recommendedLabels: ['Kotak Tegas', 'Browline', 'Persegi Ramping'],
    stylingTip:
      'Bingkai bersudut tegas membantu memberi struktur dan kesan wajah yang lebih proporsional.',
  },
  {
    shape: 'oval',
    label: 'Wajah Oval',
    characteristic:
      'Proporsi wajah seimbang dengan tulang pipi lembut dan dagu sedikit meruncing.',
    recommendedFrameShapes: ['bulat', 'kotak', 'aviator', 'sunglasses'],
    recommendedLabels: ['Panto / Bulat', 'Aviator Klasik', 'Kotak Modern'],
    stylingTip:
      'Hampir semua siluet cocok; fokuskan pada lebar frame yang sejajar dengan bagian terlebar pipi.',
  },
  {
    shape: 'kotak',
    label: 'Wajah Kotak',
    characteristic:
      'Garis rahang tegas, dahi lebar, dan sudut wajah yang terdefinisi jelas.',
    recommendedFrameShapes: ['bulat', 'aviator'],
    recommendedLabels: ['Bulat / Panto', 'Aviator Tipis', 'Oval Metal'],
    stylingTip:
      'Siluet melengkung dan garis bingkai tipis melembutkan sudut rahang untuk tampilan lebih hangat.',
  },
  {
    shape: 'hati',
    label: 'Wajah Hati',
    characteristic:
      'Dahi dan pelipis lebih lebar lalu menyempit halus menuju bagian dagu.',
    recommendedFrameShapes: ['bulat', 'aviator', 'kotak'],
    recommendedLabels: ['Bulat Ramping', 'Aviator Ringan', 'Browline Tipis'],
    stylingTip:
      'Pilih frame ringan dengan lengkungan bawah halus atau warna netral hangat agar proporsi dagu seimbang.',
  },
];

export const opticalFaqs: FaqItem[] = [
  {
    id: 'faq-pengerjaan',
    question: 'Berapa lama proses pemasangan lensa resep?',
    answer:
      'Untuk lensa stok standar seperti CRMC, Blueray, dan Bluechromic ukuran normal, pemasangan presisi dapat selesai dalam 1–2 hari kerja (sering kali bisa selesai di hari yang sama bila jadwal lab memungkinkan). Untuk lensa pesanan khusus seperti High-Index 1.67 di atas -6.00 atau silinder tinggi, estimasi pengerjaan adalah 3–5 hari kerja.',
    category: 'lensa',
  },
  {
    id: 'faq-ganti-lensa',
    question: 'Apakah saya bisa ganti lensa saja menggunakan frame lama?',
    answer:
      'Tentu bisa. Anda cukup membawa frame lama ke gerai agar tim kami dapat memeriksa kondisi kelenturan bahan, baut, dan engselnya terlebih dahulu. Bila kondisi frame masih layak dan aman dipanaskan atau dipasang lensa baru, Anda cukup membayar harga paket lensanya saja tanpa biaya pemasangan tambahan.',
    category: 'layanan',
  },
  {
    id: 'faq-resep-luar',
    question: 'Bagaimana jika saya sudah memiliki resep dari dokter mata atau optik lain?',
    answer:
      'Anda dapat mengirimkan foto kertas resep mata melalui WhatsApp sebelum berkunjung, atau membawanya langsung ke gerai. Kami tetap menyarankan pengukuran jarak pupil (PD) dan pengecekan ulang kenyamanan titik fokus langsung di frame pilihan Anda agar hasil akhirnya benar-benar akurat.',
    category: 'resep',
  },
  {
    id: 'faq-cek-mata-gratis',
    question: 'Apakah periksa mata di gerai benar-benar gratis tanpa syarat pembelian?',
    answer:
      'Ya, layanan pemeriksaan refraksi objektif dan subjektif di gerai kami gratis tanpa kewajiban membeli frame maupun lensa. Anda bebas berkonsultasi mengenai perubahan minus, silinder, atau kelelahan mata terlebih dahulu sebelum mengambil keputusan.',
    category: 'layanan',
  },
  {
    id: 'faq-garansi',
    question: 'Apakah ada garansi keaslian produk dan garansi adaptasi lensa?',
    answer:
      'Seluruh frame multi-brand dan lensa rekanan (Essilor, Hoya, ZEISS) dilengkapi kartu garansi resmi keaslian produk serta garansi lapisan coating sesuai ketentuan pabrikan (12–24 bulan). Selain itu, kami memberikan garansi adaptasi resep selama 14 hari apabila kacamata masih terasa pusing saat dipakai harian.',
    category: 'garansi',
  },
  {
    id: 'faq-servis-seumur-hidup',
    question: 'Perawatan apa saja yang bisa saya dapatkan setelah membeli kacamata?',
    answer:
      'Setiap pelanggan berhak menikmati layanan purna jual gratis seumur hidup di gerai, meliputi penyetelan keseimbangan gagang (fitting), pengencangan baut, penggantian nosepad silikon standar, serta pencucian menyeluruh menggunakan mesin ultrasonik.',
    category: 'garansi',
  },
];
