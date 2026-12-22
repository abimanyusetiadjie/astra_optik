import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, RotateCcw, Store } from 'lucide-react';
import { storeConfig } from '../../data/store';
import { formatRupiah } from '../../lib/format';
import type { FaceShape, FrameFit, FrameProduct, FrameShape } from '../../types/optical';

type FilterShape = 'all' | FrameShape;

interface CuratedCatalogProps {
  frames: FrameProduct[];
}

interface FilterFaceShapeDetail {
  faceShape?: FaceShape;
}

interface FilterFrameShapeDetail {
  shape?: FilterShape;
}

declare global {
  interface Window {
    __pendingFaceShapeFilter?: FaceShape | null;
    __pendingFrameShapeFilter?: string | null;
  }
}

const FACE_SHAPE_LABELS: Record<FaceShape, string> = {
  bulat: 'Bulat',
  oval: 'Oval',
  kotak: 'Kotak',
  hati: 'Hati',
};

const FIT_SHORT_LABELS: Record<FrameFit, string> = {
  narrow: 'Narrow Fit',
  medium: 'Medium Fit',
  wide: 'Wide Fit',
};

const VALID_FACE_SHAPES: readonly FaceShape[] = ['bulat', 'oval', 'kotak', 'hati'];
const VALID_FILTER_SHAPES: readonly FilterShape[] = ['all', 'bulat', 'kotak', 'aviator', 'sunglasses'];

function isValidFaceShape(value: unknown): value is FaceShape {
  return typeof value === 'string' && (VALID_FACE_SHAPES as readonly string[]).includes(value);
}

function isValidFilterShape(value: unknown): value is FilterShape {
  return typeof value === 'string' && (VALID_FILTER_SHAPES as readonly string[]).includes(value);
}

const SHAPE_FILTERS: readonly { id: FilterShape; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'bulat', label: 'Bulat' },
  { id: 'kotak', label: 'Kotak' },
  { id: 'aviator', label: 'Aviator' },
  { id: 'sunglasses', label: 'Sunglasses' },
];

