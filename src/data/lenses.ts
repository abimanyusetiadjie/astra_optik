import type { LensPackage } from '../types/optical';

export const lensPackages: LensPackage[] = [
  {
    id: 'frame-only',
    name: 'Frame Saja',
    shortTag: 'Tanpa Lensa Resep',
    addonPrice: 0,
    summary: 'Termasuk lensa demo bawaan pabrik, siap dibawa atau dipasang lensa nanti.',
    idealFor: 'Kolektor frame atau pengguna yang ingin membawa resep menyusul',
    features: [
      'Frame original lengkap dengan kotak resmi dan lap mikrofiber',
      'Stel gagang dan nosepad presisi gratis di gerai',
      'Dapat upgrade ke lensa resep kapan saja di gerai kami',
    ],
    isDefault: true,
  },
  {
    id: 'crmc-standard',
    name: 'Lensa Standar CRMC',
    shortTag: 'Harian Ekonomis',
    addonPrice: 150000,
    summary: 'Lensa jernih multi-coating anti-silau dengan perlindungan dasar UV 400.',
    idealFor: 'Pemakaian harian ringan, membaca, dan kacamata cadangan',
    features: [
      'Lapisan Anti-Reflective (AR) mengurangi pantulan lampu dan silau',
      'Perlindungan UV 400 untuk aktivitas harian normal',
      'Permukaan licin mudah dibersihkan dan tahan goresan halus',
      'Indeks 1.56 jernih dengan transmisi cahaya tinggi',
    ],
    prescriptionLimit: 'Spheris +2.00 s/d -4.00, Silinder s/d -2.00',
  },
  {
    id: 'blueray',
    name: 'Lensa Blueray / Blue Light',
    shortTag: 'Paling Populer',
    addonPrice: 275000,
    summary: 'Menyaring sinar biru berlebih dari layar laptop & ponsel agar mata tidak cepat lelah.',
    idealFor: 'Pekerja kantoran, desainer, programmer, dan mahasiswa',
    features: [
      'Filter sinar biru efektif (400–420 nm) untuk kenyamanan menatap layar lama',
      'Lapisan anti-refleksi premium dengan warna lensa tetap natural tidak kekuningan pekat',
      'Lapisan hydrophobic & oleophobic yang menolak air serta sidik jari',
      'Perlindungan penuh UV 400 untuk dalam dan luar ruangan',
    ],
    prescriptionLimit: 'Spheris +3.00 s/d -6.00, Silinder s/d -2.00',
  },
  {
    id: 'bluechromic',
    name: 'Lensa Bluechromic',
    shortTag: 'Indoor & Outdoor',
    addonPrice: 450000,
    summary: 'Otomatis menggelap saat terkena matahari dan kembali bening di dalam ruangan, plus filter sinar biru.',
    idealFor: 'Pengendara aktif dan pengguna dengan mobilitas tinggi indoor–outdoor',
    features: [
      'Teknologi photochromic responsif berubah gelap dalam hitungan detik di bawah UV matahari',
      'Sudah terintegrasi filter Blueray untuk kenyamanan kerja di depan layar',
      'Mengurangi silau saat berkendara siang hari tanpa perlu berganti kacamata',
      'Lapisan anti-gores keras dan anti-noda yang awet dipakai harian',
    ],
    prescriptionLimit: 'Spheris +2.00 s/d -6.00, Silinder s/d -2.00',
  },
  {
    id: 'high-index-167',
    name: 'Lensa Tipis High-Index 1.67',
    shortTag: 'Minus Tinggi',
    addonPrice: 650000,
    summary: 'Hingga 35% lebih tipis & ringan untuk minus tinggi, dengan desain aspheric lebih estetis.',
    idealFor: 'Pengguna minus di atas -4.00 yang mengutamakan kenyamanan dan tampilan rapi',
    features: [
      'Profil tepi lensa jauh lebih tipis sehingga cocok untuk frame tipis maupun acetate',
      'Desain aspheric meminimalkan efek mata tampak mengecil dari depan',
      'Sudah termasuk lapisan Blueray, Anti-Reflective premium, dan UV 400',
      'Bobot lebih ringan agar batang hidung tidak mudah tertekan',
    ],
    prescriptionLimit: 'Spheris -3.00 s/d -10.00, Silinder s/d -2.50',
  },
  {
    id: 'progressive-multifocal',
    name: 'Lensa Progresif Digital (Jauh & Baca)',
    shortTag: 'Usia 40+ Tanpa Garis',
    addonPrice: 950000,
    summary: 'Satu kacamata untuk jarak jauh, layar kerja, dan membaca dekat secara mulus tanpa garis batas.',
    idealFor: 'Pengguna usia 40 tahun ke atas (presbiopia) agar tidak perlu gonta-ganti kacamata baca',
    features: [
      'Transisi fokus halus antara jarak jauh, jarak komputer, dan jarak baca tanpa garis tengah',
      'Desain Freeform Digital memperluas koridor pandang sehingga adaptasi jauh lebih cepat',
      'Sudah termasuk lapisan anti-silau, UV 400, serta opsi upgrade Blueray atau Photochromic',
      'Pengukuran tinggi segmen pupil presisi langsung oleh Refraksionis Optisien (RO) di gerai',
    ],
    prescriptionLimit: 'Spheris +4.00 s/d -6.00, Add +1.00 s/d +3.00',
  },
];

export const upgradeLensPackages: LensPackage[] = lensPackages.filter(
  (pkg) => pkg.addonPrice > 0
);

export function getDefaultLensPackage(): LensPackage {
  return lensPackages.find((pkg) => pkg.isDefault) ?? lensPackages[0];
}

export function getLensPackageById(id: string): LensPackage | undefined {
  return lensPackages.find((pkg) => pkg.id === id);
}
