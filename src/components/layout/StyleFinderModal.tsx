import { useEffect, useId, useMemo, useState, type MouseEvent } from 'react';
import { ArrowLeft, ArrowRight, Check, MessageCircle, RotateCcw, Sparkles, X } from 'lucide-react';
import { faceShapeGuides } from '../../data/content';
import { sortedCuratedFrames } from '../../data/frames';
import { upgradeLensPackages } from '../../data/lenses';
import { storeConfig } from '../../data/store';
import { formatAddonRupiah, formatDimensions, formatRupiah } from '../../lib/format';
import { buildProductOrderUrl } from '../../lib/whatsapp';
import type { FaceShape, FrameProduct, LensPackage } from '../../types/optical';

type ActivityChoice = 'screen' | 'outdoor' | 'lightweight' | 'high-minus';
type VibeChoice = 'classic' | 'minimal' | 'bold';

const ACTIVITY_OPTIONS: readonly {
  id: ActivityChoice;
  label: string;
  desc: string;
  recommendedLensId: string;
}[] = [
  {
    id: 'screen',
    label: 'Kerja di Depan Layar (6+ Jam)',
    desc: 'Fokus laptop, HP, dan ruang ber-AC seharian',
    recommendedLensId: 'blueray',
  },
  {
    id: 'outdoor',
    label: 'Aktif Indoor & Outdoor',
    desc: 'Sering berpindah ruangan ke terik matahari atau berkendara',
    recommendedLensId: 'bluechromic',
  },
  {
    id: 'lightweight',
    label: 'Prioritas Ringan & Anti Pegal',
    desc: 'Dipakai dari pagi sampai malam tanpa bekas di hidung',
    recommendedLensId: 'blueray',
  },
  {
    id: 'high-minus',
    label: 'Minus Menengah / Tinggi (≥ -4.00 D)',
    desc: 'Butuh lensa tipis aspheric agar rapi dan tidak berat',
    recommendedLensId: 'high-index-167',
  },
];

const VIBE_OPTIONS: readonly { id: VibeChoice; label: string; desc: string }[] = [
  {
    id: 'classic',
    label: 'Klasik & Hangat',
    desc: 'Acetate tortoise, siluet bulat ikonik, kesan ramah',
  },
  {
    id: 'minimal',
    label: 'Minimalis & Ultra-Ringan',
    desc: 'Garis ramping titanium atau metal modern yang bersih',
  },
  {
    id: 'bold',
    label: 'Tegas & Profesional',
    desc: 'Siluet kotak / browline terstruktur atau sunglasses tegas',
  },
];

function FaceSvg({ shape }: { shape: FaceShape }) {
  const props = {
    width: 34,
    height: 40,
    viewBox: '0 0 36 44',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    'aria-hidden': true as const,
  };
  switch (shape) {
    case 'bulat':
      return (
        <svg {...props}>
          <ellipse cx="18" cy="22" rx="13" ry="14" />
        </svg>
      );
    case 'oval':
      return (
        <svg {...props}>
          <ellipse cx="18" cy="22" rx="11" ry="16" />
        </svg>
      );
    case 'kotak':
      return (
        <svg {...props}>
          <rect x="6" y="7" width="24" height="30" rx="5" />
        </svg>
      );
    case 'hati':
      return (
        <svg {...props}>
          <path d="M7 16C7 9.5 12 7 18 7C24 7 29 9.5 29 16C29 24.5 23 33.5 18 37C13 33.5 7 24.5 7 16Z" />
        </svg>
      );
  }
}

function scoreFrame(
  frame: FrameProduct,
  face: FaceShape,
  activity: ActivityChoice,
  vibe: VibeChoice
): number {
  let score = 0;
  if (frame.recommendedFaces.includes(face)) score += 4;
  if (activity === 'lightweight' && frame.dimensions.weightGrams <= 15) score += 4;
  if (activity === 'outdoor' && (frame.shape === 'sunglasses' || frame.shape === 'aviator')) score += 3;
  if (activity === 'high-minus' && frame.dimensions.lensWidthMm <= 51) score += 3;
  if (activity === 'screen' && frame.dimensions.weightGrams <= 21) score += 2;

  if (vibe === 'classic' && (frame.shape === 'bulat' || frame.material.toLowerCase().includes('acetate'))) {
    score += 3;
  }
  if (
    vibe === 'minimal' &&
    (frame.material.toLowerCase().includes('titanium') ||
      frame.material.toLowerCase().includes('steel') ||
      frame.material.toLowerCase().includes('ultem'))
  ) {
    score += 3;
  }
  if (vibe === 'bold' && (frame.shape === 'kotak' || frame.shape === 'sunglasses')) {
    score += 3;
  }
  return score;
}

