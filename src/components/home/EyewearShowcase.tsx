import { useEffect, useMemo, useState } from 'react';
import { Bookmark, Check } from 'lucide-react';
import { formatRupiah } from '../../lib/format';
import { getTryOnSlugs, MAX_TRY_ON_ITEMS, toggleTryOnSlug } from '../../lib/tryOnStore';
import { trackEvent } from '../../lib/analytics';
import type { FrameProduct, FrameShape } from '../../types/optical';

interface EyewearShowcaseProps {
  frames: FrameProduct[];
}

type MainCategoryTab = 'bestseller' | 'optical' | 'sunglasses';
type SubFilterKey = 'all' | 'lightweight' | 'budget';

const MAIN_TABS: readonly { id: MainCategoryTab; label: string }[] = [
  { id: 'bestseller', label: 'Terlaris' },
  { id: 'optical', label: 'Kacamata' },
  { id: 'sunglasses', label: 'Sunglasses' },
];

const SUB_FILTERS: readonly { id: SubFilterKey; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'lightweight', label: 'Ringan ≤15g' },
  { id: 'budget', label: 'Mulai Rp250rb' },
];

const SHAPE_GUIDE_CARDS: readonly {
  shape: FrameShape;
  title: string;
  descriptor: string;
  href: string;
}[] = [
  { shape: 'kotak', title: 'Kotak', descriptor: 'Kesan tegas & rapi', href: '/kacamata?shape=kotak' },
  { shape: 'bulat', title: 'Bundar', descriptor: 'Kesan klasik & lembut', href: '/kacamata?shape=bulat' },
  { shape: 'aviator', title: 'Aviator', descriptor: 'Ramping & ringan', href: '/kacamata?shape=aviator' },
  { shape: 'sunglasses', title: 'Sunglasses', descriptor: 'Polarized UV400', href: '/kacamata-hitam' },
];

