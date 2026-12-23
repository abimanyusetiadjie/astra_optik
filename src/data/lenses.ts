import type { LensPackage } from '../types/optical';

export const lensPackages: LensPackage[] = [
  {
    id: 'crmc-standard',
    name: 'Lensa Standar CRMC (Sudah Termasuk)',
    shortTag: 'Gratis +Rp0',
    addonPrice: 0,
    summary: 'Gratis lensa jernih multi-coating anti-silau & UV 400 setiap pembelian frame di gerai.',
    idealFor: 'Pemakaian harian, membaca, kuliah, dan kacamata utama paling hemat',
    features: [
      'Gratis (+Rp0) sepaket dengan pembelian frame di gerai',
      'Lapisan Anti-Reflective (AR) mengurangi pantulan lampu & silau',
      'Perlindungan UV 400 untuk aktivitas harian normal',
      'Indeks 1.56 jernih dengan permukaan licin mudah dibersihkan',
    ],
    prescriptionLimit: 'Spheris +2.00 s/d -6.00, Silinder s/d -2.00',
    isDefault: true,
  },
  {
    id: 'frame-only',
    name: 'Frame Saja (Tanpa Lensa Resep)',
    shortTag: 'Lensa Demo',
    addonPrice: 0,
    summary: 'Hanya bingkai dengan lensa demo pabrik bila ingin membawa resep menyusul.',
    idealFor: 'Kolektor frame atau kado yang belum membawa ukuran resep',
    features: [
      'Frame lengkap kotak pelindung dan kain lap mikrofiber',
      'Stel gagang dan nosepad presisi gratis di gerai',
      'Dapat dipasang lensa resep kapan saja di cabang terdekat',
    ],
  },
  {
    id: 'blueray',
    name: 'Upgrade Lensa Blueray / Blue Light',
    shortTag: 'Paling Populer',
    addonPrice: 175000,
    summary: 'Menyaring sinar biru berlebih dari layar laptop & HP agar mata tidak cepat lelah.',
    idealFor: 'Pekerja kantoran, desainer, programmer, dan mahasiswa',
    features: [
      'Filter sinar biru efektif (400–420 nm) untuk kenyamanan menatap layar lama',
      'Lapisan anti-refleksi premium dengan warna lensa tetap bening natural',
      'Lapisan hydrophobic & oleophobic menolak air dan sidik jari',
      'Perlindungan penuh UV 400 untuk dalam dan luar ruangan',
    ],
    prescriptionLimit: 'Spheris +3.00 s/d -6.00, Silinder s/d -2.00',
  },
  {
    id: 'bluechromic',
    name: 'Upgrade Lensa Bluechromic 2-in-1',
    shortTag: 'Indoor & Outdoor',
    addonPrice: 350000,
    summary: 'Otomatis menggelap di bawah sinar matahari & kembali bening di ruangan, plus filter sinar biru.',
    idealFor: 'Pengendara aktif dan pengguna dengan mobilitas tinggi indoor–outdoor',
    features: [
      'Berubah teduh otomatis dalam hitungan detik di bawah paparan UV matahari',
      'Terintegrasi filter Blueray untuk kenyamanan kerja di depan layar',
      'Mengurangi silau siang hari tanpa perlu berganti kacamata hitam',
      'Lapisan anti-gores keras dan anti-noda yang awet dipakai harian',
    ],
    prescriptionLimit: 'Spheris +2.00 s/d -6.00, Silinder s/d -2.00',
  },
  {
    id: 'high-index-167',
    name: 'Upgrade Lensa Tipis High-Index 1.67',
    shortTag: 'Minus Tinggi',
    addonPrice: 550000,
    summary: 'Hingga 35% lebih tipis & ringan untuk minus -4.00 ke atas, desain aspheric lebih rapi.',
    idealFor: 'Pengguna minus tinggi (-4.00 s/d -10.00) agar tepi lensa tipis dan ringan',
    features: [
      'Profil tepi lensa jauh lebih tipis sehingga rapi di bingkai ramping maupun acetate',
      'Desain aspheric meminimalkan efek mata tampak mengecil dari depan',
      'Sudah termasuk lapisan Blueray, Anti-Reflective premium, dan UV 400',
      'Bobot lebih ringan agar pangkal hidung tetap nyaman seharian',
    ],
    prescriptionLimit: 'Spheris -3.00 s/d -10.00, Silinder s/d -2.50',
  },
  {
    id: 'progressive-multifocal',
    name: 'Upgrade Lensa Progresif Digital',
    shortTag: 'Usia 40+ Tanpa Garis',
    addonPrice: 850000,
    summary: 'Satu kacamata untuk jarak jauh, layar kerja, dan membaca dekat secara mulus tanpa garis batas.',
    idealFor: 'Pengguna usia 40 tahun ke atas (presbiopia) tanpa gonta-ganti kacamata baca',
    features: [
      'Transisi fokus halus jarak jauh, komputer, dan baca tanpa garis batas tengah',
      'Desain Freeform Digital memperluas koridor pandang agar cepat beradaptasi',
      'Sudah termasuk lapisan anti-silau & UV 400 dengan opsi upgrade photochromic',
      'Pengukuran tinggi segmen pupil presisi oleh Refraksionis Optisien (RO)',
    ],
    prescriptionLimit: 'Spheris +4.00 s/d -6.00, Add +1.00 s/d +3.00',
  },
];

export const upgradeLensPackages: LensPackage[] = lensPackages.filter(
  (pkg) => pkg.id !== 'frame-only'
);

export function getDefaultLensPackage(): LensPackage {
  return lensPackages.find((pkg) => pkg.isDefault) ?? lensPackages[0];
}

export function getLensPackageById(id: string): LensPackage | undefined {
  return lensPackages.find((pkg) => pkg.id === id);
}
