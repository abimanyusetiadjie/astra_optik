import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Feather, RotateCcw, Store } from 'lucide-react';
import { storeConfig } from '../../data/store';
import { upgradeLensPackages } from '../../data/lenses';
import { formatRupiah } from '../../lib/format';
import type { FaceShape, FrameFit, FrameProduct, FrameShape } from '../../types/optical';

type FilterShape = 'all' | FrameShape;
type FilterFitOrWeight = 'all' | FrameFit | 'lightweight';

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
  narrow: 'Narrow',
  medium: 'Medium',
  wide: 'Wide',
};

const VALID_FACE_SHAPES: readonly FaceShape[] = ['bulat', 'oval', 'kotak', 'hati'];
const VALID_FILTER_SHAPES: readonly FilterShape[] = ['all', 'bulat', 'kotak', 'aviator', 'sunglasses'];

function isValidFaceShape(value: unknown): value is FaceShape {
  return typeof value === 'string' && (VALID_FACE_SHAPES as readonly string[]).includes(value);
}

function isValidFilterShape(value: unknown): value is FilterShape {
  return typeof value === 'string' && (VALID_FILTER_SHAPES as readonly string[]).includes(value);
}

const SHAPE_FILTERS: readonly { id: FilterShape; label: string; sub: string }[] = [
  { id: 'all', label: 'Semua', sub: 'All Shapes' },
  { id: 'bulat', label: 'Bulat', sub: 'Round / Panto' },
  { id: 'kotak', label: 'Kotak', sub: 'Square / Browline' },
  { id: 'aviator', label: 'Aviator', sub: 'Navigator Metal' },
  { id: 'sunglasses', label: 'Sunglasses', sub: 'UV & Polarized' },
];

const FIT_FILTERS: readonly { id: FilterFitOrWeight; label: string }[] = [
  { id: 'all', label: 'Semua Ukuran' },
  { id: 'narrow', label: 'Narrow Fit' },
  { id: 'medium', label: 'Medium Fit' },
  { id: 'wide', label: 'Wide Fit' },
  { id: 'lightweight', label: 'Ringan ≤ 15g' },
];

const MIN_LENS_ADDON = Math.min(...upgradeLensPackages.map((pkg) => pkg.addonPrice));