function ShapeCardIllustration({ shape }: { shape: FrameShape }) {
  const common = {
    width: 68,
    height: 28,
    viewBox: '0 0 68 28',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.9,
    'aria-hidden': true as const,
  };
  switch (shape) {
    case 'bulat':
      return (
        <svg {...common}>
          <circle cx="19" cy="14" r="10" />
          <circle cx="49" cy="14" r="10" />
          <path d="M29 13H39" strokeLinecap="round" />
          <path d="M4 12.5H9M59 12.5H64" strokeLinecap="round" />
        </svg>
      );
    case 'kotak':
      return (
        <svg {...common}>
          <rect x="8" y="4.5" width="21" height="19" rx="3.5" />
          <rect x="39" y="4.5" width="21" height="19" rx="3.5" />
          <path d="M29 11.5H39" strokeLinecap="round" />
          <path d="M4 10H8M60 10H64" strokeLinecap="round" />
        </svg>
      );
    case 'aviator':
      return (
        <svg {...common}>
          <path d="M8 7H29L27.2 19.5C26.2 22.8 22.4 24.5 18.2 24.5C13.2 24.5 9.2 21.2 8.4 17L8 7Z" />
          <path d="M39 7H60L59.6 17C58.8 21.2 54.8 24.5 49.8 24.5C45.6 24.5 41.8 22.8 40.8 19.5L39 7Z" />
          <path d="M28.5 7H39.5M29.5 11.5H38.5" strokeLinecap="round" />
        </svg>
      );
    case 'sunglasses':
      return (
        <svg {...common}>
          <rect x="8" y="5" width="21" height="18" rx="4" fill="currentColor" fillOpacity="0.16" />
          <rect x="39" y="5" width="21" height="18" rx="4" fill="currentColor" fillOpacity="0.16" />
          <path d="M29 11.5H39" strokeLinecap="round" />
          <path d="M4 10H8M60 10H64" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function EyewearShowcase({ frames }: EyewearShowcaseProps) {
  const [activeTab, setActiveTab] = useState<MainCategoryTab>('bestseller');
  const [subFilter, setSubFilter] = useState<SubFilterKey>('all');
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

    if (activeTab === 'optical') {
      list = list.filter((f) => f.shape !== 'sunglasses');
    } else if (activeTab === 'sunglasses') {
      list = list.filter((f) => f.shape === 'sunglasses');
    }

    if (subFilter === 'lightweight') {
      list = list
        .filter((f) => f.dimensions.weightGrams <= 16)
        .sort((a, b) => a.dimensions.weightGrams - b.dimensions.weightGrams);
    } else if (subFilter === 'budget') {
      list = list.filter((f) => f.basePrice <= 600000).sort((a, b) => a.basePrice - b.basePrice);
    }

    return list.slice(0, 8);
  }, [frames, activeTab, subFilter]);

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
    <section
      id="koleksi"
      aria-labelledby="eyewear-showcase-heading"
      className="scroll-mt-20 bg-canvas pt-8 pb-10 md:py-16"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6">
        {/* 80% OWNDAYS Mobile Header: Equal-Width 3-Col Underline Tabs + Centered Sub-Filter Bar */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="text-center md:text-left">
            <h2 id="eyewear-showcase-heading" className="ow-section-title text-[22px] sm:text-[28px]">
              Koleksi Kacamata
            </h2>
          </div>

          {/* 3-Col Equal-Width Underline Tabs on Mobile (Zero Cutoff!), Pill Group on Desktop */}
          <div
            role="tablist"
            aria-label="Kategori koleksi kacamata"
            className="grid w-full grid-cols-3 border-b border-border-subtle md:flex md:w-auto md:gap-1.5 md:rounded-full md:border-b-0 md:bg-surface md:p-1"
          >
            {MAIN_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveTab(tab.id);
                    setSubFilter('all');
                  }}
                  className={`min-h-[44px] cursor-pointer px-2 py-2.5 text-[13px] transition-all md:min-h-[40px] md:rounded-full md:px-5 md:py-1.5 md:text-xs ${
                    isSelected
                      ? 'border-b-2 border-primary font-semibold text-primary md:border-b-0 md:bg-primary md:text-white md:shadow-xs'
                      : 'border-b-2 border-transparent font-normal text-muted hover:text-primary md:border-b-0 md:bg-transparent md:text-secondary'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Centered Single-Line Segment Pills (100% Visible on 360px Mobile, Zero Scroll Cutoff) */}
        <div
          role="group"
          aria-label="Saring cepat koleksi"
          className="mt-4 flex items-center justify-center gap-1.5 md:justify-start"
        >
          {SUB_FILTERS.map((opt) => {
            const active = subFilter === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSubFilter(opt.id)}
                className={`min-h-[38px] cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
                  active
                    ? 'bg-surface font-semibold text-primary ring-1 ring-primary/25'
                    : 'bg-transparent text-secondary hover:bg-surface hover:text-primary'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {limitNotice && (
          <p role="status" className="mt-3 rounded-xl bg-surface px-4 py-2 text-xs font-medium text-primary">
            {limitNotice}
          </p>
        )}

        {/* Visual-First Rounded Product Grid (2-Col Mobile / 4-Col Desktop) */}
        {displayedFrames.length === 0 ? (
          <div className="mt-6 rounded-2xl bg-surface px-6 py-10 text-center">
            <p className="text-sm font-medium text-primary">
              Belum ada model pada kombinasi filter ini.
            </p>
            <button
              type="button"
              onClick={() => setSubFilter('all')}
              className="ow-btn-pill-outline mt-3 !min-h-[40px] cursor-pointer !px-5 !text-xs"
            >
              Tampilkan Semua
            </button>
          </div>
        ) : (
          <div className="mt-5 grid grid-cols-2 gap-x-3 gap-y-6 sm:mt-6 sm:gap-x-5 sm:gap-y-9 lg:grid-cols-4">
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
                      <span className="absolute top-2 left-2 z-10 rounded-full bg-pure/95 px-2.5 py-0.5 text-[10px] font-semibold text-primary shadow-2xs sm:top-2.5 sm:left-2.5">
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
                      className={`absolute right-2 bottom-2 z-20 inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full shadow-xs transition-all active:scale-95 sm:right-2.5 sm:bottom-2.5 sm:h-9 sm:w-9 ${
                        isSaved
                          ? 'bg-primary text-white'
                          : 'bg-pure/92 text-primary hover:bg-primary hover:text-white md:opacity-0 md:group-hover:opacity-100 md:focus:opacity-100'
                      }`}
                    >
                      {isSaved ? (
                        <Check className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                      ) : (
                        <Bookmark className="h-3.5 w-3.5 sm:h-4 sm:w-4" aria-hidden="true" />
                      )}
                    </button>
                  </div>

                  {/* Minimal Clean Card Footer */}
                  <div className="mt-2.5 space-y-1 px-0.5 sm:mt-3">
                    <div className="flex items-center justify-between gap-1.5">
                      <p className="truncate text-[10.5px] font-medium text-muted sm:text-[11px]">
                        {frame.brand}
                      </p>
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
                              className="inline-flex h-9 w-6 cursor-pointer items-center justify-center rounded-full sm:w-7"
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

                    <h3 className="truncate text-[13px] font-semibold text-primary sm:text-[14.5px]">
                      <a href={`/koleksi/${frame.slug}`} className="hover:opacity-65">
                        {frame.modelName}
                      </a>
                    </h3>

                    <p className="price-tabular text-[13.5px] font-bold leading-snug text-primary sm:text-[15px]">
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
        )}

        {/* OWNDAYS-Style Outlined Full-Width Mobile CTA */}
        <div className="mt-8 flex justify-center sm:mt-10">
          <a
            href={activeTab === 'sunglasses' ? '/kacamata-hitam' : '/kacamata'}
            className="ow-btn-pill-outline w-full sm:w-auto sm:min-w-[240px]"
          >
            <span>Lihat Semua {frames.length} Kacamata</span>
            <span aria-hidden="true">›</span>
          </a>
        </div>

        {/* 80% OWNDAYS Signature Mobile 2x2 Shape Finder Grid ("Cari Berdasarkan Bentuk") */}
        <div className="mt-12 border-t border-border-subtle pt-10 md:mt-14 md:pt-12">
          <div className="text-center md:flex md:items-end md:justify-between md:text-left">
            <h3 className="ow-section-title text-[20px] sm:text-[24px]">
              Cari Berdasarkan Bentuk Frame
            </h3>
            <p className="mt-1 text-xs text-secondary md:mt-0">
              Pilih siluet favorit Anda untuk melihat seluruh pilihan warna
            </p>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {SHAPE_GUIDE_CARDS.map((card) => (
              <a
                key={card.shape}
                href={card.href}
                className="group overflow-hidden rounded-2xl border border-border-subtle bg-pure transition-all active:scale-[0.98] hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-[0_10px_24px_rgba(0,0,0,0.05)]"
              >
                <div className="flex h-[82px] items-center justify-center bg-surface text-primary transition-colors group-hover:bg-surface-mid sm:h-[96px]">
                  <ShapeCardIllustration shape={card.shape} />
                </div>
                <div className="px-3.5 py-3">
                  <p className="text-[13.5px] font-semibold text-primary">{card.title}</p>
                  <p className="mt-0.5 text-[11px] text-secondary">{card.descriptor}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
