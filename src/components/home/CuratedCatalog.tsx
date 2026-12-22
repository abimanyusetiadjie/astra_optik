import { useEffect, useMemo, useState, type MouseEvent } from 'react';
import {
  ArrowRight,
  Check,
  Eye,
  Feather,
  MessageCircle,
  RotateCcw,
  Store,
  X,
} from 'lucide-react';
import { storeConfig } from '../../data/store';
import { lensPackages, upgradeLensPackages } from '../../data/lenses';
import { formatAddonRupiah, formatDimensions, formatRupiah } from '../../lib/format';
import { buildProductOrderUrl } from '../../lib/whatsapp';
import type { FaceShape, FrameFit, FrameProduct, FrameShape } from '../../types/optical';

type FilterShape = 'all' | FrameShape;
type FilterFitOrWeight = 'all' | FrameFit | 'lightweight';
type SortMode = 'ranking' | 'price-asc' | 'price-desc' | 'lightest';

interface CuratedCatalogProps {
  frames: FrameProduct[];
}

interface FilterFaceShapeDetail {
  faceShape?: FaceShape;
}

interface FilterFrameShapeDetail {
  shape?: FilterShape;
}

interface FilterFitDetail {
  fit?: FilterFitOrWeight;
}

declare global {
  interface Window {
    __pendingFaceShapeFilter?: FaceShape | null;
    __pendingFrameShapeFilter?: string | null;
    __pendingFitFilter?: string | null;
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
const VALID_FIT_FILTERS: readonly FilterFitOrWeight[] = ['all', 'narrow', 'medium', 'wide', 'lightweight'];

function isValidFaceShape(value: unknown): value is FaceShape {
  return typeof value === 'string' && (VALID_FACE_SHAPES as readonly string[]).includes(value);
}

function isValidFilterShape(value: unknown): value is FilterShape {
  return typeof value === 'string' && (VALID_FILTER_SHAPES as readonly string[]).includes(value);
}

function isValidFitFilter(value: unknown): value is FilterFitOrWeight {
  return typeof value === 'string' && (VALID_FIT_FILTERS as readonly string[]).includes(value);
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
  const [sortMode, setSortMode] = useState<SortMode>('ranking');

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

  // Quick View Interactive Modal State
  const [quickViewFrameId, setQuickViewFrameId] = useState<string | null>(null);
  const [quickViewPhotoIdx, setQuickViewPhotoIdx] = useState<number>(0);
  const [quickViewLensId, setQuickViewLensId] = useState<string>(
    lensPackages.find((l) => l.isDefault)?.id ?? lensPackages[0]?.id ?? 'frame-only'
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

    if (isValidFitFilter(window.__pendingFitFilter)) {
      setActiveFitFilter(window.__pendingFitFilter);
      setActiveShape('all');
      setActiveFaceShape(null);
      window.__pendingFitFilter = null;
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

    const handleFitFilter = (event: Event) => {
      const customEvent = event as CustomEvent<FilterFitDetail | undefined>;
      const fit = customEvent.detail?.fit;
      if (isValidFitFilter(fit)) {
        setActiveFitFilter(fit);
        setActiveShape('all');
        setActiveFaceShape(null);
      }
    };

    window.addEventListener('filter-by-face-shape', handleFaceShapeFilter);
    window.addEventListener('filter-by-frame-shape', handleFrameShapeFilter);
    window.addEventListener('filter-by-fit', handleFitFilter);
    return () => {
      window.removeEventListener('filter-by-face-shape', handleFaceShapeFilter);
      window.removeEventListener('filter-by-frame-shape', handleFrameShapeFilter);
      window.removeEventListener('filter-by-fit', handleFitFilter);
    };
  }, []);

  useEffect(() => {
    if (!quickViewFrameId) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickViewFrameId(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [quickViewFrameId]);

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
    const matching = frames.filter((frame) => {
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

    const sorted = [...matching];
    switch (sortMode) {
      case 'price-asc':
        sorted.sort((a, b) => a.basePrice - b.basePrice);
        break;
      case 'price-desc':
        sorted.sort((a, b) => b.basePrice - a.basePrice);
        break;
      case 'lightest':
        sorted.sort((a, b) => a.dimensions.weightGrams - b.dimensions.weightGrams);
        break;
      case 'ranking':
      default:
        sorted.sort((a, b) => a.featuredOrder - b.featuredOrder);
        break;
    }
    return sorted;
  }, [frames, activeShape, activeFaceShape, activeFitFilter, sortMode]);

  const handleVariantSelect = (frameId: string, variantId: string) => {
    setSelectedVariantByFrame((prev) => ({
      ...prev,
      [frameId]: variantId,
    }));
  };

  const handleOpenBooking = () => {
    window.dispatchEvent(new CustomEvent('open-booking-modal'));
  };

  const openQuickView = (frameId: string) => {
    setQuickViewFrameId(frameId);
    setQuickViewPhotoIdx(0);
    setQuickViewLensId(lensPackages.find((l) => l.isDefault)?.id ?? lensPackages[0]?.id ?? 'frame-only');
  };

  const resetAllFilters = () => {
    setActiveShape('all');
    setActiveFitFilter('all');
    setActiveFaceShape(null);
    setSortMode('ranking');
  };

  const quickViewFrame = frames.find((f) => f.id === quickViewFrameId) ?? null;
  const quickViewVariant = quickViewFrame
    ? quickViewFrame.variants.find((v) => v.id === selectedVariantByFrame[quickViewFrame.id]) ??
      quickViewFrame.variants[0]
    : null;
  const quickViewLens =
    lensPackages.find((l) => l.id === quickViewLensId) ?? lensPackages[0];
  const quickViewGallery = quickViewVariant
    ? [
        { label: 'Studio', src: quickViewVariant.frontImage, isModel: false },
        { label: 'Dipakai', src: quickViewVariant.angleImage, isModel: true },
        ...(quickViewVariant.detailImage
          ? [{ label: 'Detail', src: quickViewVariant.detailImage, isModel: false }]
          : []),
      ]
    : [];

  return (
    <section id="koleksi" className="scroll-mt-20 bg-canvas py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Header Seksi + Live Sort Selector */}
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-xl space-y-2">
            <p className="eyebrow-label">SEARCH BY SHAPE &amp; WEEKLY RANKING</p>
            <h2 className="font-sans text-2xl font-extrabold tracking-[-0.025em] text-primary md:text-[34px]">
              Cari Frame Berdasarkan Bentuk &amp; Ukuran
            </h2>
            <p className="text-[15px] leading-relaxed text-secondary">
              Filter berdasarkan siluet atau bobot ringan, arahkan kursor untuk tampilan dipakai
              model, atau klik <strong>Quick View</strong> untuk langsung hitung harga lensa.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="price-tabular text-xs font-bold tracking-[0.06em] text-secondary uppercase">
              {filteredFrames.length} / {frames.length} MODEL
            </span>
            <label className="inline-flex items-center gap-2 text-xs font-semibold text-primary">
              <span className="sr-only">Urutkan produk</span>
              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value as SortMode)}
                aria-label="Urutkan katalog frame"
                className="min-h-[40px] cursor-pointer border border-border-subtle bg-pure px-3 py-1.5 text-xs font-bold text-primary focus:border-primary focus:outline-none"
              >
                <option value="ranking">Urutkan: Ranking Populer</option>
                <option value="price-asc">Harga: Terendah</option>
                <option value="price-desc">Harga: Tertinggi</option>
                <option value="lightest">Bobot: Paling Ringan (g)</option>
              </select>
            </label>
          </div>
        </div>

        {/* ROW 1: OWNDAYS Wireframe Shape Selector */}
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

        {/* ROW 2: OWNDAYS Fit & Lightweight Air Filter Strip */}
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

        {/* Grid Katalog 3 Kolom + OWNDAYS Ranking + Quick View Overlay */}
        {filteredFrames.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-11 md:grid-cols-2 lg:grid-cols-3">
            {filteredFrames.map((frame) => {
              const activeVariantId = selectedVariantByFrame[frame.id] ?? frame.variants[0]?.id;
              const activeVariant =
                frame.variants.find((variant) => variant.id === activeVariantId) ??
                frame.variants[0];

              if (!activeVariant) return null;

              const detailHref = `/koleksi/${frame.slug}`;
              const rankLabel = frame.featuredOrder <= 3 ? `NO.0${frame.featuredOrder}` : null;

              return (
                <article key={frame.id} className="group flex flex-col">
                  {/* Foto Produk 4:3 — Studio -> Model Lookbook + Slide-up Quick View */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                    <a
                      href={detailHref}
                      aria-label={`Lihat detail ${frame.brand} ${frame.modelName}`}
                      className="block h-full w-full"
                    >
                      {/* Maksimal 1 Badge (Ranking atau Fitur) */}
                      {(rankLabel || frame.badge) && (
                        <span className="absolute top-3 left-3 z-10 bg-primary px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] text-white uppercase">
                          {frame.badge ?? rankLabel}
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
                        className="absolute inset-0 h-full w-full object-cover object-top opacity-0 transition-all duration-400 group-hover:scale-[1.03] group-hover:opacity-100"
                      />
                    </a>

                    {/* Slide-Up Quick View Trigger */}
                    <button
                      type="button"
                      onClick={() => openQuickView(frame.id)}
                      aria-label={`Pratinjau cepat ${frame.brand} ${frame.modelName}`}
                      className="absolute right-3 bottom-3 z-20 inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 bg-pure/95 px-3.5 py-2 text-[11px] font-bold tracking-[0.08em] text-primary uppercase shadow-md transition-all duration-200 hover:bg-primary hover:text-white lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100"
                    >
                      <Eye className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
                      <span>Quick View</span>
                    </button>
                  </div>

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
                        <a href={detailHref} className="transition-opacity hover:opacity-70">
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

        {/* Store Teaser Banner Kontras Hitam */}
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

      {/* ========== OWNDAYS LIVE QUICK-VIEW MODAL ========== */}
      {quickViewFrame && quickViewVariant && quickViewLens && (
        <div
          role="presentation"
          onClick={(e: MouseEvent<HTMLDivElement>) => {
            if (e.target === e.currentTarget) setQuickViewFrameId(null);
          }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-5"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Pratinjau cepat ${quickViewFrame.brand} ${quickViewFrame.modelName}`}
            className="relative grid max-h-[92dvh] w-full max-w-4xl grid-cols-1 overflow-y-auto bg-pure text-primary shadow-2xl md:grid-cols-12"
          >
            <button
              type="button"
              onClick={() => setQuickViewFrameId(null)}
              aria-label="Tutup pratinjau cepat"
              className="absolute top-3 right-3 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-border-subtle bg-pure text-primary transition-colors hover:bg-primary hover:text-white"
            >
              <X className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
            </button>

            {/* Gallery Side */}
            <div className="flex flex-col justify-between bg-surface p-5 md:col-span-6 md:p-6">
              <div className="aspect-[4/3] overflow-hidden bg-pure">
                <img
                  src={quickViewGallery[quickViewPhotoIdx]?.src ?? quickViewVariant.frontImage}
                  alt={`${quickViewFrame.brand} ${quickViewFrame.modelName} ${quickViewVariant.name}`}
                  width="900"
                  height="675"
                  className={`h-full w-full object-cover ${
                    quickViewGallery[quickViewPhotoIdx]?.isModel ? 'object-top' : 'object-center'
                  }`}
                />
              </div>

              <div className="mt-3 grid grid-cols-3 gap-2">
                {quickViewGallery.map((g, i) => (
                  <button
                    key={g.label}
                    type="button"
                    onClick={() => setQuickViewPhotoIdx(i)}
                    className={`cursor-pointer border py-2 text-[11px] font-bold tracking-[0.06em] uppercase transition-colors ${
                      quickViewPhotoIdx === i
                        ? 'border-primary bg-primary text-white'
                        : 'border-border-subtle bg-pure text-primary hover:border-primary'
                    }`}
                  >
                    {g.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Configurator Side */}
            <div className="flex flex-col justify-between space-y-5 p-6 md:col-span-6">
              <div className="space-y-4">
                <div>
                  <p className="eyebrow-label">{quickViewFrame.brand}</p>
                  <h3 className="mt-1 text-xl font-extrabold text-primary">
                    {quickViewFrame.modelName}
                  </h3>
                  <p className="price-tabular mt-1 text-xs text-secondary">
                    {formatDimensions(quickViewFrame.dimensions)} ·{' '}
                    {quickViewFrame.dimensions.weightGrams}g · {quickViewFrame.material}
                  </p>
                </div>

                {/* Color Swatch */}
                <div className="space-y-2">
                  <p className="text-xs font-bold text-primary">
                    Warna: <span className="font-normal text-secondary">{quickViewVariant.name}</span>
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {quickViewFrame.variants.map((v) => {
                      const active = v.id === quickViewVariant.id;
                      return (
                        <button
                          key={v.id}
                          type="button"
                          onClick={() => {
                            handleVariantSelect(quickViewFrame.id, v.id);
                            setQuickViewPhotoIdx(0);
                          }}
                          aria-label={`Pilih warna ${v.name}`}
                          className={`inline-flex min-h-[40px] cursor-pointer items-center gap-2 rounded-full border px-3 py-1 text-xs font-semibold ${
                            active
                              ? 'border-primary bg-pure text-primary ring-1 ring-primary'
                              : 'border-border-subtle bg-surface text-secondary hover:border-primary'
                          }`}
                        >
                          <span
                            style={{ backgroundColor: v.hex }}
                            className="h-3.5 w-3.5 rounded-full border border-black/20"
                          />
                          <span>{v.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Mini Lens Selector */}
                <div className="space-y-2">
                  <p className="text-xs font-bold text-primary uppercase tracking-[0.06em]">
                    Pilih Paket Lensa
                  </p>
                  <div className="space-y-1.5">
                    {lensPackages.map((pkg) => {
                      const selected = pkg.id === quickViewLens.id;
                      return (
                        <button
                          key={pkg.id}
                          type="button"
                          onClick={() => setQuickViewLensId(pkg.id)}
                          className={`flex min-h-[42px] w-full cursor-pointer items-center justify-between border px-3 py-2 text-left text-xs transition-colors ${
                            selected
                              ? 'border-primary bg-surface font-bold text-primary'
                              : 'border-border-subtle bg-pure text-secondary hover:border-primary/50 hover:text-primary'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span
                              className={`inline-flex h-4 w-4 items-center justify-center rounded-full border ${
                                selected ? 'border-primary bg-primary text-white' : 'border-border-subtle'
                              }`}
                            >
                              {selected && <Check className="h-2.5 w-2.5" strokeWidth={3} />}
                            </span>
                            <span>{pkg.name}</span>
                          </span>
                          <span className="price-tabular font-bold text-primary">
                            {formatAddonRupiah(pkg.addonPrice)}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Total + CTAs */}
              <div className="space-y-3 border-t border-border-subtle pt-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-xs font-bold tracking-[0.06em] text-secondary uppercase">
                    Estimasi Total
                  </span>
                  <span className="price-tabular text-2xl font-extrabold text-primary">
                    {formatRupiah(quickViewFrame.basePrice + quickViewLens.addonPrice)}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                  <a
                    href={buildProductOrderUrl({
                      frame: quickViewFrame,
                      variant: quickViewVariant,
                      lensPackage: quickViewLens,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center justify-center gap-2 bg-primary px-4 py-2.5 text-xs font-bold tracking-[0.08em] text-white uppercase transition-colors hover:bg-accent-hover"
                  >
                    <MessageCircle className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                    <span>Pesan via WA</span>
                  </a>

                  <a
                    href={`/koleksi/${quickViewFrame.slug}`}
                    className="inline-flex min-h-[46px] items-center justify-center border border-primary bg-pure px-4 py-2.5 text-xs font-bold tracking-[0.08em] text-primary uppercase transition-colors hover:bg-surface"
                  >
                    Detail Lengkap →
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
