import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, Eye, MessageCircle, RotateCcw, X } from 'lucide-react';
import { faceShapeGuides } from '../../data/content';
import { lensPackages } from '../../data/lenses';
import { storeConfig } from '../../data/store';
import { formatDimensions, formatRupiah } from '../../lib/format';
import { buildProductOrderUrl } from '../../lib/whatsapp';
import type { FaceShape, FrameFit, FrameProduct, FrameShape } from '../../types/optical';

interface OwndaysSearchMatrixProps {
  frames: FrameProduct[];
}

type SearchTab = 'frames' | 'users' | 'materials' | 'colors';
type ShapeFilter = 'all' | FrameShape;
type FitFilter = 'all' | FrameFit | 'lightweight';
type MaterialFilter = 'all' | 'acetate' | 'titanium' | 'ultem' | 'metal';
type ColorFilter = 'all' | 'black' | 'brown' | 'gold' | 'grey' | 'navy' | 'sage' | 'rose';
type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'lightest';

const SEARCH_TABS: readonly { id: SearchTab; label: string; mobileLabel: string }[] = [
  { id: 'frames', label: 'Tipe', mobileLabel: 'Tipe' },
  { id: 'users', label: 'Ukuran & Wajah', mobileLabel: 'Ukuran' },
  { id: 'materials', label: 'Bahan', mobileLabel: 'Bahan' },
  { id: 'colors', label: 'Warna', mobileLabel: 'Warna' },
];

const SHAPE_OPTIONS: readonly { id: ShapeFilter; label: string; sub: string }[] = [
  { id: 'all', label: 'Semua', sub: 'Seluruh koleksi' },
  { id: 'kotak', label: 'Kotak', sub: 'Kesan tajam' },
  { id: 'bulat', label: 'Bundar', sub: 'Kesan lembut' },
  { id: 'aviator', label: 'Aviator', sub: 'Kesan modern' },
  { id: 'sunglasses', label: 'Sunglasses', sub: 'Proteksi UV' },
];

const FIT_OPTIONS: readonly { id: FitFilter; label: string; sub: string }[] = [
  { id: 'all', label: 'Semua Ukuran', sub: 'Seluruh dimensi' },
  { id: 'narrow', label: 'Narrow Fit', sub: 'Wajah ramping (≤48 mm)' },
  { id: 'medium', label: 'Medium Fit', sub: 'Proporsi standar (49–52 mm)' },
  { id: 'wide', label: 'Wide Fit', sub: 'Pelipis lega (≥53 mm)' },
  { id: 'lightweight', label: 'Ultra-Ringan ≤15g', sub: 'Titanium & Ultem' },
];

const MATERIAL_OPTIONS: readonly { id: MaterialFilter; label: string; sub: string }[] = [
  { id: 'acetate', label: 'Plastik / Acetate', sub: 'Kaya variasi warna' },
  { id: 'titanium', label: 'Titanium', sub: 'Ultra-ringan & anti alergi' },
  { id: 'ultem', label: 'Resin / Ultem', sub: 'Bahan ringan & tahan lama' },
  { id: 'metal', label: 'Logam / Stainless', sub: 'Tahan karat & ramping' },
];

const COLOR_OPTIONS: readonly { id: ColorFilter; label: string; hex: string }[] = [
  { id: 'black', label: 'Hitam', hex: '#1C1B1A' },
  { id: 'brown', label: 'Tortoise / Cokelat', hex: '#5B3A24' },
  { id: 'gold', label: 'Gold / Bronze', hex: '#B79A6B' },
  { id: 'grey', label: 'Gunmetal / Abu', hex: '#63686E' },
  { id: 'navy', label: 'Navy', hex: '#253449' },
  { id: 'sage', label: 'Sage Crystal', hex: '#7E8C7D' },
  { id: 'rose', label: 'Rose Gold', hex: '#C49A87' },
];

const FACE_LABELS: Record<FaceShape, string> = {
  bulat: 'Wajah Bulat',
  oval: 'Wajah Oval',
  kotak: 'Wajah Kotak',
  hati: 'Wajah Hati',
};

