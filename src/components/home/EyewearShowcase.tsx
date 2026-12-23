import { useEffect, useMemo, useState } from 'react';
import { Bookmark, Check } from 'lucide-react';
import { formatRupiah } from '../../lib/format';
import { getTryOnSlugs, MAX_TRY_ON_ITEMS, toggleTryOnSlug } from '../../lib/tryOnStore';
import { trackEvent } from '../../lib/analytics';
import type { FrameProduct, FrameShape } from '../../types/optical';

interface EyewearShowcaseProps {
  frames: FrameProduct[];
}

type CategoryTab = 'bestseller' | 'optical' | 'sunglasses' | 'lightweight' | 'budget';
type ShapeQuick = 'all' | FrameShape;

const CATEGORY_TABS: readonly { id: CategoryTab; label: string }[] = [
  { id: 'bestseller', label: 'Terlaris' },
  { id: 'optical', label: 'Kacamata' },
  { id: 'sunglasses', label: 'Sunglasses' },
  { id: 'lightweight', label: 'Ringan ≤15g' },
  { id: 'budget', label: 'Mulai Rp250rb' },
];

const SHAPE_FILTERS: readonly { id: ShapeQuick; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'kotak', label: 'Kotak' },
  { id: 'bulat', label: 'Bundar' },
  { id: 'aviator', label: 'Aviator' },
  { id: 'sunglasses', label: 'Sunglasses' },
];

