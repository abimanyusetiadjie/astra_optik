import { useEffect, useMemo, useState } from 'react';
import { ChevronDown, RotateCcw, SlidersHorizontal } from 'lucide-react';
import { formatRupiah } from '../../lib/format';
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
  { id: 'all', label: 'Semua' },
  { id: 'kotak', label: 'Kotak' },
  { id: 'bulat', label: 'Bundar' },
  { id: 'aviator', label: 'Aviator' },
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
  const [showFilters, setShowFilters] = useState(false);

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

  const visibleShapes = SHAPE_PILLS.filter(
    (p) => p.id === 'all' || frames.some((f) => f.shape === p.id)
  );

  return (
    <div className="space-y-5">
      {/* Ultra-Compact Single-Strip Shape Tabs + Inline Filter/Sort Bar (Row 1 Visible Above Fold on Mobile!) */}
      <div className="space-y-3">
        {!hideShapeFilter && (
          <div
            role="tablist"
            aria-label="Saring bentuk bingkai"
            className="grid border-b border-border-subtle"
            style={{ gridTemplateColumns: `repeat(${visibleShapes.length}, minmax(0, 1fr))` }}
          >
            {visibleShapes.map((pill) => {
              const active = shapeFilter === pill.id;
              return (
                <button
                  key={pill.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setShapeFilter(pill.id)}
                  className={`min-h-[44px] cursor-pointer px-1 py-2 text-[12.5px] transition-colors sm:text-[13px] ${
                    active
                      ? 'border-b-2 border-primary font-semibold text-primary'
                      : 'border-b-2 border-transparent font-normal text-muted hover:text-primary'
                  }`}
                >
                  {pill.label}
                </button>
              );
            })}
          </div>
        )}

        {/* Slim Single-Row Utility Bar: Filter Toggle + Result Count + Anti-Zoom Sort Select */}
        <div className="flex items-center justify-between gap-2.5 border-b border-border-subtle pb-3">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowFilters((prev) => !prev)}
              aria-expanded={showFilters}
              className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 border px-3.5 text-xs font-medium transition-colors ${
                showFilters || activeSecondaryCount > 0
                  ? 'border-primary bg-primary text-white'
                  : 'border-border-subtle bg-pure text-primary hover:border-primary'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Filter</span>
              {activeSecondaryCount > 0 && (
                <span className="price-tabular text-[11px] opacity-85">
                  ({activeSecondaryCount})
                </span>
              )}
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform ${showFilters ? 'rotate-180' : ''}`}
                aria-hidden="true"
              />
            </button>

            <span className="price-tabular hidden text-xs text-secondary sm:inline">
              {filtered.length} model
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
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1 text-xs font-medium text-primary underline underline-offset-4"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-2">
            <label htmlFor="full-catalog-sort" className="sr-only sm:not-sr-only sm:text-xs sm:text-secondary">
              Urutkan:
            </label>
            <select
              id="full-catalog-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortKey)}
              className="h-[44px] cursor-pointer border border-border-subtle bg-pure px-3 py-0 text-[16px] leading-[42px] font-medium text-primary focus:border-primary focus:outline-none sm:text-xs"
            >
              <option value="featured">Paling Populer</option>
              <option value="price-asc">Harga Terendah</option>
              <option value="price-desc">Harga Tertinggi</option>
              <option value="lightest">Paling Ringan</option>
            </select>
          </div>
        </div>

        {/* Clean Collapsible Architectural Filter Drawer */}
        {showFilters && (
          <div className="grid grid-cols-1 gap-5 border-b border-border-subtle bg-surface-alt p-4 sm:p-6 md:grid-cols-12">
            <div className="space-y-2 md:col-span-5">
              <p className="eyebrow-label">Rentang Harga</p>
              <div className="flex flex-wrap gap-1.5">
                {PRICE_PILLS.map((pill) => {
                  const active = priceFilter === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setPriceFilter(pill.id)}
                      className={`min-h-[40px] cursor-pointer border px-3 text-xs font-medium transition-colors ${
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

            <div className="space-y-2 md:col-span-4">
              <p className="eyebrow-label">Ukuran &amp; Bobot</p>
              <div className="flex flex-wrap gap-1.5">
                {FIT_PILLS.map((pill) => {
                  const active = fitFilter === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFitFilter(pill.id)}
                      className={`min-h-[40px] cursor-pointer border px-3 text-xs font-medium transition-colors ${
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

            <div className="space-y-2 md:col-span-3">
              <label htmlFor="catalog-brand-select" className="eyebrow-label block">
                Merek
              </label>
              <select
                id="catalog-brand-select"
                value={brandFilter}
                onChange={(e) => setBrandFilter(e.target.value)}
                className="min-h-[44px] w-full cursor-pointer border border-border-subtle bg-pure px-3 text-[16px] font-medium text-primary focus:border-primary focus:outline-none sm:text-xs"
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
        )}
      </div>

      {/* Pure Studio 2-Col Mobile / 3-Col Desktop Product Grid */}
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
        <div className="grid grid-cols-2 gap-x-3.5 gap-y-8 sm:gap-x-6 sm:gap-y-11 lg:grid-cols-3">
          {filtered.map((frame) => {
            const activeVariantId = selectedVariantByFrame[frame.id] ?? frame.variants[0]?.id;
            const activeVariant =
              frame.variants.find((v) => v.id === activeVariantId) ?? frame.variants[0];
            if (!activeVariant) return null;

            return (
              <article key={frame.id} className="group flex flex-col">
                <a
                  href={`/koleksi/${frame.slug}`}
                  aria-label={`Lihat detail ${frame.brand} ${frame.modelName}`}
                  className="relative block aspect-[4/3] overflow-hidden rounded-lg bg-surface"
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

                <div className="mt-3 flex flex-1 flex-col justify-between space-y-1">
                  <div>
                    <p className="price-tabular truncate text-[10px] font-medium tracking-[0.12em] text-muted uppercase">
                      {frame.brand} · {frame.dimensions.lensWidthMm}□{frame.dimensions.bridgeMm} ·{' '}
                      {frame.dimensions.weightGrams}g
                    </p>

                    <h3 className="mt-0.5 line-clamp-2 text-[13px] font-medium leading-snug text-primary sm:line-clamp-1 sm:text-[15px]">
                      <a href={`/koleksi/${frame.slug}`} className="hover:opacity-65">
                        {frame.modelName}
                      </a>
                    </h3>

                    <p className="price-tabular mt-0.5 text-[13.5px] font-semibold text-primary sm:text-[15px]">
                      {formatRupiah(frame.basePrice)}
                    </p>
                  </div>

                  {/* Accessible 44px-Tall Interactive Swatches */}
                  <div className="-ml-2 flex items-center pt-0.5">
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
                          className="inline-flex h-11 w-9 cursor-pointer items-center justify-center"
                        >
                          <span
                            style={{ backgroundColor: variant.hex }}
                            className={`block h-3.5 w-3.5 rounded-full border border-black/20 ${
                              isSelected ? 'ring-2 ring-primary ring-offset-2 ring-offset-pure' : ''
                            }`}
                          />
                        </button>
                      );
                    })}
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
