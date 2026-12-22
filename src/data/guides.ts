import type { OpticalGuideArticle } from '../types/optical';

export const opticalGuideArticles: OpticalGuideArticle[] = [
  {
    slug: 'cara-membaca-resep-kacamata',
    category: 'Panduan Resep',
    publishedDate: '2026-04-12',
    readTimeMinutes: 4,
    title: 'Cara Membaca Kertas Resep Kacamata (OD, OS, SPH, CYL, AXIS, ADD & PD)',
    excerpt:
      'Penjelasan sederhana arti setiap kolom pada kertas resep dokter mata atau optometris agar Anda bisa memperkirakan jenis lensa yang tepat.',
    coverImage: '/images/hero/store-experience.webp',
    coverAlt: 'Pemeriksaan mata refraksi dan penjelasan kartu resep kacamata',
    sections: [
      {
        heading: '1. Membedakan Mata Kanan (OD) dan Mata Kiri (OS)',
        paragraphs: [
          'Pada setiap kertas resep optik, baris atas biasanya bertuliskan OD (Oculus Dexter) atau huruf R untuk mata kanan, sedangkan baris bawah bertuliskan OS (Oculus Sinister) atau huruf L untuk mata kiri.',
          'Sangat normal bila ukuran minus atau silinder antara mata kanan dan kiri berbeda. Oleh sebab itu setiap lensa dipotong dan difokuskan secara terpisah sesuai kondisi masing-masing mata.',
        ],
      },
      {
        heading: '2. Memahami SPH (Minus/Plus), CYL (Silinder), dan AXIS',
        paragraphs: [
          'SPH (Spheris) menunjukkan kekuatan koreksi utama. Tanda minus (-) berarti rabun jauh (miopia), sedangkan tanda plus (+) berarti rabun dekat (hipermetropia).',
          'CYL (Silinder) menunjukkan koreksi astigmatisme yang sering menyebabkan cahaya lampu malam tampak berpendar atau teks terlihat sedikit berbayang. Jika CYL terisi, maka kolom AXIS (derajat 0°–180°) wajib terisi untuk menentukan sudut kemiringan koreksinya.',
        ],
        bullets: [
          'Minus ringan (-0.25 s/d -3.50): Lensa standar 1.56 CRMC atau Blueray sudah tipis dan ringan.',
          'Minus menengah hingga tinggi (-4.00 ke atas): Disarankan High-Index 1.67 Aspheric agar tepi lensa tidak tebal.',
          'Jika kolom ADD terisi (+1.00 s/d +3.00): Anda dapat menggunakan Lensa Progresif Digital untuk jauh dan baca tanpa garis batas.',
        ],
      },
      {
        heading: '3. Pentingnya Mengukur Jarak Pupil (PD)',
        paragraphs: [
          'PD (Pupillary Distance) adalah jarak dalam milimeter antara pusat pupil mata kanan dan kiri. Meskipun angka minus sudah tepat, titik fokus lensa yang meleset dari PD dapat memicu pusing atau mata cepat lelah.',
          'Saat membawa resep dokter dari luar ke gerai, optometris kami tetap melakukan pengukuran PD langsung pada frame pilihan Anda secara gratis.',
        ],
      },
    ],
    relatedCtaLabel: 'Coba Panduan Resep Interaktif',
    relatedCtaHref: '/lensa-dan-layanan#panduan-resep',
  },
  {
    slug: 'memilih-kacamata-minus-tinggi',
    category: 'Tips Frame & Lensa',
    publishedDate: '2026-03-28',
    readTimeMinutes: 4,
    title: 'Panduan Memilih Frame & Lensa Tipis untuk Minus Tinggi (-4.00 ke Atas)',
    excerpt:
      'Rahasia agar kacamata minus tinggi tetap terlihat tipis, rapi di bingkai, ringan di pangkal hidung, dan tidak membuat mata tampak mengecil.',
    coverImage: '/images/frames/boss-1458-titanium-champagne-gold-detail.webp',
    coverAlt: 'Bingkai beta-titanium ringan untuk pengguna minus tinggi',
    sections: [
      {
        heading: '1. Pilih Lebar Lensa yang Proporsional (46–51 mm)',
        paragraphs: [
          'Pada lensa minus, bagian paling tebal berada di tepi luar lensa. Semakin lebar diameter bingkai, semakin banyak tepi tebal yang ikut terpasang.',
          'Memilih siluet bulat atau kotak dengan lebar lensa 46–51 mm (misalnya Moscot Lemtosh 46 mm atau Levi’s Heritage Round 48 mm) secara alami memangkas ketebalan tepi hingga 25% sebelum Anda memilih indeks lensa.',
        ],
      },
      {
        heading: '2. Kombinasikan Rangka Ringan dengan High-Index 1.67 Aspheric',
        paragraphs: [
          'Indeks bias 1.67 mampu membelokkan cahaya lebih efisien sehingga lensa bisa dibuat hingga 35% lebih tipis dan jauh lebih ringan dibanding indeks 1.56 standar.',
          'Desain permukaan Aspheric yang lebih datar juga mengurangi efek distorsi optik agar ukuran mata Anda dari depan tetap tampak natural.',
        ],
        bullets: [
          'Rangka Beta-Titanium (13g) dan Ultem (12–14g) mengurangi beban total di pangkal hidung.',
          'Rangka Italian Acetate berbingkai penuh menyamarkan ketebalan sisi lensa dengan sangat rapi.',
          'Pastikan nosepad disetel dengan benar agar jarak lensa ke mata stabil.',
        ],
      },
    ],
    relatedCtaLabel: 'Uji Slider Ketipisan Minus (-1.00 s/d -8.00)',
    relatedCtaHref: '/lensa-dan-layanan#simulasi-lensa',
  },
  {
    slug: 'perbedaan-lensa-blueray-dan-bluechromic',
    category: 'Edukasi Lensa',
    publishedDate: '2026-03-10',
    readTimeMinutes: 3,
    title: 'Perbedaan Lensa CRMC, Blueray, dan Bluechromic: Mana yang Paling Tepat?',
    excerpt:
      'Bandingkan fungsi, kenyamanan visual, serta estimasi harga ketiga lapisan lensa paling dicari sesuai rutinitas harian Anda.',
    coverImage: '/images/categories/cat-lens.webp',
    coverAlt: 'Perbandingan lapisan lensa CRMC, Blueray, dan Bluechromic',
    sections: [
      {
        heading: '1. Lensa Standar CRMC (+Rp150.000)',
        paragraphs: [
          'CRMC (Multi-Coating) adalah pilihan dasar paling ekonomis dengan lapisan anti-refleksi untuk meredam pantulan lampu ruangan serta perlindungan UV 400 standar. Cocok untuk pemakaian ringan atau kacamata cadangan.',
        ],
      },
      {
        heading: '2. Lensa Blueray / Blue Light Filter (+Rp275.000)',
        paragraphs: [
          'Dirancang khusus bagi Anda yang bekerja di depan laptop, monitor, dan ponsel lebih dari 5 jam sehari. Lapisan penyaring sinar biru (400–420 nm) membuat layar terasa lebih teduh dan mengurangi rasa perih atau lelah pada sore hari.',
        ],
      },
      {
        heading: '3. Lensa Bluechromic 2-in-1 (+Rp450.000)',
        paragraphs: [
          'Menggabungkan filter sinar biru untuk dalam ruangan dengan teknologi photochromic yang otomatis menggelap saat terkena paparan UV matahari di luar ruangan. Sangat praktis untuk pengendara motor, mobil, maupun pekerja lapangan yang sering berpindah indoor–outdoor.',
        ],
      },
    ],
    relatedCtaLabel: 'Coba Simulasi Reaksi Cahaya Lensa',
    relatedCtaHref: '/lensa-dan-layanan#simulasi-lensa',
  },
  {
    slug: 'cara-reimburse-kacamata-asuransi-kantor',
    category: 'Asuransi & Reimburse',
    publishedDate: '2026-02-20',
    readTimeMinutes: 3,
    title: 'Panduan Lengkap Klaim Reimburse Kacamata Asuransi & Tunjangan Kantor',
    excerpt:
      'Daftar dokumen yang wajib disiapkan agar pengajuan klaim tunjangan kacamata HRD perusahaan atau polis asuransi kesehatan disetujui tanpa kendala.',
    coverImage: '/images/categories/cat-ganti-lensa.webp',
    coverAlt: 'Persiapan dokumen kuitansi resmi dan kartu resep optik untuk reimburse',
    sections: [
      {
        heading: '1. Cek Plafon & Ketentuan HRD / Polis Asuransi Anda',
        paragraphs: [
          'Sebelum memilih frame dan lensa, periksa kembali batas plafon tahunan untuk frame dan lensa (banyak perusahaan memisahkan batas klaim frame per 2 tahun dan lensa per 1 tahun).',
          'Pastikan juga apakah polis Anda mensyaratkan perubahan ukuran resep minimal (misalnya perubahan 0.25 D atau 0.50 D) atau cukup melampirkan hasil refraksi terbaru dari optometris.',
        ],
      },
      {
        heading: '2. Kelengkapan Berkas yang Kami Siapkan di Gerai',
        paragraphs: [
          'Cukup beri tahu staf kami saat bertransaksi bahwa pembelian akan diajukan untuk reimburse kantor atau asuransi kesehatan.',
        ],
        bullets: [
          'Kuitansi resmi berstempel optik dengan rincian harga frame dan lensa terpisah sesuai permintaan HRD.',
          'Kartu hasil pemeriksaan refraksi (OD/OS, SPH, CYL, AXIS, ADD, PD) bertanda tangan Refraksionis Optisien (RO).',
          'Tambahan materai resmi dan nama lengkap karyawan/peserta polis sesuai KTP atau kartu asuransi.',
        ],
      },
    ],
    relatedCtaLabel: 'Lihat Detail Layanan Reimburse',
    relatedCtaHref: '/lensa-dan-layanan#asuransi-reimburse',
  },
];

export function getGuideBySlug(slug: string): OpticalGuideArticle | undefined {
  return opticalGuideArticles.find((article) => article.slug === slug);
}