export default function StyleFinderModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [selectedFace, setSelectedFace] = useState<FaceShape>('oval');
  const [selectedActivity, setSelectedActivity] = useState<ActivityChoice>('screen');
  const [selectedVibe, setSelectedVibe] = useState<VibeChoice>('classic');

  const titleId = useId();

  useEffect(() => {
    const onOpen = () => {
      setStep(1);
      setIsOpen(true);
    };
    window.addEventListener('open-style-finder', onOpen);
    return () => window.removeEventListener('open-style-finder', onOpen);
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const recommendedLens: LensPackage = useMemo(() => {
    const activityObj = ACTIVITY_OPTIONS.find((a) => a.id === selectedActivity);
    return (
      upgradeLensPackages.find((pkg) => pkg.id === activityObj?.recommendedLensId) ??
      upgradeLensPackages[0]
    );
  }, [selectedActivity]);

  const topFrames = useMemo(() => {
    return [...sortedCuratedFrames]
      .sort(
        (a, b) =>
          scoreFrame(b, selectedFace, selectedActivity, selectedVibe) -
          scoreFrame(a, selectedFace, selectedActivity, selectedVibe)
      )
      .slice(0, 2);
  }, [selectedFace, selectedActivity, selectedVibe]);

  const selectedFaceGuide = faceShapeGuides.find((g) => g.shape === selectedFace);

  if (!isOpen) return null;

  const handleBackdrop = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) setIsOpen(false);
  };

  return (
    <div
      role="presentation"
      onClick={handleBackdrop}
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 sm:items-center sm:p-5"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto rounded-t-3xl border border-border-subtle bg-pure px-5 pt-3.5 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-primary shadow-2xl sm:rounded-3xl sm:p-8"
      >
        <div
          aria-hidden="true"
          className="mx-auto mb-3.5 h-1 w-10 rounded-full bg-border-mid sm:hidden"
        />

        {/* Top Modal Header */}
        <div className="flex items-start justify-between gap-4 border-b border-border-subtle pb-4">
          <div className="space-y-1">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-muted uppercase">
              STYLE GUIDE · {step < 4 ? `LANGKAH ${step} DARI 3` : 'REKOMENDASI PERSONAL'}
            </p>
            <h2 id={titleId} className="font-serif text-2xl font-normal text-primary sm:text-[26px]">
              {step === 1 && 'Apa bentuk wajah Anda?'}
              {step === 2 && 'Bagaimana aktivitas harian Anda?'}
              {step === 3 && 'Nuansa gaya apa yang paling Anda sukai?'}
              {step === 4 && 'Pilihan Frame & Lensa Terbaik untuk Anda'}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Tutup panduan gaya kacamata"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border-subtle text-secondary transition-colors hover:bg-surface hover:text-primary"
          >
            <X className="h-5 w-5" strokeWidth={1.7} aria-hidden="true" />
          </button>
        </div>

        {/* Step Progress Bar */}
        <div aria-hidden="true" className="mt-4 grid grid-cols-3 gap-1.5">
          {[1, 2, 3].map((idx) => (
            <div
              key={idx}
              className={`h-1 transition-colors ${step >= idx ? 'bg-primary' : 'bg-border-subtle'}`}
            />
          ))}
        </div>

        {/* STEP 1: FACE SHAPE */}
        {step === 1 && (
          <div className="mt-6 space-y-5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {faceShapeGuides.map((guide) => {
                const isSelected = selectedFace === guide.shape;
                return (
                  <button
                    key={guide.shape}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedFace(guide.shape)}
                    className={`flex min-h-[96px] cursor-pointer items-start gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                      isSelected
                        ? 'border-primary bg-surface-cool ring-1 ring-primary'
                        : 'border-border-subtle bg-pure hover:border-primary/60'
                    }`}
                  >
                    <span className="mt-0.5 shrink-0 text-primary">
                      <FaceSvg shape={guide.shape} />
                    </span>
                    <span className="space-y-1">
                      <span className="flex items-center gap-1.5 text-sm font-semibold text-primary">
                        {guide.label}
                        {isSelected && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                      </span>
                      <span className="block text-xs leading-relaxed text-secondary">
                        {guide.characteristic}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="ow-btn-pill cursor-pointer"
              >
                <span>Lanjut ke Aktivitas</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: ACTIVITY */}
        {step === 2 && (
          <div className="mt-6 space-y-5">
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {ACTIVITY_OPTIONS.map((opt) => {
                const isSelected = selectedActivity === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedActivity(opt.id)}
                    className={`min-h-[88px] cursor-pointer rounded-2xl border p-4 text-left transition-all ${
                      isSelected
                        ? 'border-primary bg-surface-cool ring-1 ring-primary'
                        : 'border-border-subtle bg-pure hover:border-primary/60'
                    }`}
                  >
                    <span className="flex items-center justify-between gap-2 text-sm font-semibold text-primary">
                      <span>{opt.label}</span>
                      {isSelected && <Check className="h-4 w-4 shrink-0" aria-hidden="true" />}
                    </span>
                    <span className="mt-1.5 block text-xs leading-relaxed text-secondary">
                      {opt.desc}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-xs font-medium text-secondary hover:text-primary"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Kembali</span>
              </button>

              <button
                type="button"
                onClick={() => setStep(3)}
                className="ow-btn-pill cursor-pointer"
              >
                <span>Lanjut ke Nuansa Gaya</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: STYLE VIBE */}
        {step === 3 && (
          <div className="mt-6 space-y-5">
            <div className="space-y-3">
              {VIBE_OPTIONS.map((opt) => {
                const isSelected = selectedVibe === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSelectedVibe(opt.id)}
                    className={`flex min-h-[76px] w-full cursor-pointer items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all ${
                      isSelected
                        ? 'border-primary bg-surface-cool ring-1 ring-primary'
                        : 'border-border-subtle bg-pure hover:border-primary/60'
                    }`}
                  >
                    <div>
                      <span className="block text-sm font-semibold text-primary">{opt.label}</span>
                      <span className="mt-0.5 block text-xs text-secondary">{opt.desc}</span>
                    </div>
                    {isSelected && <Check className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-3 pt-2">
              <button
                type="button"
                onClick={() => setStep(2)}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 text-xs font-medium text-secondary hover:text-primary"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Kembali</span>
              </button>

              <button
                type="button"
                onClick={() => setStep(4)}
                className="ow-btn-pill cursor-pointer"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>Lihat Rekomendasi Saya</span>
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: PERSONALIZED RESULTS */}
        {step === 4 && (
          <div className="mt-6 space-y-6">
            {selectedFaceGuide && (
              <div className="rounded-md bg-slate-tint px-4 py-3.5 text-xs leading-relaxed text-slate-ink">
                <strong className="font-semibold">Tips {selectedFaceGuide.label}:</strong>{' '}
                {selectedFaceGuide.stylingTip}
              </div>
            )}

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {topFrames.map((frame, index) => {
                const variant = frame.variants.find((v) => v.inStock) ?? frame.variants[0];
                if (!variant) return null;
                const totalEstimate = frame.basePrice + recommendedLens.addonPrice;
                const waUrl = buildProductOrderUrl({
                  frame,
                  variant,
                  lensPackage: recommendedLens,
                });

                return (
                  <article
                    key={frame.id}
                    className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-pure p-4"
                  >
                    <div>
                      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-surface-alt">
                        <span className="absolute top-2.5 left-2.5 z-10 bg-primary px-2.5 py-0.5 text-[10px] font-medium tracking-[0.08em] text-white uppercase">
                          {index === 0 ? 'Cocok #1' : 'Alternatif #2'}
                        </span>
                        <img
                          src={variant.frontImage}
                          alt={`${frame.brand} ${frame.modelName}`}
                          width="600"
                          height="450"
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="mt-3 space-y-1">
                        <p className="text-[10.5px] font-medium tracking-[0.12em] text-muted uppercase">
                          {frame.brand} · {formatDimensions(frame.dimensions)}
                        </p>
                        <h3 className="text-[15px] font-semibold text-primary">
                          {frame.modelName}
                        </h3>
                        <p className="text-[11.5px] text-secondary">
                          + {recommendedLens.name} ({formatAddonRupiah(recommendedLens.addonPrice)})
                        </p>
                        <p className="price-tabular pt-1 text-base font-semibold text-primary">
                          Est. {formatRupiah(totalEstimate)}
                        </p>
                      </div>
                    </div>

                    <div className="mt-4 space-y-2">
                      <a
                        href={`/koleksi/${frame.slug}`}
                        className="ow-btn-pill w-full !min-h-[42px] !px-4 !text-xs"
                      >
                        <span>Lihat Detail Frame ›</span>
                      </a>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="ow-btn-pill-outline w-full !min-h-[40px] !px-4 !text-xs"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Tanya Stok via WA</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 text-xs font-medium text-secondary hover:text-primary"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Ulangi Panduan</span>
              </button>

              <p className="text-[11.5px] text-secondary">
                Coba langsung di gerai {storeConfig.brandName} ({storeConfig.cityArea}) — cek mata
                gratis.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
