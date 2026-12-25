import { useMemo, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { upgradeLensPackages } from '../../data/lenses';
import { formatAddonRupiah } from '../../lib/format';
import { buildPrescriptionConsultUrl } from '../../lib/whatsapp';
import { trackEvent } from '../../lib/analytics';

type RxTermKey = 'od-os' | 'sph' | 'cyl' | 'axis' | 'add' | 'pd';

interface RxTermInfo {
  key: RxTermKey;
  code: string;
  shortPreview: string;
  title: string;
  sample: string;
  plainExplanation: string;
}

const RX_TERMS: readonly RxTermInfo[] = [
  {
    key: 'od-os',
    code: 'OD / OS',
    shortPreview: 'Kanan · Kiri',
    title: 'Mata Kanan (OD / R) & Mata Kiri (OS / L)',
    sample: 'OD: Kanan · OS: Kiri',
    plainExplanation:
      'OD (Oculus Dexter) adalah ukuran untuk mata kanan, sedangkan OS (Oculus Sinister) adalah ukuran untuk mata kiri. Wajar sekali jika kedua mata memiliki angka minus atau silinder yang berbeda.',
  },
  {
    key: 'sph',
    code: 'SPH',
    shortPreview: '-2.75 D',
    title: 'Spheris (Minus / Plus Utama)',
    sample: '-2.75 / +1.50',
    plainExplanation:
      'Menunjukkan tingkat rabun jauh (tanda minus, misal -3.50) atau rabun dekat (tanda plus, misal +1.50). Semakin besar angka minusnya, semakin disarankan memakai lensa tipis High-Index 1.67 agar tidak berat.',
  },
  {
    key: 'cyl',
    code: 'CYL',
    shortPreview: '-0.75 D',
    title: 'Silinder (Astigmatisme)',
    sample: '-0.75',
    plainExplanation:
      'Mengoreksi penglihatan berbayang atau lampu malam yang tampak berpendar memanjang. Jika kolom CYL kosong atau tertulis DS, artinya mata Anda tidak memiliki silinder.',
  },
  {
    key: 'axis',
    code: 'AXIS',
    shortPreview: '180°',
    title: 'Sudut Arah Silinder (0° – 180°)',
    sample: '180°',
    plainExplanation:
      'Angka derajat arah penempatan koreksi silinder pada lensa. Kolom AXIS hanya diisi apabila Anda memiliki nilai CYL (silinder).',
  },
  {
    key: 'add',
    code: 'ADD',
    shortPreview: '+1.50',
    title: 'Addition (Tambahan Baca Usia 40+)',
    sample: '+1.50',
    plainExplanation:
      'Tambahan kekuatan baca dekat untuk pengguna usia 40 tahun ke atas (presbiopia). Bila kolom ADD terisi, Anda dapat memakai 1 kacamata Lensa Progresif Digital tanpa harus melepas kacamata saat membaca.',
  },
  {
    key: 'pd',
    code: 'PD',
    shortPreview: '63 mm',
    title: 'Pupillary Distance (Jarak Pupil)',
    sample: '63 mm',
    plainExplanation:
      'Jarak antar pusat pupil mata kiri dan kanan dalam milimeter. Titik fokus lensa wajib disejajarkan tepat dengan PD Anda agar pemakaian nyaman dan bebas pusing.',
  },
];

export default function PrescriptionReader() {
  const [activeTerm, setActiveTerm] = useState<RxTermKey>('sph');
  const [minusValue, setMinusValue] = useState<number>(2.5);
  const [hasCylinder, setHasCylinder] = useState<boolean>(false);
  const [hasAddReading, setHasAddReading] = useState<boolean>(false);
  const [frequentOutdoor, setFrequentOutdoor] = useState<boolean>(false);

  const selectedInfo = RX_TERMS.find((t) => t.key === activeTerm) ?? RX_TERMS[1];

  const recommendation = useMemo(() => {
    let packageId = 'blueray';
    let reason =
      'Untuk minus ringan hingga sedang dengan aktivitas layar harian, Lensa Blueray memberi perlindungan sinar biru paling seimbang dan tetap bening natural.';

    if (hasAddReading) {
      packageId = 'progressive-multifocal';
      reason =
        'Karena terdapat ukuran baca dekat (ADD), Lensa Progresif Digital menyatukan fokus jauh, layar kerja, dan baca dalam satu kacamata mulus tanpa garis.';
    } else if (minusValue >= 4.0) {
      packageId = 'high-index-167';
      reason =
        'Untuk minus -4.00 ke atas, Lensa Tipis High-Index 1.67 memangkas ketebalan tepi hingga 35%, jauh lebih ringan di hidung, dan sudah dilengkapi lapisan Blueray.';
    } else if (frequentOutdoor) {
      packageId = 'bluechromic';
      reason =
        'Kombinasi aktivitas dalam ruangan dan luar ruangan paling praktis ditangani Lensa Bluechromic yang otomatis menggelap di bawah sinar UV matahari.';
    } else if (minusValue <= 1.5 && !hasCylinder) {
      packageId = 'crmc-standard';
      reason =
        'Pada ukuran minus ringan tanpa silinder, Lensa Standar CRMC sudah sangat jernih, tipis, dan ekonomis — atau Anda dapat upgrade ke Blueray bila sering menatap layar.';
    }

    const pkg =
      upgradeLensPackages.find((item) => item.id === packageId) ?? upgradeLensPackages[0];
    return { pkg, reason };
  }, [minusValue, hasCylinder, hasAddReading, frequentOutdoor]);

  const rxSummaryText = `SPH -${minusValue.toFixed(2)}${hasCylinder ? ', ada silinder' : ''}${
    hasAddReading ? ', butuh baca dekat (ADD)' : ''
  }${frequentOutdoor ? ', sering outdoor' : ''}`;

  const consultWaUrl = buildPrescriptionConsultUrl(rxSummaryText);

  return (
    <div className="mt-10 rounded-3xl border border-border-subtle bg-pure p-5 shadow-[0_4px_18px_rgba(0,0,0,0.03)] sm:p-8 md:mt-12">
      <div className="space-y-2 border-b border-border-subtle pb-5">
        <p className="eyebrow-label">PANDUAN RESEP OPTIK INTERAKTIF</p>
        <h3 className="ow-section-title text-xl leading-snug md:text-2xl">
          Cara Membaca Kertas Resep Mata &amp; Cek Rekomendasi Lensa
        </h3>
        <p className="max-w-2xl text-xs leading-relaxed text-secondary sm:text-sm">
          Klik istilah pada contoh kartu resep di bawah untuk memahami artinya dalam bahasa awam,
          atau sesuaikan perkiraan minus Anda untuk melihat rekomendasi paket lensa paling tepat.
        </p>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12">
        {/* Kiri: Visual Kartu Resep Interaktif */}
        <div className="space-y-4 lg:col-span-7">
          <div className="rounded-2xl border border-border-subtle bg-surface-cool p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3">
              <p className="text-[11px] font-bold tracking-[0.12em] text-primary uppercase">
                CONTOH KARTU RESEP OPTOMETRIS (KLIK ISTILAH)
              </p>
              <span className="text-[11px] text-secondary">Tap kode untuk penjelasan</span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
              {RX_TERMS.map((term) => {
                const isSelected = term.key === activeTerm;
                return (
                  <button
                    key={term.key}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveTerm(term.key)}
                    className={`min-h-[48px] cursor-pointer rounded-xl border px-2 py-2 text-center transition-colors ${
                      isSelected
                        ? 'border-primary bg-primary text-white'
                        : 'border-border-subtle bg-pure text-primary hover:border-primary'
                    }`}
                  >
                    <span className="block text-xs font-bold tracking-[0.04em]">{term.code}</span>
                    <span
                      className={`price-tabular mt-0.5 block truncate text-[10px] ${
                        isSelected ? 'text-white/80' : 'text-secondary'
                      }`}
                    >
                      {term.shortPreview}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Penjelasan Istilah Aktif */}
            <div className="mt-4 border-l-[3px] border-primary bg-pure p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-semibold text-primary">
                  {selectedInfo.code} — {selectedInfo.title}
                </p>
                <span className="price-tabular rounded-md bg-slate-tint px-2.5 py-0.5 text-[11px] font-semibold text-slate-ink">
                  Contoh: {selectedInfo.sample}
                </span>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-secondary sm:text-[13px]">
                {selectedInfo.plainExplanation}
              </p>
            </div>
          </div>

          <p className="text-xs leading-relaxed text-secondary">
            <strong className="font-semibold text-primary">Belum punya kertas resep?</strong> Anda
            tidak perlu menebak sendiri — cukup datang langsung untuk pemeriksaan refraksi objektif
            &amp; subjektif gratis di gerai kami.
          </p>
        </div>

        {/* Kanan: Cek Rekomendasi Lensa dari Perkiraan Ukuran */}
        <div className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface-alt p-5 sm:p-6 lg:col-span-5">
          <div className="space-y-4">
            <p className="text-[11px] font-bold tracking-[0.12em] text-primary uppercase">
              CEK REKOMENDASI LENSA CEPAT
            </p>

            <div>
              <div className="flex items-baseline justify-between gap-2">
                <label htmlFor="rx-minus-range" className="text-xs font-medium text-primary">
                  Perkiraan Minus Tertinggi (SPH)
                </label>
                <span className="price-tabular bg-primary px-2.5 py-0.5 text-xs font-bold text-white">
                  -{minusValue.toFixed(2)} D
                </span>
              </div>
              <input
                id="rx-minus-range"
                type="range"
                min={0.5}
                max={8.0}
                step={0.5}
                value={minusValue}
                onChange={(e) => setMinusValue(Number(e.target.value))}
                className="owndays-range mt-2.5 w-full"
              />
            </div>

            <div className="space-y-1 text-xs">
              <label className="flex min-h-[44px] cursor-pointer items-center gap-3 text-primary">
                <input
                  type="checkbox"
                  checked={hasCylinder}
                  onChange={(e) => setHasCylinder(e.target.checked)}
                  className="h-5 w-5 shrink-0 accent-primary"
                />
                <span>Mata memiliki silinder (CYL / penglihatan berbayang)</span>
              </label>

              <label className="flex min-h-[44px] cursor-pointer items-center gap-3 text-primary">
                <input
                  type="checkbox"
                  checked={hasAddReading}
                  onChange={(e) => setHasAddReading(e.target.checked)}
                  className="h-5 w-5 shrink-0 accent-primary"
                />
                <span>Butuh fokus baca dekat / usia 40+ (ADD / Progresif)</span>
              </label>

              <label className="flex min-h-[44px] cursor-pointer items-center gap-3 text-primary">
                <input
                  type="checkbox"
                  checked={frequentOutdoor}
                  onChange={(e) => setFrequentOutdoor(e.target.checked)}
                  className="h-5 w-5 shrink-0 accent-primary"
                />
                <span>Sering berkendara atau beraktivitas di luar ruangan</span>
              </label>
            </div>

            <div className="rounded-2xl border border-primary bg-pure p-4">
              <p className="text-[10px] font-bold tracking-[0.12em] text-muted uppercase">
                REKOMENDASI OPTOMETRIS
              </p>
              <div className="mt-1 flex items-baseline justify-between gap-2">
                <p className="text-sm font-bold text-primary">{recommendation.pkg.name}</p>
                <span className="price-tabular text-xs font-bold text-primary">
                  {formatAddonRupiah(recommendation.pkg.addonPrice)}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-secondary">
                {recommendation.reason}
              </p>
            </div>
          </div>

          <a
            href={consultWaUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() =>
              trackEvent('prescription_wa_consult', {
                minus: minusValue,
                recommended_lens: recommendation.pkg.id,
              })
            }
            className="ow-btn-pill mt-5 w-full !min-h-[44px] !px-4 !text-xs"
          >
            <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Kirim Foto Resep via WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