function ShapeSilhouetteIcon({ shape }: { shape: FilterShape }) {
  switch (shape) {
    case 'bulat':
      return (
        <svg width="24" height="14" viewBox="0 0 28 14" fill="none" aria-hidden="true" className="shrink-0">
          <circle cx="7.5" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="20.5" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 6.5C13 5.5 15 5.5 16 6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M1 6.5H3M25 6.5H27" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'kotak':
      return (
        <svg width="24" height="14" viewBox="0 0 28 14" fill="none" aria-hidden="true" className="shrink-0">
          <rect x="2.5" y="3" width="9.5" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <rect x="16" y="3" width="9.5" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 6H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M1 5.5H2.5M25.5 5.5H27" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'aviator':
      return (
        <svg width="24" height="14" viewBox="0 0 28 14" fill="none" aria-hidden="true" className="shrink-0">
          <path d="M2.5 4.2C2.5 3.3 3.5 3 7.5 3C11.2 3 12 4.2 12 6.2C12 9.4 10 11.4 7 11.4C4 11.4 2.5 8.8 2.5 4.2Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M25.5 4.2C25.5 3.3 24.5 3 20.5 3C16.8 3 16 4.2 16 6.2C16 9.4 18 11.4 21 11.4C24 11.4 25.5 8.8 25.5 4.2Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M10.5 3.2H17.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M12 5.8Q14 4.8 16 5.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'sunglasses':
      return (
        <svg width="24" height="14" viewBox="0 0 28 14" fill="none" aria-hidden="true" className="shrink-0">
          <rect x="2.5" y="2.8" width="9.5" height="8.4" rx="2.2" fill="currentColor" fillOpacity="0.24" stroke="currentColor" strokeWidth="1.5" />
          <rect x="16" y="2.8" width="9.5" height="8.4" rx="2.2" fill="currentColor" fillOpacity="0.24" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 5.5H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'all':
    default:
      return (
        <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true" className="shrink-0">
          <rect x="1.5" y="1.5" width="5.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <rect x="11" y="1.5" width="5.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <rect x="1.5" y="8" width="5.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <rect x="11" y="8" width="5.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
  }
}

export default function CuratedCatalog({ frames }: CuratedCatalogProps) {
  const [activeShape, setActiveShape] = useState<FilterShape>('all');
  const [activeFaceShape, setActiveFaceShape] = useState<FaceShape | null>(null);
  const [selectedVariantByFrame, setSelectedVariantByFrame] = useState<Record<string, string>>(
    () => {
      const initial: Record<string, string> = {};
      for (const frame of frames) {
        const firstInStock = frame.variants.find((v) => v.inStock) ?? frame.variants[0];
        if (firstInStock) {
          initial[frame.id] = firstInStock.id;
        }
      }
      return initial;
    }
  );

  useEffect(() => {
    if (isValidFaceShape(window.__pendingFaceShapeFilter)) {
      setActiveFaceShape(window.__pendingFaceShapeFilter);
      setActiveShape('all');
      window.__pendingFaceShapeFilter = null;
    }

    if (isValidFilterShape(window.__pendingFrameShapeFilter)) {
      setActiveShape(window.__pendingFrameShapeFilter);
      setActiveFaceShape(null);
      window.__pendingFrameShapeFilter = null;
    }

    const handleFaceShapeFilter = (event: Event) => {
      const customEvent = event as CustomEvent<FilterFaceShapeDetail | undefined>;
      const faceShape = customEvent.detail?.faceShape;
      if (isValidFaceShape(faceShape)) {
        setActiveFaceShape(faceShape);
        setActiveShape('all');
      }
    };

    const handleFrameShapeFilter = (event: Event) => {
      const customEvent = event as CustomEvent<FilterFrameShapeDetail | undefined>;
      const shape = customEvent.detail?.shape;
      if (isValidFilterShape(shape)) {
        setActiveShape(shape);
        setActiveFaceShape(null);
      }
    };

    window.addEventListener('filter-by-face-shape', handleFaceShapeFilter);
    window.addEventListener('filter-by-frame-shape', handleFrameShapeFilter);
    return () => {
      window.removeEventListener('filter-by-face-shape', handleFaceShapeFilter);
      window.removeEventListener('filter-by-frame-shape', handleFrameShapeFilter);
    };
  }, []);

  const filteredFrames = useMemo(() => {
    return frames.filter((frame) => {
      const matchesShape = activeShape === 'all' || frame.shape === activeShape;
      const matchesFace =
        activeFaceShape === null || frame.recommendedFaces.includes(activeFaceShape);
      return matchesShape && matchesFace;
    });
  }, [frames, activeShape, activeFaceShape]);

  const handleVariantSelect = (frameId: string, variantId: string) => {
    setSelectedVariantByFrame((prev) => ({
      ...prev,
      [frameId]: variantId,
    }));
  };

  const handleOpenBooking = () => {
    window.dispatchEvent(new CustomEvent('open-booking-modal'));
  };

  return (
    <section id="koleksi" className="scroll-mt-20 bg-canvas py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Header Seksi */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl space-y-2">
            <p className="eyebrow-label">Koleksi Pilihan Online</p>
            <h2 className="font-sans text-2xl font-bold tracking-[-0.02em] text-primary md:text-[34px]">
              Kurasi Frame Multi-Brand Unggulan
            </h2>
            <p className="text-[15px] leading-relaxed text-secondary">
              Arahkan kursor untuk melihat tampilan saat dipakai, pilih titik warna untuk pratinjau
              varian, atau klik produk untuk menghitung paket lensa secara real-time.
            </p>
          </div>

          <p className="price-tabular text-xs font-semibold text-secondary">
            Menampilkan {filteredFrames.length} dari {frames.length} frame kurasi
          </p>
        </div>

        {/* Pill Filter Bentuk Frame ala OWNDAYS */}
        <div
          role="tablist"
          aria-label="Filter bentuk frame"
          className="mt-8 flex max-w-full items-center gap-2.5 overflow-x-auto pb-2"
        >
          {SHAPE_FILTERS.map((filter) => {
            const isActive = activeShape === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveShape(filter.id)}
                className={`inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-2.5 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'border-accent-primary bg-accent-primary text-white'
                    : 'border-border-subtle bg-pure text-primary hover:border-accent-primary/50 hover:bg-surface'
                }`}
              >
                <ShapeSilhouetteIcon shape={filter.id} />
                <span>{filter.label}</span>
              </button>
            );
          })}
        </div>

        {/* Banner Aktif Filter Bentuk Wajah */}
        {activeFaceShape && (
          <div
            role="status"
            aria-live="polite"
            className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-sm border border-accent-primary/25 bg-surface-alt px-4 py-3 text-sm text-primary"
          >
            <p>
              Menampilkan rekomendasi untuk wajah{' '}
              <strong className="font-bold text-accent-primary">
                {FACE_SHAPE_LABELS[activeFaceShape]}
              </strong>
              {activeShape !== 'all' && (
                <span className="text-secondary"> · Bentuk {activeShape}</span>
              )}
            </p>

            <button
              type="button"
              onClick={() => {
                setActiveFaceShape(null);
                setActiveShape('all');
              }}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-border-subtle bg-pure px-4 py-1.5 text-xs font-semibold text-primary transition-colors hover:border-accent-primary hover:text-accent-primary"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
              <span>Reset Filter</span>
            </button>
          </div>
        )}

        {/* Grid Katalog 3 Kolom (Gaya Bridges Eyewear × Ace & Tate) */}
        {filteredFrames.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-11 md:grid-cols-2 lg:grid-cols-3">
            {filteredFrames.map((frame) => {
              const activeVariantId = selectedVariantByFrame[frame.id] ?? frame.variants[0]?.id;
              const activeVariant =
                frame.variants.find((variant) => variant.id === activeVariantId) ??
                frame.variants[0];

              if (!activeVariant) return null;

              const detailHref = `/koleksi/${frame.slug}`;

              return (
                <article key={frame.id} className="group flex flex-col">
                  {/* Area Foto 4:3 — Studio Product Default -> Model Lookbook saat Hover */}
                  <a
                    href={detailHref}
                    aria-label={`Lihat detail ${frame.brand} ${frame.modelName}`}
                    className="relative block aspect-[4/3] overflow-hidden rounded-sm bg-surface"
                  >
                    {frame.badge && (
                      <span className="absolute top-3 left-3 z-10 rounded-xs bg-pure/95 px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] text-primary uppercase shadow-xs">
                        {frame.badge}
                      </span>
                    )}

                    {/* Foto Studio Produk */}
                    <img
                      src={activeVariant.frontImage}
                      alt={`${frame.brand} ${frame.modelName} warna ${activeVariant.name} foto studio`}
                      width="900"
                      height="675"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-opacity duration-400 group-hover:opacity-0"
                    />

                    {/* Foto Model / Lookbook saat Hover (Ala Ace & Tate / Saturdays) */}
                    <img
                      src={activeVariant.angleImage}
                      alt={`${frame.brand} ${frame.modelName} warna ${activeVariant.name} dipakai model`}
                      width="900"
                      height="675"
                      loading="lazy"
                      decoding="async"
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full object-cover object-top opacity-0 transition-all duration-400 group-hover:scale-[1.02] group-hover:opacity-100"
                    />
                  </a>

                  {/* Info Produk Tajam & Rapi */}
                  <div className="mt-4 flex flex-1 flex-col justify-between space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <div className="space-y-0.5">
                        <p className="text-[11px] font-bold tracking-[0.14em] text-secondary uppercase">
                          {frame.brand}
                        </p>
                        <h3 className="text-[16px] font-semibold text-primary">
                          <a
                            href={detailHref}
                            className="transition-colors hover:text-accent-primary"
                          >
                            {frame.modelName}
                          </a>
                        </h3>
                      </div>

                      <span className="price-tabular shrink-0 rounded-xs bg-surface px-2 py-0.5 text-[11px] font-medium text-secondary">
                        {FIT_SHORT_LABELS[frame.fit]}
                      </span>
                    </div>

                    {/* Color Swatches Interaktif (Target sentuh 40x40px) */}
                    <div className="flex items-center justify-between gap-2">
                      <div
                        role="group"
                        aria-label={`Pilihan warna ${frame.brand} ${frame.modelName}`}
                        className="flex items-center gap-0.5"
                      >
                        {frame.variants.map((variant) => {
                          const isSelected = variant.id === activeVariant.id;
                          return (
                            <button
                              key={variant.id}
                              type="button"
                              onClick={() => handleVariantSelect(frame.id, variant.id)}
                              aria-label={`Pilih warna ${variant.name} untuk ${frame.brand} ${frame.modelName}`}
                              aria-pressed={isSelected}
                              title={variant.name}
                              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full"
                            >
                              <span
                                style={{ backgroundColor: variant.hex }}
                                className={`h-4 w-4 rounded-full border border-primary/20 transition-transform ${
                                  isSelected
                                    ? 'scale-105 ring-1 ring-primary ring-offset-2 ring-offset-pure'
                                    : 'hover:scale-110'
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>

                      <span className="truncate text-xs text-secondary">{activeVariant.name}</span>
                    </div>

                    {/* Harga & Tautan Kalkulator Lensa */}
                    <div className="flex items-baseline justify-between border-t border-border-subtle pt-3">
                      <div className="flex items-baseline gap-2">
                        <span className="price-tabular text-[17px] font-bold text-primary">
                          {formatRupiah(frame.basePrice)}
                        </span>
                        <span className="text-xs text-secondary">Frame saja</span>
                      </div>

                      <a
                        href={detailHref}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-accent-primary transition-colors hover:text-accent-hover"
                      >
                        <span>Hitung Lensa</span>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-10 rounded-sm border border-border-subtle bg-surface px-6 py-12 text-center">
            <p className="text-base font-semibold text-primary">
              Belum ada frame dengan kombinasi filter tersebut di etalase online.
            </p>
            <p className="mt-1.5 text-sm text-secondary">
              Coba tampilkan semua bentuk atau kunjungi gerai {storeConfig.cityArea} untuk puluhan
              model tambahan.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveShape('all');
                setActiveFaceShape(null);
              }}
              className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-sm bg-accent-primary px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-hover"
            >
              Tampilkan Semua Frame
            </button>
          </div>
        )}

        {/* Store Teaser Banner Kontras Gelap Flagship */}
        <div className="mt-16 rounded-sm bg-ink-dark p-7 text-white md:mt-20 md:p-11">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl space-y-2.5">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.14em] text-slate-300 uppercase">
                <Store className="h-4 w-4 text-white" strokeWidth={1.8} aria-hidden="true" />
                <span>Koleksi Lengkap di Gerai Fisik</span>
              </div>
              <h3 className="font-sans text-xl font-bold leading-snug text-white md:text-2xl">
                Puluhan koleksi frame multi-brand lainnya siap dicoba langsung di gerai{' '}
                {storeConfig.cityArea}.
              </h3>
              <p className="text-sm leading-relaxed text-slate-300 md:text-[15px]">
                Katalog online kami sengaja dikurasi agar mudah dibandingkan. Kunjungi gerai untuk
                mencoba lebih banyak ukuran sempit hingga lebar, sekaligus periksa mata gratis
                bersama optometris kami.
              </p>
            </div>

            <button
              type="button"
              onClick={handleOpenBooking}
              className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-sm bg-pure px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-surface"
            >
              <span>Jadwalkan Kunjungan</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