function matchesMaterial(frame: FrameProduct, mat: MaterialFilter): boolean {
  if (mat === 'all') return true;
  const m = frame.material.toLowerCase();
  if (mat === 'acetate') return m.includes('acetate');
  if (mat === 'titanium') return m.includes('titanium');
  if (mat === 'ultem') return m.includes('ultem') || m.includes('polymer');
  if (mat === 'metal') return m.includes('steel') || m.includes('metal') || m.includes('titanium');
  return true;
}

function matchesColor(frame: FrameProduct, color: ColorFilter): boolean {
  if (color === 'all') return true;
  return frame.variants.some((v) => {
    const n = `${v.id} ${v.name}`.toLowerCase();
    if (color === 'black') return n.includes('black') || n.includes('ebony') || n.includes('charcoal');
    if (color === 'brown') return n.includes('tortoise') || n.includes('havana') || n.includes('bronze');
    if (color === 'gold') return n.includes('gold') || n.includes('bronze');
    if (color === 'grey') return n.includes('grey') || n.includes('gunmetal') || n.includes('silver') || n.includes('smoke');
    if (color === 'navy') return n.includes('navy');
    if (color === 'sage') return n.includes('sage');
    if (color === 'rose') return n.includes('rose');
    return false;
  });
}

function FrameSilhouetteSvg({ shape }: { shape: ShapeFilter }) {
  const common = {
    width: 44,
    height: 18,
    viewBox: '0 0 44 18',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    'aria-hidden': true as const,
  };

  switch (shape) {
    case 'bulat':
      return (
        <svg {...common}>
          <circle cx="12" cy="9" r="6.5" />
          <circle cx="32" cy="9" r="6.5" />
          <path d="M18.5 8.5Q22 6 25.5 8.5" strokeLinecap="round" />
          <path d="M2 8.5H5.5M38.5 8.5H42" strokeLinecap="round" />
        </svg>
      );
    case 'kotak':
      return (
        <svg {...common}>
          <rect x="5" y="3" width="13.5" height="12" rx="2" />
          <rect x="25.5" y="3" width="13.5" height="12" rx="2" />
          <path d="M18.5 7.5H25.5" strokeLinecap="round" />
          <path d="M2 7.5H5M39 7.5H42" strokeLinecap="round" />
        </svg>
      );
    case 'aviator':
      return (
        <svg {...common}>
          <path d="M5 4.5H19L17.8 12.5C17.2 14.8 14.5 16 11.8 16C8.5 16 5.8 13.8 5.2 11L5 4.5Z" />
          <path d="M25 4.5H39L38.8 11C38.2 13.8 35.5 16 32.2 16C29.5 16 26.8 14.8 26.2 12.5L25 4.5Z" />
          <path d="M18.5 4.5H25.5M19 7.8H25" strokeLinecap="round" />
        </svg>
      );
    case 'sunglasses':
      return (
        <svg {...common}>
          <rect x="5" y="3" width="13.5" height="12" rx="2.5" fill="currentColor" fillOpacity="0.16" />
          <rect x="25.5" y="3" width="13.5" height="12" rx="2.5" fill="currentColor" fillOpacity="0.16" />
          <path d="M18.5 7.5H25.5M2 7.5H5M39 7.5H42" strokeLinecap="round" />
        </svg>
      );
    default:
      return (
        <svg {...common}>
          <rect x="5" y="3.5" width="13.5" height="11" rx="5.5" />
          <rect x="25.5" y="3.5" width="13.5" height="11" rx="5.5" />
          <path d="M18.5 8.5H25.5" strokeLinecap="round" />
        </svg>
      );
  }
}

function FaceContourSvg({ shape }: { shape: FaceShape }) {
  const common = {
    width: 30,
    height: 36,
    viewBox: '0 0 36 44',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.5,
    'aria-hidden': true as const,
  };
  switch (shape) {
    case 'bulat':
      return (
        <svg {...common}>
          <ellipse cx="18" cy="22" rx="13" ry="14" />
        </svg>
      );
    case 'oval':
      return (
        <svg {...common}>
          <ellipse cx="18" cy="22" rx="11" ry="16" />
        </svg>
      );
    case 'kotak':
      return (
        <svg {...common}>
          <rect x="6" y="7" width="24" height="30" rx="5" />
        </svg>
      );
    case 'hati':
      return (
        <svg {...common}>
          <path d="M7 16C7 9.5 12 7 18 7C24 7 29 9.5 29 16C29 24.5 23 33.5 18 37C13 33.5 7 24.5 7 16Z" />
        </svg>
      );
  }
}

