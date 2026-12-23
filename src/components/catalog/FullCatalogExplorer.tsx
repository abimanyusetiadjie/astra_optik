import { useEffect, useMemo, useState } from 'react';
import { Bookmark, Check, ChevronDown, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { formatRupiah } from '../../lib/format';
import { getTryOnSlugs, MAX_TRY_ON_ITEMS, toggleTryOnSlug } from '../../lib/tryOnStore';
import { trackEvent } from '../../lib/analytics';
import type { FrameFit, FrameProduct, FrameShape } from '../../types/optical';

interface FullCatalogExplorerProps {
  frames: FrameProduct[];
  initialShape?: 'all' | FrameShape;
  hideShapeFilter?: boolean;
}

type PriceRangeFilter = 'all' | 'under-800' | '800-1800' | 'above-1800';
type FitFilter = 'all' | FrameFit | 'lightweight';
type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'lightest';

const SHAPE_PILLS: readonly { id: 'all' | FrameShape; label: string }[] = [
  { id: 'all', label: 'Semua Bentuk' },
  { id: 'kotak', label: 'Kotak / Browline' },
  { id: 'bulat', label: 'Bundar / Panto' },
  { id: 'aviator', label: 'Aviator / Titanium' },
  { id: 'sunglasses', label: 'Sunglasses' },
];

const PRICE_PILLS: readonly { id: PriceRangeFilter; label: string }[] = [
  { id: 'all', label: 'Semua Harga' },
  { id: 'under-800', label: '< Rp800rb' },
  { id: '800-1800', label: 'Rp800rb – Rp1,8jt' },
  { id: 'above-1800', label: '> Rp1,8jt' },
];

const FIT_PILLS: readonly { id: FitFilter; label: string }[] = [
  { id: 'all', label: 'Semua Ukuran' },
  { id: 'narrow', label: 'Narrow' },
  { id: 'medium', label: 'Medium' },
  { id: 'wide', label: 'Wide' },
  { id: 'lightweight', label: 'Ringan ≤15g' },
];

export default function FullCatalogExplorer({
  frames,
  initialShape = 'all',
  hideShapeFilter = false,
}: FullCatalogExplorerProps) {
  const [shapeFilter, setShapeFilter] = useState<'all' | FrameShape>(initialShape);
  const [priceFilter, setPriceFilter] = useState<PriceRangeFilter>('all');
  const [fitFilter, setFitFilter] = useState<FitFilter>('all');
  const [brandFilter, setBrandFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortKey>('featured');
  const [savedSlugs, setSavedSlugs] = useState<string[]>([]);
  const [limitNotice, setLimitNotice] = useState<string | null>(null);
  const [showMobileFilters, setShowMobileFilters] = useState(false);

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

  // Read optional ?brand=... or ?shape=... URL param cleanly on mount
  useEffect(() => {
    setSavedSlugs(getTryOnSlugs());
    const params = new URLSearchParams(window.location.search);
    const qBrand = params.get('brand');
    const qShape = params.get('shape');
    const qFit = params.get('fit');
    if (qBrand) setBrandFilter(qBrand);
    if (
      !hideShapeFilter &&
      (qShape === 'bulat' || qShape === 'kotak' || qShape === 'aviator' || qShape === 'sunglasses')
    ) {
      setShapeFilter(qShape);
    }
    if (qFit === 'narrow' || qFit === 'medium' || qFit === 'wide' || qFit === 'lightweight') {
      setFitFilter(qFit);
    }

    const onTryOnChanged = (e: Event) => {
      const detail = (e as CustomEvent<{ slugs?: string[] }>).detail;
      setSavedSlugs(Array.isArray(detail?.slugs) ? detail.slugs : getTryOnSlugs());
    };
    window.addEventListener('try-on-list-changed', onTryOnChanged);
    return () => window.removeEventListener('try-on-list-changed', onTryOnChanged);
  }, [hideShapeFilter]);

  const availableBrands = useMemo(() => {
    return Array.from(new Set(frames.map((f) => f.brand))).sort();
  }, [frames]);

  const filtered = useMemo(() => {
    const list = frames.filter((frame) => {
      if (shapeFilter !== 'all' && frame.shape !== shapeFilter) return false;
      if (priceFilter === 'under-800' && frame.basePrice >= 800000) return false;
      if (priceFilter === '800-1800' && (frame.basePrice < 800000 || frame.basePrice > 1800000)) {
        return false;
      }
      if (priceFilter === 'above-1800' && frame.basePrice <= 1800000) return false;
      if (fitFilter === 'lightweight' && frame.dimensions.weightGrams > 15) return false;
      if (fitFilter !== 'all' && fitFilter !== 'lightweight' && frame.fit !== fitFilter) {
        return false;
      }
      if (brandFilter !== 'all' && frame.brand.toLowerCase() !== brandFilter.toLowerCase()) {
        return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.basePrice - b.basePrice);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.basePrice - a.basePrice);
    if (sortBy === 'lightest') {
      return [...list].sort((a, b) => a.dimensions.weightGrams - b.dimensions.weightGrams);
    }
    return list;
  }, [frames, shapeFilter, priceFilter, fitFilter, brandFilter, sortBy]);

  const activeSecondaryCount =
    (priceFilter !== 'all' ? 1 : 0) +
    (fitFilter !== 'all' ? 1 : 0) +
    (brandFilter !== 'all' ? 1 : 0);

  const hasFilters = shapeFilter !== initialShape || activeSecondaryCount > 0;

  const handleToggleTryOn = (frame: FrameProduct) => {
    const res = toggleTryOnSlug(frame.slug);
    setSavedSlugs(res.slugs);
    if (res.limitReached) {
      setLimitNotice(
        `Maksimal ${MAX_TRY_ON_ITEMS} frame di Daftar Coba. Hapus salah satu di tombol Daftar Coba kiri bawah.`
      );
      window.setTimeout(() => setLimitNotice(null), 3500);
    } else {
      setLimitNotice(null);
      if (res.added) {
        trackEvent('try_on_save', { slug: frame.slug, brand: frame.brand });
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* Multi-Criteria Filter Panel */}
      <div className="space-y-4 rounded-3xl border border-border-subtle bg-pure p-4 shadow-[0_4px_20px_rgba(0,0,0,0.03)] sm:p-6">
        {!hideShapeFilter && (
          <div className="space-y-2">
            <p className="text-[10.5px] font-semibold tracking-[0.12em] text-muted uppercase">
              Bentuk Bingkai
            </p>
            <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
              {SHAPE_PILLS.filter(
                (p) => p.id === 'all' || frames.some((f) => f.shape === p.id)
              ).map((pill) => {
                const active = shapeFilter === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setShapeFilter(pill.id)}
                    className={`min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? 'border-primary bg-primary text-white'
                        : 'border-border-subtle bg-pure text-secondary hover:border-primary hover:text-primary'
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* Mobile Toggle for Secondary Filters (Collapsed on Mobile to Keep Frames Above the Fold) */}
        <button
          type="button"
          onClick={() => setShowMobileFilters((prev) => !prev)}
          aria-expanded={showMobileFilters}
          className="flex min-h-[44px] w-full cursor-pointer items-center justify-between gap-2 rounded-2xl border border-border-subtle bg-surface/70 px-4 py-2 text-xs font-semibold text-primary transition-colors md:hidden"
        >
          <span className="inline-flex items-center gap-2">
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Filter Harga, Ukuran &amp; Merek</span>
            {activeSecondaryCount > 0 && (
              <span className="price-tabular inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-[10px] font-bold text-white">
                {activeSecondaryCount}
              </span>
            )}
          </span>
          <ChevronDown
            className={`h-4 w-4 transition-transform duration-200 ${
              showMobileFilters ? 'rotate-180' : ''
            }`}
            aria-hidden="true"
          />
        </button>

        <div
          className={`${showMobileFilters ? 'grid' : 'hidden'} grid-cols-1 gap-4 md:grid md:grid-cols-12`}
        >
          {/* Price Tier Pills */}
          <div className="space-y-2 md:col-span-5">
            <p className="text-[10.5px] font-semibold tracking-[0.12em] text-muted uppercase">
              Rentang Harga Frame
            </p>
            <div className="flex flex-wrap gap-1.5">
              {PRICE_PILLS.map((pill) => {
                const active = priceFilter === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPriceFilter(pill.id)}
                    className={`min-h-[40px] cursor-pointer rounded-full border px-3.5 py-1 text-xs font-medium transition-colors ${
                      active
                        ? 'border-primary bg-primary text-white'
                        : 'border-border-subtle bg-surface-alt text-secondary hover:border-primary hover:text-primary'
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Fit & Weight Pills */}
          <div className="space-y-2 md:col-span-4">
            <p className="text-[10.5px] font-semibold tracking-[0.12em] text-muted uppercase">
              Ukuran &amp; Bobot
            </p>
            <div className="flex flex-wrap gap-1.5">
              {FIT_PILLS.map((pill) => {
                const active = fitFilter === pill.id;
                return (
                  <button
                    key={pill.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setFitFilter(pill.id)}
                    className={`min-h-[40px] cursor-pointer rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                      active
                        ? 'border-primary bg-primary text-white'
                        : 'border-border-subtle bg-surface-alt text-secondary hover:border-primary hover:text-primary'
                    }`}
                  >
                    {pill.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Brand Dropdown (16px on mobile stops iOS Safari auto-zoom) */}
          <div className="space-y-2 md:col-span-3">
            <label
              htmlFor="catalog-brand-select"
              className="block text-[10.5px] font-semibold tracking-[0.12em] text-muted uppercase"
            >
              Merek
            </label>
            <select
              id="catalog-brand-select"
              value={brandFilter}
              onChange={(e) => setBrandFilter(e.target.value)}
              className="min-h-[44px] w-full cursor-pointer rounded-xl border border-border-subtle bg-pure px-3 py-1.5 text-[16px] font-medium text-primary focus:border-primary focus:outline-none sm:min-h-[40px] sm:text-xs"
            >
              <option value="all">Semua Merek ({availableBrands.length})</option>
              {availableBrands.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Limit Notice Toast */}
      {limitNotice && (
        <div
          role="status"
          className="border-l-[3px] border-primary bg-surface-cool px-4 py-3 text-xs font-medium text-primary"
        >
          {limitNotice}
        </div>
      )}

      {/* Result Count + Sort Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
        <div className="flex flex-wrap items-center gap-2 text-xs text-secondary">
          <span>
            Menampilkan{' '}
            <strong className="price-tabular font-semibold text-primary">{filtered.length}</strong>{' '}
            dari {frames.length} model
          </span>
          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setShapeFilter(initialShape);
                setPriceFilter('all');
                setFitFilter('all');
                setBrandFilter('all');
              }}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 font-medium text-primary underline underline-offset-4"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset Filter</span>
            </button>
          )}
        </div>

        <div className="flex items-center gap-2">
          <label htmlFor="full-catalog-sort" className="text-xs text-secondary">
            Urutkan:
          </label>
          <select
            id="full-catalog-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            className="min-h-[44px] cursor-pointer rounded-xl border border-border-subtle bg-pure px-3 py-1.5 text-[16px] font-medium text-primary focus:border-primary focus:outline-none sm:min-h-[40px] sm:text-xs"
          >
            <option value="featured">Paling Populer</option>
            <option value="price-asc">Harga Terendah</option>
            <option value="price-desc">Harga Tertinggi</option>
            <option value="lightest">Paling Ringan (gram)</option>
          </select>
        </div>
      </div>

      {/* Responsive 2-Col Mobile / 3-Col Desktop Product Grid */}
      {filtered.length === 0 ? (
        <div className="border border-border-subtle bg-surface-alt px-6 py-12 text-center">
          <p className="text-sm font-medium text-primary">
            Tidak ada model yang sesuai kombinasi filter tersebut.
          </p>
          <button
            type="button"
            onClick={() => {
              setShapeFilter(initialShape);
              setPriceFilter('all');
              setFitFilter('all');
              setBrandFilter('all');
            }}
            className="ow-btn-pill mt-4 cursor-pointer"
          >
            Tampilkan Semua Model
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-x-3.5 gap-y-7 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-3">
          {filtered.map((frame) => {
            const activeVariantId = selectedVariantByFrame[frame.id] ?? frame.variants[0]?.id;
            const activeVariant =
              frame.variants.find((v) => v.id === activeVariantId) ?? frame.variants[0];
            if (!activeVariant) return null;
            const isSaved = savedSlugs.includes(frame.slug);

            return (
              <article key={frame.id} className="group flex flex-col">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-surface transition-shadow duration-300 group-hover:shadow-[0_14px_30px_rgba(0,0,0,0.07)]">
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
                      className="absolute inset-0 h-full w-full object-cover object-top opacity-0 transition-all duration-400 group-hover:scale-[1.03] group-hover:opacity-100"
                    />
                  </a>

                  {/* Save to Try-On & Compare Toggle Button */}
                  <button
                    type="button"
                    onClick={() => handleToggleTryOn(frame)}
                    aria-pressed={isSaved}
                    aria-label={
                      isSaved
                        ? `Hapus ${frame.brand} ${frame.modelName} dari daftar coba`
                        : `Simpan ${frame.brand} ${frame.modelName} ke daftar coba di gerai`
                    }
                    className={`absolute right-2 bottom-2 z-20 inline-flex h-9 cursor-pointer items-center justify-center gap-1 rounded-full border px-2.5 text-[10.5px] font-medium shadow-sm transition-colors sm:right-3 sm:bottom-3 sm:min-h-[38px] sm:px-3.5 sm:text-[11px] ${
                      isSaved
                        ? 'border-primary bg-primary text-white'
                        : 'border-border-subtle bg-pure/95 text-primary hover:border-primary hover:bg-primary hover:text-white'
                    }`}
                  >
                    {isSaved ? (
                      <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    ) : (
                      <Bookmark className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    )}
                    <span className="hidden sm:inline">{isSaved ? 'Tersimpan' : 'Simpan Coba'}</span>
                  </button>
                </div>

                <div className="mt-3 flex flex-1 flex-col justify-between space-y-2 sm:mt-4 sm:space-y-2.5">
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-[10px] font-medium tracking-[0.1em] text-muted uppercase sm:text-[11px]">
                        {frame.brand}
                      </p>
                      <span className="price-tabular hidden text-[11px] text-secondary sm:inline">
                        {frame.dimensions.lensWidthMm}□{frame.dimensions.bridgeMm} ·{' '}
                        {frame.dimensions.weightGrams}g
                      </span>
                    </div>

                    <h3 className="line-clamp-2 text-[13px] font-medium leading-snug text-primary sm:line-clamp-1 sm:text-[15px]">
                      <a href={`/koleksi/${frame.slug}`} className="hover:opacity-65">
                        {frame.modelName}
                      </a>
                    </h3>

                    <div className="-ml-1.5 flex items-center">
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
                  </div>

                  <div className="flex items-baseline justify-between border-t border-border-subtle pt-2.5 sm:pt-3">
                    <span className="price-tabular text-[14px] font-semibold text-primary sm:text-[16px]">
                      {formatRupiah(frame.basePrice)}
                    </span>
                    <a
                      href={`/koleksi/${frame.slug}`}
                      className="inline-flex min-h-[36px] shrink-0 items-center gap-0.5 text-[11px] font-medium text-primary hover:underline underline-offset-4 sm:text-xs"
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
    </div>
  );
}