function ShapeIcon({ shape }: { shape: ShapeQuick }) {
  const common = {
    width: 24,
    height: 11,
    viewBox: '0 0 44 18',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    'aria-hidden': true as const,
  };
  switch (shape) {
    case 'bulat':
      return (
        <svg {...common}>
          <circle cx="12" cy="9" r="6.5" />
          <circle cx="32" cy="9" r="6.5" />
          <path d="M18.5 8.5H25.5" strokeLinecap="round" />
        </svg>
      );
    case 'kotak':
      return (
        <svg {...common}>
          <rect x="5" y="3" width="13.5" height="12" rx="2.5" />
          <rect x="25.5" y="3" width="13.5" height="12" rx="2.5" />
          <path d="M18.5 7.5H25.5" strokeLinecap="round" />
        </svg>
      );
    case 'aviator':
      return (
        <svg {...common}>
          <path d="M5 4.5H19L17.8 12.5C17.2 14.8 14.5 16 11.8 16C8.5 16 5.8 13.8 5.2 11L5 4.5Z" />
          <path d="M25 4.5H39L38.8 11C38.2 13.8 35.5 16 32.2 16C29.5 16 26.8 14.8 26.2 12.5L25 4.5Z" />
          <path d="M18.5 4.5H25.5" strokeLinecap="round" />
        </svg>
      );
    case 'sunglasses':
      return (
        <svg {...common}>
          <rect x="5" y="3" width="13.5" height="12" rx="2.5" fill="currentColor" fillOpacity="0.22" />
          <rect x="25.5" y="3" width="13.5" height="12" rx="2.5" fill="currentColor" fillOpacity="0.22" />
          <path d="M18.5 7.5H25.5" strokeLinecap="round" />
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

export default function EyewearShowcase({ frames }: EyewearShowcaseProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryTab>('bestseller');
  const [activeShape, setActiveShape] = useState<ShapeQuick>('all');
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);
  const [limitNotice, setLimitNotice] = useState<string | null>(null);

  const [selectedVariantByFrame, setSelectedVariantByFrame] = useState<Record<string, string>>(
    () => {
      const init: Record<string, string> = {};
      for (const frame of frames) {
        const first = frame.variants.find((v) => v.inStock) ?? frame.variants[0];
        if (first) init[frame.id] = first.id;
      }
      return init;
    }
  );

  useEffect(() => {
    setSavedSlugs(getTryOnSlugs());
    const onChanged = (e: Event) => {
      const slugs = (e as CustomEvent<{ slugs?: string[] }>).detail?.slugs ?? getTryOnSlugs();
      setSavedSlugs(slugs);
    };
    window.addEventListener('try-on-list-changed', onChanged);
    return () => window.removeEventListener('try-on-list-changed', onChanged);
  }, []);

  const displayedFrames = useMemo(() => {
    let list = [...frames];

    if (activeCategory === 'optical') {
      list = list.filter((f) => f.shape !== 'sunglasses');
    } else if (activeCategory === 'sunglasses') {
      list = list.filter((f) => f.shape === 'sunglasses');
    } else if (activeCategory === 'lightweight') {
      list = list
        .filter((f) => f.dimensions.weightGrams <= 15)
        .sort((a, b) => a.dimensions.weightGrams - b.dimensions.weightGrams);
    } else if (activeCategory === 'budget') {
      list = list.filter((f) => f.basePrice <= 600000).sort((a, b) => a.basePrice - b.basePrice);
    }

    if (activeShape !== 'all') {
      list = list.filter((f) => f.shape === activeShape);
    }

    return list.slice(0, 8);
  }, [frames, activeCategory, activeShape]);

  const handleToggleTryOn = (frame: FrameProduct) => {
    const res = toggleTryOnSlug(frame.slug);
    setSavedSlugs(res.slugs);
    if (res.limitReached) {
      setLimitNotice(`Maksimal ${MAX_TRY_ON_ITEMS} frame di Daftar Coba.`);
      window.setTimeout(() => setLimitNotice(null), 3000);
      return;
    }
    setLimitNotice(null);
    if (res.added) trackEvent('home_try_on_save', { slug: frame.slug });
  };

  return (
    <section id="koleksi" aria-labelledby="eyewear-showcase-heading" className="scroll-mt-20 bg-canvas py-10 md:py-16">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6">
        {/* Clean Modern Header + Fluid Pill Tabs */}
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <h2 id="eyewear-showcase-heading" className="ow-section-title text-[24px] sm:text-[28px]">
              Koleksi Kacamata
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter kategori koleksi"
            className="no-scrollbar -mx-4 flex w-[calc(100%+2rem)] gap-1.5 overflow-x-auto px-4 pb-1 sm:mx-0 sm:w-auto sm:rounded-full sm:bg-surface sm:p-1"
          >
            {CATEGORY_TABS.map((tab) => {
              const isSelected = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveCategory(tab.id);
                    setActiveShape('all');
                  }}
                  className={`min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap rounded-full px-4 py-1.5 text-xs font-medium transition-all ${
                    isSelected
                      ? 'bg-primary text-white shadow-xs'
                      : 'bg-surface text-secondary hover:text-primary sm:bg-transparent'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Compact Wireframe Shape Chips */}
        <div
          role="group"
          aria-label="Saring bentuk bingkai"
          className="no-scrollbar -mx-4 mt-4 flex items-center gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0"
        >
          {SHAPE_FILTERS.map((opt) => {
            const active = activeShape === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveShape(opt.id)}
                className={`inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'border-primary bg-surface text-primary'
                    : 'border-border-subtle bg-pure text-secondary hover:border-primary/50 hover:text-primary'
                }`}
              >
                <ShapeIcon shape={opt.id} />
                <span>{opt.label}</span>
              </button>
            );
          })}
        </div>

        {limitNotice && (
          <p role="status" className="mt-3 rounded-xl bg-surface px-4 py-2 text-xs font-medium text-primary">
            {limitNotice}
          </p>
        )}

        {/* Visual-First Rounded Product Grid (2-col Mobile / 4-col Desktop) */}
        <div className="mt-6 grid grid-cols-2 gap-x-3.5 gap-y-7 sm:gap-x-5 sm:gap-y-9 lg:grid-cols-4">
          {displayedFrames.map((frame) => {
            const activeVariantId = selectedVariantByFrame[frame.id] ?? frame.variants[0]?.id;
            const activeVariant =
              frame.variants.find((v) => v.id === activeVariantId) ?? frame.variants[0];
            if (!activeVariant) return null;
            const isSaved = savedSlugs.includes(frame.slug);

            return (
              <article
                key={frame.id}
                className="group flex flex-col transition-transform duration-300 hover:-translate-y-1"
              >
                {/* Rounded Visual Studio Container */}
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface transition-shadow duration-300 group-hover:shadow-[0_14px_32px_rgba(0,0,0,0.08)]">
                  {frame.badge && (
                    <span className="absolute top-2.5 left-2.5 z-10 rounded-full bg-pure/95 px-2.5 py-0.5 text-[10px] font-semibold text-primary shadow-2xs">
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
                      alt={`${frame.brand} ${frame.modelName} warna ${activeVariant.name}`}
                      width="900"
                      height="675"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-opacity duration-400 group-hover:opacity-0"
                    />
                    <img
                      src={activeVariant.angleImage}
                      alt={`${frame.brand} ${frame.modelName} dipakai model`}
                      width="900"
                      height="675"
                      loading="lazy"
                      decoding="async"
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full object-cover object-top opacity-0 transition-all duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
                    />
                  </a>

                  <button
                    type="button"
                    onClick={() => handleToggleTryOn(frame)}
                    aria-pressed={isSaved}
                    aria-label={
                      isSaved
                        ? `Hapus ${frame.brand} ${frame.modelName} dari daftar coba`
                        : `Simpan ${frame.brand} ${frame.modelName} ke daftar coba`
                    }
                    className={`absolute right-2 bottom-2 z-20 inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full shadow-xs transition-all active:scale-95 sm:right-2.5 sm:bottom-2.5 sm:h-9 sm:w-9 ${
                      isSaved
                        ? 'bg-primary text-white'
                        : 'bg-pure/92 text-primary hover:bg-primary hover:text-white md:opacity-0 md:group-hover:opacity-100 md:focus:opacity-100'
                    }`}
                  >
                    {isSaved ? (
                      <Check className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Bookmark className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {/* Minimal Clean Card Footer (Zero Text Bloat) */}
                <div className="mt-3 space-y-1 px-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="truncate text-[11px] font-medium text-muted">{frame.brand}</p>
                    <div
                      role="group"
                      aria-label={`Warna ${frame.modelName}`}
                      className="flex shrink-0 items-center"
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
                            aria-label={`Warna ${variant.name}`}
                            aria-pressed={isSelected}
                            className="inline-flex h-10 w-7 cursor-pointer items-center justify-center rounded-full sm:h-9 sm:w-7"
                          >
                            <span
                              style={{ backgroundColor: variant.hex }}
                              className={`block h-3 w-3 rounded-full border border-black/15 ${
                                isSelected ? 'ring-2 ring-primary ring-offset-1' : ''
                              }`}
                            />
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <h3 className="truncate text-[13.5px] font-semibold text-primary sm:text-[14.5px]">
                    <a href={`/koleksi/${frame.slug}`} className="hover:opacity-65">
                      {frame.modelName}
                    </a>
                  </h3>

                  <p className="price-tabular text-[14px] font-bold leading-snug text-primary sm:text-[15px]">
                    {formatRupiah(frame.basePrice)}
                    <span className="block text-[10.5px] font-normal text-secondary sm:ml-1.5 sm:inline sm:text-[11px]">
                      {frame.shape === 'sunglasses' ? 'Polarized UV400' : 'Gratis Lensa CRMC'}
                    </span>
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Clean Centered View All CTA */}
        <div className="mt-10 flex justify-center">
          <a href="/kacamata" className="ow-btn-pill min-w-[230px]">
            <span>Lihat Semua {frames.length} Kacamata</span>
            <span aria-hidden="true">›</span>
          </a>
        </div>
      </div>
    </section>
  );
}