export default function OwndaysSearchMatrix({ frames }: OwndaysSearchMatrixProps) {
  const [activeTab, setActiveTab] = useState<SearchTab>('frames');
  const [activeShape, setActiveShape] = useState<ShapeFilter>('all');
  const [activeFit, setActiveFit] = useState<FitFilter>('all');
  const [activeFace, setActiveFace] = useState<FaceShape | null>(null);
  const [activeMaterial, setActiveMaterial] = useState<MaterialFilter>('all');
  const [activeColor, setActiveColor] = useState<ColorFilter>('all');
  const [activeBrand, setActiveBrand] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [quickViewFrameId, setQuickViewFrameId] = useState<string | null>(null);

  const [selectedVariantByFrame, setSelectedVariantByFrame] = useState<Record<string, string>>(
    () => {
      const initial: Record<string, string> = {};
      for (const frame of frames) {
        const firstAvailable = frame.variants.find((v) => v.inStock) ?? frame.variants[0];
        if (firstAvailable) initial[frame.id] = firstAvailable.id;
      }
      return initial;
    }
  );

  // Sync cross-section & header navigation events
  useEffect(() => {
    const win = window as Window & {
      __pendingFaceShapeFilter?: FaceShape | null;
      __pendingFrameShapeFilter?: string | null;
      __pendingFitFilter?: string | null;
      __pendingBrandFilter?: string | null;
      __pendingSearchTab?: string | null;
    };

    const applyShape = (shape: string | null | undefined) => {
      if (
        shape === 'all' ||
        shape === 'bulat' ||
        shape === 'kotak' ||
        shape === 'aviator' ||
        shape === 'sunglasses'
      ) {
        setActiveTab('frames');
        setActiveShape(shape);
        setActiveFace(null);
        setActiveBrand(null);
      }
    };

    const applyFit = (fit: string | null | undefined) => {
      if (
        fit === 'all' ||
        fit === 'narrow' ||
        fit === 'medium' ||
        fit === 'wide' ||
        fit === 'lightweight'
      ) {
        setActiveTab('users');
        setActiveFit(fit);
        setActiveBrand(null);
      }
    };

    const applyTab = (tab: string | null | undefined) => {
      if (tab === 'frames' || tab === 'users' || tab === 'materials' || tab === 'colors') {
        setActiveTab(tab);
      }
    };

    if (win.__pendingFaceShapeFilter) {
      setActiveTab('users');
      setActiveFace(win.__pendingFaceShapeFilter);
      win.__pendingFaceShapeFilter = null;
    }
    if (win.__pendingFrameShapeFilter) {
      applyShape(win.__pendingFrameShapeFilter);
      win.__pendingFrameShapeFilter = null;
    }
    if (win.__pendingFitFilter) {
      applyFit(win.__pendingFitFilter);
      win.__pendingFitFilter = null;
    }
    if (win.__pendingBrandFilter) {
      setActiveBrand(win.__pendingBrandFilter);
      win.__pendingBrandFilter = null;
    }
    if (win.__pendingSearchTab) {
      applyTab(win.__pendingSearchTab);
      win.__pendingSearchTab = null;
    }

    const onFace = (e: Event) => {
      const s = (e as CustomEvent<{ faceShape?: FaceShape }>).detail?.faceShape;
      if (s === 'bulat' || s === 'oval' || s === 'kotak' || s === 'hati') {
        setActiveTab('users');
        setActiveFace(s);
      }
    };
    const onShape = (e: Event) => {
      applyShape((e as CustomEvent<{ shape?: string }>).detail?.shape);
    };
    const onFit = (e: Event) => {
      applyFit((e as CustomEvent<{ fit?: string }>).detail?.fit);
    };
    const onBrand = (e: Event) => {
      const b = (e as CustomEvent<{ brand?: string }>).detail?.brand;
      if (b) {
        setActiveShape('all');
        setActiveFit('all');
        setActiveFace(null);
        setActiveMaterial('all');
        setActiveColor('all');
        setActiveBrand(b);
      }
    };
    const onTab = (e: Event) => {
      applyTab((e as CustomEvent<{ tab?: string }>).detail?.tab);
    };

    window.addEventListener('filter-by-face-shape', onFace);
    window.addEventListener('filter-by-frame-shape', onShape);
    window.addEventListener('filter-by-fit', onFit);
    window.addEventListener('filter-by-brand', onBrand);
    window.addEventListener('open-search-tab', onTab);

    return () => {
      window.removeEventListener('filter-by-face-shape', onFace);
      window.removeEventListener('filter-by-frame-shape', onShape);
      window.removeEventListener('filter-by-fit', onFit);
      window.removeEventListener('filter-by-brand', onBrand);
      window.removeEventListener('open-search-tab', onTab);
    };
  }, []);

  // Lock body scroll on Quick View modal
  useEffect(() => {
    if (!quickViewFrameId) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setQuickViewFrameId(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [quickViewFrameId]);

  const hasAnyFilter =
    activeShape !== 'all' ||
    activeFit !== 'all' ||
    activeFace !== null ||
    activeMaterial !== 'all' ||
    activeColor !== 'all' ||
    activeBrand !== null;

  const resetAllFilters = () => {
    setActiveShape('all');
    setActiveFit('all');
    setActiveFace(null);
    setActiveMaterial('all');
    setActiveColor('all');
    setActiveBrand(null);
    setSortBy('featured');
  };

  const filteredFrames = useMemo(() => {
    const list = frames.filter((frame) => {
      if (activeShape !== 'all' && frame.shape !== activeShape) return false;
      if (activeFace && !frame.recommendedFaces.includes(activeFace)) return false;
      if (activeFit === 'lightweight' && frame.dimensions.weightGrams > 15) return false;
      if (
        activeFit !== 'all' &&
        activeFit !== 'lightweight' &&
        frame.fit !== activeFit
      ) {
        return false;
      }
      if (!matchesMaterial(frame, activeMaterial)) return false;
      if (!matchesColor(frame, activeColor)) return false;
      if (activeBrand && frame.brand.toLowerCase() !== activeBrand.toLowerCase()) return false;
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.basePrice - b.basePrice);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.basePrice - a.basePrice);
    if (sortBy === 'lightest') {
      return [...list].sort((a, b) => a.dimensions.weightGrams - b.dimensions.weightGrams);
    }
    return list;
  }, [frames, activeShape, activeFit, activeFace, activeMaterial, activeColor, activeBrand, sortBy]);

  const quickViewFrame = quickViewFrameId
    ? frames.find((f) => f.id === quickViewFrameId) ?? null
    : null;
  const quickViewVariant = quickViewFrame
    ? quickViewFrame.variants.find((v) => v.id === selectedVariantByFrame[quickViewFrame.id]) ??
      quickViewFrame.variants[0]
    : null;
  const defaultLens = lensPackages.find((l) => l.isDefault) ?? lensPackages[0];

  return (
    <section
      id="search-frame"
      aria-labelledby="search-frame-heading"
      className="relative scroll-mt-20 border-t border-border-subtle bg-canvas py-16 md:py-24"
    >
      {/* Alias anchor for existing /#koleksi links */}
      <span id="koleksi" aria-hidden="true" className="absolute -top-20 left-0" />

      <div className="mx-auto max-w-[1152px] px-5 md:px-8">
        <h2
          id="search-frame-heading"
          className="ow-section-title text-center text-[24px] md:text-[30px]"
        >
          Mencari kacamata
        </h2>

        {/* 4-Column Single-Row Bordered Search Tab Matrix on Both Mobile & Desktop */}
        <div
          role="tablist"
          aria-label="Filter katalog berdasarkan tipe, ukuran, bahan, atau warna"
          className="mt-7 grid grid-cols-4 border-t border-l border-[#999999] sm:mt-8 md:mt-10"
        >
          {SEARCH_TABS.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={`relative min-h-[46px] cursor-pointer border-r border-b border-[#999999] px-1.5 py-2.5 text-center text-[12px] transition-colors sm:min-h-[48px] sm:px-3 sm:py-3 sm:text-[13px] ${
                  isActive
                    ? 'bg-pure font-medium text-primary after:absolute after:inset-x-0 after:bottom-0 after:h-[3px] after:bg-primary'
                    : 'bg-surface-alt font-normal text-muted hover:text-primary'
                }`}
              >
                <span className="sm:hidden">{tab.mobileLabel}</span>
                <span className="hidden sm:inline">{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Panel Content Area */}
        <div className="border-x border-b border-border-subtle bg-pure px-3.5 py-5 sm:px-6 sm:py-6 md:py-8">
          {/* TAB 1: TIPE */}
          {activeTab === 'frames' && (
            <div
              role="group"
              aria-label="Pilih tipe bentuk bingkai"
              className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-5"
            >
              {SHAPE_OPTIONS.map((opt) => {
                const isSelected = activeShape === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setActiveShape(opt.id)}
                    className={`flex min-h-[68px] cursor-pointer flex-col items-start justify-center gap-1.5 border px-3 py-2.5 text-left transition-all sm:flex-row sm:items-center sm:justify-start sm:gap-3 sm:px-3.5 sm:py-3 ${
                      isSelected
                        ? 'border-primary bg-surface text-primary'
                        : 'border-border-subtle bg-pure text-primary hover:border-primary/60 hover:bg-surface-alt'
                    }`}
                  >
                    <span className="shrink-0 text-primary">
                      <FrameSilhouetteSvg shape={opt.id} />
                    </span>
                    <span className="min-w-0 w-full">
                      <span className="block truncate text-[12.5px] font-medium text-primary sm:text-[13px]">
                        {opt.label}
                      </span>
                      <span className="block truncate text-[10.5px] text-secondary sm:text-[11px]">{opt.sub}</span>
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* TAB 2: UKURAN & WAJAH */}
          {activeTab === 'users' && (
            <div className="space-y-6">
              <div>
                <p className="mb-3 text-[11px] font-medium tracking-[0.1em] text-muted uppercase">
                  Ukuran Lebar &amp; Bobot Bingkai
                </p>
                <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5">
                  {FIT_OPTIONS.map((opt) => {
                    const isSelected = activeFit === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() => setActiveFit(opt.id)}
                        className={`min-h-[56px] cursor-pointer border px-3.5 py-2.5 text-left transition-colors ${
                          isSelected
                            ? 'border-primary bg-primary text-white'
                            : 'border-border-subtle bg-pure text-primary hover:border-primary'
                        }`}
                      >
                        <span className="block text-[13px] font-medium">{opt.label}</span>
                        <span
                          className={`block text-[11px] ${
                            isSelected ? 'text-white/80' : 'text-secondary'
                          }`}
                        >
                          {opt.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="border-t border-border-subtle pt-5">
                <p className="mb-3 text-[11px] font-medium tracking-[0.1em] text-muted uppercase">
                  Rekomendasi Berdasarkan Bentuk Wajah
                </p>
                <div className="grid grid-cols-2 gap-2.5 lg:grid-cols-4">
                  {faceShapeGuides.map((guide) => {
                    const isSelected = activeFace === guide.shape;
                    return (
                      <button
                        key={guide.shape}
                        type="button"
                        aria-pressed={isSelected}
                        onClick={() =>
                          setActiveFace((curr) => (curr === guide.shape ? null : guide.shape))
                        }
                        className={`flex min-h-[68px] cursor-pointer items-center gap-3 border px-3.5 py-3 text-left transition-colors ${
                          isSelected
                            ? 'border-primary bg-surface text-primary'
                            : 'border-border-subtle bg-pure text-primary hover:border-primary/60 hover:bg-surface-alt'
                        }`}
                      >
                        <span className="shrink-0 text-primary">
                          <FaceContourSvg shape={guide.shape} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[13px] font-medium text-primary">
                            {guide.label}
                          </span>
                          <span className="line-clamp-1 block text-[11px] text-secondary">
                            {guide.recommendedLabels.slice(0, 2).join(', ')}
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: BAHAN (Exact OWNDAYS Material Tiles) */}
          {activeTab === 'materials' && (
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
              {MATERIAL_OPTIONS.map((mat) => {
                const isSelected = activeMaterial === mat.id;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() =>
                      setActiveMaterial((curr) => (curr === mat.id ? 'all' : mat.id))
                    }
                    className={`min-h-[68px] cursor-pointer border px-4 py-3.5 text-left transition-colors ${
                      isSelected
                        ? 'border-primary bg-primary text-white'
                        : 'border-border-subtle bg-pure text-primary hover:border-primary hover:bg-surface-alt'
                    }`}
                  >
                    <span className="block text-[13.5px] font-medium">{mat.label}</span>
                    <span
                      className={`mt-0.5 block text-[11.5px] ${
                        isSelected ? 'text-white/80' : 'text-secondary'
                      }`}
                    >
                      {mat.sub}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {/* TAB 4: WARNA (Exact OWNDAYS Color Circle Grid) */}
          {activeTab === 'colors' && (
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
              {COLOR_OPTIONS.map((col) => {
                const isSelected = activeColor === col.id;
                return (
                  <button
                    key={col.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() =>
                      setActiveColor((curr) => (curr === col.id ? 'all' : col.id))
                    }
                    className={`flex min-h-[64px] cursor-pointer flex-col items-center justify-center gap-2 border px-2 py-3 text-center transition-colors ${
                      isSelected
                        ? 'border-primary bg-surface'
                        : 'border-border-subtle bg-pure hover:border-primary/60'
                    }`}
                  >
                    <span
                      style={{ backgroundColor: col.hex }}
                      className={`h-6 w-6 rounded-full border border-black/20 ${
                        isSelected ? 'ring-2 ring-primary ring-offset-2 ring-offset-surface' : ''
                      }`}
                    />
                    <span className="text-[11.5px] font-medium text-primary">{col.label}</span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Result Summary, Active Filter Chips & Sort Controls */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-b border-border-subtle pb-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-2 text-xs text-secondary">
            <span>
              Menampilkan{' '}
              <strong className="price-tabular font-semibold text-primary">
                {filteredFrames.length}
              </strong>{' '}
              dari {frames.length} model kurasi
            </span>

            {activeBrand && (
              <span className="inline-flex items-center gap-1 rounded-full bg-primary px-2.5 py-1 text-[11px] font-medium text-white">
                Brand: {activeBrand}
              </span>
            )}
            {activeFace && (
              <span className="inline-flex items-center gap-1 rounded-full bg-surface px-2.5 py-1 text-[11px] font-medium text-primary">
                {FACE_LABELS[activeFace]}
              </span>
            )}
            {hasAnyFilter && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 text-xs font-medium text-primary underline underline-offset-4 hover:opacity-70"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="ow-catalog-sort" className="text-xs text-secondary">
              Urutkan:
            </label>
            <select
              id="ow-catalog-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="min-h-[40px] cursor-pointer border border-border-subtle bg-pure px-3 py-1.5 text-xs font-medium text-primary focus:border-primary focus:outline-none"
            >
              <option value="featured">Paling Populer</option>
              <option value="price-asc">Harga Terendah</option>
              <option value="price-desc">Harga Tertinggi</option>
              <option value="lightest">Bobot Paling Ringan</option>
            </select>
          </div>
        </div>

        {/* Live Filtered Product Grid (3 Columns Desktop / 2 Columns Tablet / 1 Column Mobile) */}
        {filteredFrames.length === 0 ? (
          <div className="mt-8 border border-border-subtle bg-surface-alt px-6 py-12 text-center">
            <p className="text-[15px] font-medium text-primary">
              Belum ada model yang cocok dengan kombinasi filter tersebut.
            </p>
            <p className="mt-1.5 text-xs text-secondary">
              Puluhan model lain tersedia langsung di gerai {storeConfig.cityArea}, atau reset filter untuk melihat seluruh katalog online.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="ow-btn-pill mt-5 cursor-pointer"
            >
              Tampilkan Semua Model
            </button>
          </div>
        ) : (
          <div className="mt-7 grid grid-cols-2 gap-x-3.5 gap-y-7 sm:mt-8 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3">
            {(hasAnyFilter ? filteredFrames : filteredFrames.slice(0, 6)).map((frame) => {
              const activeVariantId = selectedVariantByFrame[frame.id] ?? frame.variants[0]?.id;
              const activeVariant =
                frame.variants.find((v) => v.id === activeVariantId) ?? frame.variants[0];
              if (!activeVariant) return null;

              return (
                <article key={frame.id} className="group flex flex-col">
                  {/* Product Studio + Model Hover Container */}
                  <div className="relative aspect-[4/3] overflow-hidden bg-surface-alt">
                    {frame.badge && (
                      <span className="absolute top-2 left-2 z-10 bg-primary px-2 py-0.5 text-[9px] font-medium tracking-[0.08em] text-white uppercase sm:top-3 sm:left-3 sm:px-2.5 sm:py-1 sm:text-[10px]">
                        {frame.badge}
                      </span>
                    )}

                    <a
                      href={`/koleksi/${frame.slug}`}
                      aria-label={`Lihat detail ${frame.brand} ${frame.modelName}`}
                      className="block h-full w-full"
                    >
                      <img
                        src={activeVariant.frontImage}
                        alt={`${frame.brand} ${frame.modelName} warna ${activeVariant.name} tampak depan`}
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

                    <button
                      type="button"
                      onClick={() => setQuickViewFrameId(frame.id)}
                      aria-label={`Pratinjau cepat ${frame.brand} ${frame.modelName}`}
                      className="absolute right-2 bottom-2 z-20 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-pure/95 text-primary shadow-sm transition-all hover:border-primary hover:bg-primary hover:text-white sm:right-3 sm:bottom-3 sm:h-auto sm:min-h-[40px] sm:w-auto sm:gap-1.5 sm:px-3.5 sm:py-1.5 sm:text-[11px] sm:font-medium md:opacity-0 md:group-hover:opacity-100 md:focus:opacity-100"
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                      <span className="hidden sm:inline">Lihat Cepat</span>
                    </button>
                  </div>

                  {/* Product Card Meta */}
                  <div className="mt-3 flex flex-1 flex-col justify-between space-y-2 sm:mt-4 sm:space-y-3">
                    <div className="space-y-1.5 sm:space-y-2">
                      <div className="flex items-center justify-between gap-1.5 sm:gap-2">
                        <p className="truncate text-[10px] font-medium tracking-[0.1em] text-muted uppercase sm:text-[11px] sm:tracking-[0.12em]">
                          {frame.brand}
                        </p>
                        <span className="price-tabular hidden text-[11px] text-secondary sm:inline">
                          {frame.dimensions.lensWidthMm}□{frame.dimensions.bridgeMm} ·{' '}
                          {frame.dimensions.weightGrams}g
                        </span>
                      </div>

                      <h3 className="line-clamp-2 text-[13px] font-medium leading-snug text-primary sm:line-clamp-1 sm:text-[15px]">
                        <a
                          href={`/koleksi/${frame.slug}`}
                          className="transition-opacity hover:opacity-65"
                        >
                          {frame.modelName}
                        </a>
                      </h3>

                      {/* Color Swatch Selector */}
                      <div className="flex items-center justify-between gap-1 sm:gap-2">
                        <div
                          role="group"
                          aria-label={`Varian warna ${frame.brand} ${frame.modelName}`}
                          className="-ml-1.5 flex items-center"
                        >
                          {frame.variants.map((variant) => {
                            const isSelected = variant.id === activeVariant.id;
                            return (
                              <button
                                key={variant.id}
                                type="button"
                                onClick={() =>
                                  setSelectedVariantByFrame((prev) => ({
                                    ...prev,
                                    [frame.id]: variant.id,
                                  }))
                                }
                                aria-label={`Pilih warna ${variant.name}`}
                                aria-pressed={isSelected}
                                className="inline-flex h-10 w-8 cursor-pointer items-center justify-center rounded-full sm:w-9"
                              >
                                <span
                                  style={{ backgroundColor: variant.hex }}
                                  className={`block h-3 w-3 rounded-full border border-black/20 sm:h-3.5 sm:w-3.5 ${
                                    isSelected
                                      ? 'ring-2 ring-primary ring-offset-2 ring-offset-pure'
                                      : ''
                                  }`}
                                />
                              </button>
                            );
                          })}
                        </div>
                        <span className="hidden truncate text-[11px] text-secondary sm:inline">
                          {activeVariant.name}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-baseline justify-between border-t border-border-subtle pt-2.5 sm:pt-3">
                      <div className="min-w-0">
                        <span className="price-tabular block text-[14px] font-semibold text-primary sm:inline sm:text-[16px]">
                          {formatRupiah(frame.basePrice)}
                        </span>
                        <span className="hidden text-[11px] text-secondary sm:ml-1.5 sm:inline">
                          Frame saja
                        </span>
                      </div>
                      <a
                        href={`/koleksi/${frame.slug}`}
                        className="inline-flex min-h-[36px] shrink-0 items-center gap-0.5 text-[11px] font-medium text-primary hover:underline underline-offset-4 sm:gap-1 sm:text-xs"
                      >
                        <span>Detail</span>
                        <span aria-hidden="true">›</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Store Teaser + Dedicated Catalog Link */}
        <div className="mt-12 flex flex-col items-center gap-4 border-t border-border-subtle pt-10 text-center">
          <p className="max-w-xl text-sm leading-relaxed text-secondary">
            Menampilkan kurasi utama dari {frames.length} model online. Jelajahi seluruh katalog
            (termasuk seri ekonomis mulai Rp490.000) atau jadwalkan kunjungan ke gerai{' '}
            {storeConfig.brandName} ({storeConfig.cityArea}).
          </p>
          <div className="flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row">
            <a href="/kacamata" className="ow-btn-pill w-full sm:w-auto sm:min-w-[240px]">
              <span>Lihat Semua {frames.length} Koleksi</span>
              <span aria-hidden="true">›</span>
            </a>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new CustomEvent('open-booking-modal'))}
              className="ow-btn-pill-outline w-full cursor-pointer sm:w-auto"
            >
              <span>Jadwalkan Kunjungan Gerai</span>
            </button>
          </div>
        </div>
      </div>

      {/* Quick View Modal */}
      {quickViewFrame && quickViewVariant && defaultLens && (
        <div
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setQuickViewFrameId(null);
          }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 sm:items-center sm:p-5"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Pratinjau cepat ${quickViewFrame.brand} ${quickViewFrame.modelName}`}
            className="relative max-h-[92dvh] w-full max-w-2xl overflow-y-auto border border-border-subtle bg-pure p-6 shadow-2xl sm:p-8"
          >
            <button
              type="button"
              onClick={() => setQuickViewFrameId(null)}
              aria-label="Tutup pratinjau produk"
              className="absolute top-4 right-4 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border-subtle text-secondary transition-colors hover:bg-surface hover:text-primary"
            >
              <X className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
            </button>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-12">
              <div className="sm:col-span-6">
                <div className="aspect-[4/3] overflow-hidden bg-surface-alt">
                  <img
                    src={quickViewVariant.frontImage}
                    alt={`${quickViewFrame.brand} ${quickViewFrame.modelName} warna ${quickViewVariant.name}`}
                    width="600"
                    height="450"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <p className="price-tabular mt-2.5 text-center text-xs text-secondary">
                  {formatDimensions(quickViewFrame.dimensions)} · {quickViewFrame.dimensions.weightGrams}g ·{' '}
                  {quickViewFrame.material}
                </p>
              </div>

              <div className="flex flex-col justify-between space-y-4 sm:col-span-6">
                <div className="space-y-2 pr-8">
                  <p className="text-[11px] font-medium tracking-[0.12em] text-muted uppercase">
                    {quickViewFrame.brand}
                  </p>
                  <h3 className="text-xl font-medium text-primary">{quickViewFrame.modelName}</h3>
                  <p className="price-tabular text-lg font-semibold text-primary">
                    {formatRupiah(quickViewFrame.basePrice)}
                  </p>
                  <p className="text-xs leading-relaxed text-secondary">
                    {quickViewFrame.shortDescription}
                  </p>

                  <div className="pt-2">
                    <p className="text-xs font-medium text-primary">
                      Warna: <span className="font-normal text-secondary">{quickViewVariant.name}</span>
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {quickViewFrame.variants.map((variant) => {
                        const isSelected = variant.id === quickViewVariant.id;
                        return (
                          <button
                            key={variant.id}
                            type="button"
                            onClick={() =>
                              setSelectedVariantByFrame((prev) => ({
                                ...prev,
                                [quickViewFrame.id]: variant.id,
                              }))
                            }
                            aria-label={`Pilih warna ${variant.name}`}
                            aria-pressed={isSelected}
                            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full"
                          >
                            <span
                              style={{ backgroundColor: variant.hex }}
                              className={`block h-5 w-5 rounded-full border border-black/20 ${
                                isSelected ? 'ring-2 ring-primary ring-offset-2' : ''
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="space-y-2 pt-2">
                  <a
                    href={`/koleksi/${quickViewFrame.slug}`}
                    className="ow-btn-pill w-full !min-h-[44px]"
                  >
                    <span>Pilih Lensa &amp; Hitung Total</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <a
                    href={buildProductOrderUrl({
                      frame: quickViewFrame,
                      variant: quickViewVariant,
                      lensPackage: defaultLens,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ow-btn-pill-outline w-full !min-h-[44px]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Tanya Langsung via WA</span>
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