function ShapeSilhouetteIcon({ shape }: { shape: FilterShape }) {
  switch (shape) {
    case 'bulat':
      return (
        <svg width="42" height="18" viewBox="0 0 42 18" fill="none" aria-hidden="true" className="shrink-0">
          <circle cx="12" cy="9" r="6.2" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="30" cy="9" r="6.2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M18.2 8.2C19.6 6.8 22.4 6.8 23.8 8.2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M2 8.2H5.8M36.2 8.2H40" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'kotak':
      return (
        <svg width="42" height="18" viewBox="0 0 42 18" fill="none" aria-hidden="true" className="shrink-0">
          <rect x="4" y="3.5" width="13.5" height="11" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
          <rect x="24.5" y="3.5" width="13.5" height="11" rx="2.5" stroke="currentColor" strokeWidth="1.5" />
          <path d="M17.5 7.5H24.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M1.5 7H4M38 7H40.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'aviator':
      return (
        <svg width="42" height="18" viewBox="0 0 42 18" fill="none" aria-hidden="true" className="shrink-0">
          <path d="M4.5 5.2C4.5 3.8 6 3.2 11.5 3.2C16.8 3.2 18 4.8 18 7.6C18 12.2 15.2 15 11 15C6.5 15 4.5 11.4 4.5 5.2Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M37.5 5.2C37.5 3.8 36 3.2 30.5 3.2C25.2 3.2 24 4.8 24 7.6C24 12.2 26.8 15 31 15C35.5 15 37.5 11.4 37.5 5.2Z" stroke="currentColor" strokeWidth="1.5" />
          <path d="M15.5 3.6H26.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M18 7.2Q21 5.8 24 7.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'sunglasses':
      return (
        <svg width="42" height="18" viewBox="0 0 42 18" fill="none" aria-hidden="true" className="shrink-0">
          <rect x="4" y="3.5" width="13.5" height="11" rx="2.8" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5" />
          <rect x="24.5" y="3.5" width="13.5" height="11" rx="2.8" fill="currentColor" fillOpacity="0.2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M17.5 7H24.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'all':
    default:
      return (
        <svg width="26" height="18" viewBox="0 0 26 18" fill="none" aria-hidden="true" className="shrink-0">
          <rect x="2" y="2" width="9" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
          <rect x="15" y="2" width="9" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
          <rect x="2" y="10" width="9" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
          <rect x="15" y="10" width="9" height="6" rx="1.2" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
  }
}

export default function CuratedCatalog({ frames }: CuratedCatalogProps) {
  const [activeShape, setActiveShape] = useState<FilterShape>('all');
  const [activeFitFilter, setActiveFitFilter] = useState<FilterFitOrWeight>('all');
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
      setActiveFitFilter('all');
      window.__pendingFaceShapeFilter = null;
    }

    if (isValidFilterShape(window.__pendingFrameShapeFilter)) {
      setActiveShape(window.__pendingFrameShapeFilter);
      setActiveFaceShape(null);
      setActiveFitFilter('all');
      window.__pendingFrameShapeFilter = null;
    }

    const handleFaceShapeFilter = (event: Event) => {
      const customEvent = event as CustomEvent<FilterFaceShapeDetail | undefined>;
      const faceShape = customEvent.detail?.faceShape;
      if (isValidFaceShape(faceShape)) {
        setActiveFaceShape(faceShape);
        setActiveShape('all');
        setActiveFitFilter('all');
      }
    };

    const handleFrameShapeFilter = (event: Event) => {
      const customEvent = event as CustomEvent<FilterFrameShapeDetail | undefined>;
      const shape = customEvent.detail?.shape;
      if (isValidFilterShape(shape)) {
        setActiveShape(shape);
        setActiveFaceShape(null);
        setActiveFitFilter('all');
      }
    };

    window.addEventListener('filter-by-face-shape', handleFaceShapeFilter);
    window.addEventListener('filter-by-frame-shape', handleFrameShapeFilter);
    return () => {
      window.removeEventListener('filter-by-face-shape', handleFaceShapeFilter);
      window.removeEventListener('filter-by-frame-shape', handleFrameShapeFilter);
    };
  }, []);

  const shapeCounts = useMemo(() => {
    const counts: Record<FilterShape, number> = {
      all: frames.length,
      bulat: 0,
      kotak: 0,
      aviator: 0,
      sunglasses: 0,
    };
    for (const f of frames) {
      counts[f.shape] += 1;
    }
    return counts;
  }, [frames]);

  const filteredFrames = useMemo(() => {
    return frames.filter((frame) => {
      const matchesShape = activeShape === 'all' || frame.shape === activeShape;
      const matchesFace =
        activeFaceShape === null || frame.recommendedFaces.includes(activeFaceShape);
      const matchesFit =
        activeFitFilter === 'all'
          ? true
          : activeFitFilter === 'lightweight'
            ? frame.dimensions.weightGrams <= 15
            : frame.fit === activeFitFilter;
      return matchesShape && matchesFace && matchesFit;
    });
  }, [frames, activeShape, activeFaceShape, activeFitFilter]);

  const handleVariantSelect = (frameId: string, variantId: string) => {
    setSelectedVariantByFrame((prev) => ({
      ...prev,
      [frameId]: variantId,
    }));
  };

  const handleOpenBooking = () => {
    window.dispatchEvent(new CustomEvent('open-booking-modal'));
  };

  const resetAllFilters = () => {
    setActiveShape('all');
    setActiveFitFilter('all');
    setActiveFaceShape(null);
  };

  return (
    <section id="koleksi" className="scroll-mt-20 bg-canvas py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Header Seksi (70% OWNDAYS Search by Shape) */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl space-y-2">
            <p className="eyebrow-label">SEARCH BY SHAPE &amp; FIT</p>
            <h2 className="font-sans text-2xl font-extrabold tracking-[-0.025em] text-primary md:text-[34px]">
              Cari Frame Berdasarkan Bentuk &amp; Ukuran
            </h2>
            <p className="text-[15px] leading-relaxed text-secondary">
              Pilih siluet bingkai, ukuran lebar, atau klik titik warna untuk melihat varian.
              Buka detail produk untuk menghitung harga total frame + lensa secara instan.
            </p>
          </div>

          <p className="price-tabular text-xs font-bold tracking-[0.06em] text-secondary uppercase">
            {filteredFrames.length} / {frames.length} MODEL DITAMPILKAN
          </p>
        </div>

        {/* ROW 1: OWNDAYS Iconic Wireframe Shape Cards */}
        <div
          role="tablist"
          aria-label="Filter bentuk frame"
          className="mt-8 grid max-w-full grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5"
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
                className={`flex min-h-[76px] cursor-pointer flex-col items-center justify-center gap-1.5 border px-3 py-3 text-center transition-colors ${
                  isActive
                    ? 'border-accent-primary bg-accent-primary text-white'
                    : 'border-border-subtle bg-pure text-primary hover:border-primary hover:bg-surface'
                }`}
              >
                <ShapeSilhouetteIcon shape={filter.id} />
                <div className="flex items-baseline gap-1.5">
                  <span className="text-xs font-bold tracking-[0.04em] uppercase">
                    {filter.label}
                  </span>
                  <span
                    className={`price-tabular text-[11px] ${
                      isActive ? 'text-white/75' : 'text-secondary'
                    }`}
                  >
                    ({shapeCounts[filter.id]})
                  </span>
                </div>
                <span
                  className={`hidden text-[10px] sm:block ${
                    isActive ? 'text-white/75' : 'text-secondary'
                  }`}
                >
                  {filter.sub}
                </span>
              </button>
            );
          })}
        </div>

        {/* ROW 2: OWNDAYS Quick Fit & Lightweight Air Filter Strip */}
        <div
          role="group"
          aria-label="Filter ukuran dan bobot frame"
          className="mt-4 flex max-w-full items-center gap-2 overflow-x-auto pb-2"
        >
          <span className="shrink-0 pr-1 text-[11px] font-bold tracking-[0.1em] text-secondary uppercase">
            Ukuran &amp; Bobot:
          </span>
          {FIT_FILTERS.map((item) => {
            const isActive = activeFitFilter === item.id;
            return (
              <button
                key={item.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFitFilter(item.id)}
                className={`inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  isActive
                    ? 'border-accent-primary bg-accent-primary text-white'
                    : 'border-border-subtle bg-pure text-primary hover:border-primary hover:bg-surface'
                }`}
              >
                {item.id === 'lightweight' && (
                  <Feather className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                )}
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* Banner Aktif Filter Bentuk Wajah */}
        {activeFaceShape && (
          <div
            role="status"
            aria-live="polite"
            className="mt-5 flex flex-wrap items-center justify-between gap-3 border border-primary/20 bg-surface px-4 py-3 text-sm text-primary"
          >
            <p>
              Menampilkan rekomendasi untuk wajah{' '}
              <strong className="font-bold text-primary">
                {FACE_SHAPE_LABELS[activeFaceShape]}
              </strong>
              {activeShape !== 'all' && (
                <span className="text-secondary"> · Bentuk {activeShape}</span>
              )}
            </p>

            <button
              type="button"
              onClick={resetAllFilters}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 border border-primary bg-pure px-4 py-1.5 text-xs font-bold tracking-[0.06em] text-primary uppercase transition-colors hover:bg-primary hover:text-white"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
              <span>Reset Filter</span>
            </button>
          </div>
        )}

        {/* Grid Katalog 3 Kolom (OWNDAYS Structured Specs × Saturdays Studio-to-Model Hover) */}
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
                  {/* Foto Produk 4:3 — Studio -> Model Lookbook saat Hover */}
                  <a
                    href={detailHref}
                    aria-label={`Lihat detail ${frame.brand} ${frame.modelName}`}
                    className="relative block aspect-[4/3] overflow-hidden bg-surface"
                  >
                    {frame.badge && (
                      <span className="absolute top-3 left-3 z-10 bg-primary px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] text-white uppercase">
                        {frame.badge}
                      </span>
                    )}

                    <img
                      src={activeVariant.frontImage}
                      alt={`${frame.brand} ${frame.modelName} warna ${activeVariant.name} foto studio`}
                      width="900"
                      height="675"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-opacity duration-400 group-hover:opacity-0"
                    />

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

                  {/* OWNDAYS Structured Spec & Simple Pricing Info */}
                  <div className="mt-4 flex flex-1 flex-col justify-between space-y-3">
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[11px] font-bold tracking-[0.14em] text-secondary uppercase">
                          {frame.brand}
                        </p>
                        <span className="price-tabular text-[11px] font-medium text-secondary">
                          {frame.dimensions.lensWidthMm}□{frame.dimensions.bridgeMm} ·{' '}
                          {frame.dimensions.weightGrams}g · {FIT_SHORT_LABELS[frame.fit]}
                        </span>
                      </div>

                      <h3 className="text-[17px] font-bold text-primary">
                        <a
                          href={detailHref}
                          className="transition-opacity hover:opacity-70"
                        >
                          {frame.modelName}
                        </a>
                      </h3>
                    </div>

                    {/* Color Swatches Interaktif (40x40px target sentuh) */}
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
                                className={`h-4 w-4 rounded-full border border-black/20 transition-transform ${
                                  isSelected
                                    ? 'scale-105 ring-1 ring-black ring-offset-2 ring-offset-pure'
                                    : 'hover:scale-110'
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>

                      <span className="truncate text-xs text-secondary">{activeVariant.name}</span>
                    </div>

                    {/* OWNDAYS Simple Pricing Display */}
                    <div className="flex items-end justify-between border-t border-border-subtle pt-3">
                      <div>
                        <p className="price-tabular text-[18px] font-extrabold text-primary">
                          {formatRupiah(frame.basePrice)}
                        </p>
                        <p className="price-tabular text-[11px] text-secondary">
                          Frame saja · +Lensa mulai {formatRupiah(MIN_LENS_ADDON)}
                        </p>
                      </div>

                      <a
                        href={detailHref}
                        className="inline-flex min-h-[36px] items-center gap-1 text-xs font-bold tracking-[0.06em] text-primary uppercase transition-opacity hover:opacity-65"
                      >
                        <span>Hitung Lensa</span>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.2} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-10 border border-border-subtle bg-surface px-6 py-12 text-center">
            <p className="text-base font-bold text-primary">
              Belum ada frame dengan kombinasi filter tersebut di etalase online.
            </p>
            <p className="mt-1.5 text-sm text-secondary">
              Coba tampilkan semua model atau kunjungi gerai {storeConfig.cityArea} untuk puluhan
              koleksi tambahan.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-5 inline-flex min-h-[44px] cursor-pointer items-center justify-center bg-accent-primary px-6 py-2.5 text-xs font-bold tracking-[0.1em] text-white uppercase transition-colors hover:bg-accent-hover"
            >
              Reset Semua Filter
            </button>
          </div>
        )}

        {/* Store Teaser Banner Kontras Hitam (20% Saturdays Try-In-Store Warmth × OWNDAYS Contrast) */}
        <div className="mt-16 bg-ink-dark p-7 text-white md:mt-20 md:p-11">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl space-y-2.5">
              <div className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.16em] text-neutral-300 uppercase">
                <Store className="h-4 w-4 text-white" strokeWidth={1.9} aria-hidden="true" />
                <span>TRY IN STORE · GERAI {storeConfig.cityArea}</span>
              </div>
              <h3 className="font-sans text-xl font-bold leading-snug text-white md:text-2xl">
                Ingin coba langsung puluhan koleksi frame lainnya di gerai?
              </h3>
              <p className="text-sm leading-relaxed text-neutral-300 md:text-[15px]">
                Katalog online kami sengaja dikurasi agar mudah dibandingkan. Kunjungi gerai untuk
                mencoba lebih banyak model narrow hingga wide fit, plus pemeriksaan mata gratis
                bersama optometris kami.
              </p>
            </div>

            <button
              type="button"
              onClick={handleOpenBooking}
              className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center justify-center gap-2 bg-pure px-6 py-3 text-xs font-bold tracking-[0.1em] text-primary uppercase transition-colors hover:bg-surface"
            >
              <span>Jadwalkan Kunjungan</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2.2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
