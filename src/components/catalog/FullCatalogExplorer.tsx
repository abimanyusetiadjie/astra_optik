import { useEffect, useMemo, useState } from 'react';
import { ArrowUpDown, Heart, RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import { formatRupiah } from '../../lib/format';
import { getTryOnSlugs, toggleTryOnSlug } from '../../lib/tryOnStore';
import type { FrameFit, FrameProduct, FrameShape } from '../../types/optical';

interface FullCatalogExplorerProps {
  frames: FrameProduct[];
  initialShape?: FrameShape | 'all';
  hideShapeFilter?: boolean;
}

type PriceFilter = 'all' | 'under-500' | '500-1200' | 'above-1200';
type FitFilter = 'all' | FrameFit | 'lightweight';
type SortKey = 'featured' | 'price-asc' | 'price-desc' | 'lightest';

const SHAPE_OPTIONS: readonly { key: FrameShape | 'all'; label: string }[] = [
  { key: 'all', label: 'Semua' },
  { key: 'kotak', label: 'Kotak' },
  { key: 'bulat', label: 'Bundar' },
  { key: 'aviator', label: 'Aviator' },
  { key: 'sunglasses', label: 'Sunglasses' },
];

const PRICE_OPTIONS: readonly { key: PriceFilter; label: string }[] = [
  { key: 'all', label: 'Semua Harga' },
  { key: 'under-500', label: '≤ Rp500rb' },
  { key: '500-1200', label: 'Rp500rb – 1,2jt' },
  { key: 'above-1200', label: '> Rp1,2jt' },
];

const FIT_OPTIONS: readonly { key: FitFilter; label: string }[] = [
  { key: 'all', label: 'Semua Ukuran' },
  { key: 'narrow', label: 'Sempit (S)' },
  { key: 'medium', label: 'Sedang (M)' },
  { key: 'wide', label: 'Lebar (L)' },
  { key: 'lightweight', label: 'Ringan ≤ 15g' },
];

const SORT_OPTIONS: readonly { key: SortKey; label: string }[] = [
  { key: 'featured', label: 'Paling Populer' },
  { key: 'price-asc', label: 'Harga Terendah' },
  { key: 'price-desc', label: 'Harga Tertinggi' },
  { key: 'lightest', label: 'Paling Ringan' },
];

const FIT_SHORT: Record<FrameFit, string> = {
  narrow: 'S',
  medium: 'M',
  wide: 'L',
};

export default function FullCatalogExplorer({
  frames,
  initialShape = 'all',
  hideShapeFilter = false,
}: FullCatalogExplorerProps) {
  const [shapeFilter, setShapeFilter] = useState<FrameShape | 'all'>(initialShape);
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [fitFilter, setFitFilter] = useState<FitFilter>('all');
  const [brandFilter, setBrandFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortKey>('featured');
  const [desktopFiltersOpen, setDesktopFiltersOpen] = useState(false);
  const [mobileSheet, setMobileSheet] = useState<'none' | 'sort' | 'filter'>('none');
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({});
  const [tryOnSlugs, setTryOnSlugs] = useState<string[]>([]);

  const brands = useMemo(() => {
    return Array.from(new Set(frames.map((f) => f.brand))).sort((a, b) => a.localeCompare(b));
  }, [frames]);

  useEffect(() => {
    setTryOnSlugs(getTryOnSlugs());
    const syncTryOn = (e: Event) => {
      const detail = (e as CustomEvent<{ slugs?: string[] }>).detail;
      setTryOnSlugs(Array.isArray(detail?.slugs) ? detail.slugs : getTryOnSlugs());
    };
    window.addEventListener('try-on-list-changed', syncTryOn);
    return () => window.removeEventListener('try-on-list-changed', syncTryOn);
  }, []);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qBrand = params.get('brand');
    const qShape = params.get('shape');
    const qPrice = params.get('price');
    const qFit = params.get('fit');
    if (qBrand && brands.includes(qBrand)) setBrandFilter(qBrand);
    if (qShape && ['kotak', 'bulat', 'aviator', 'sunglasses'].includes(qShape)) {
      setShapeFilter(qShape as FrameShape);
    }
    if (qPrice && ['under-500', '500-1200', 'above-1200'].includes(qPrice)) {
      setPriceFilter(qPrice as PriceFilter);
    }
    if (qFit && ['narrow', 'medium', 'wide', 'lightweight'].includes(qFit)) {
      setFitFilter(qFit as FitFilter);
    }
  }, [brands]);

  useEffect(() => {
    if (mobileSheet === 'none') return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileSheet('none');
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileSheet]);

  const filtered = useMemo(() => {
    let list = frames.filter((frame) => {
      if (shapeFilter !== 'all' && frame.shape !== shapeFilter) return false;
      if (brandFilter !== 'all' && frame.brand !== brandFilter) return false;
      if (priceFilter === 'under-500' && frame.basePrice > 500000) return false;
      if (priceFilter === '500-1200' && (frame.basePrice <= 500000 || frame.basePrice > 1200000)) {
        return false;
      }
      if (priceFilter === 'above-1200' && frame.basePrice <= 1200000) return false;
      if (fitFilter === 'lightweight' && frame.dimensions.weightGrams > 15) return false;
      if (
        fitFilter !== 'all' &&
        fitFilter !== 'lightweight' &&
        frame.fit !== fitFilter
      ) {
        return false;
      }
      return true;
    });

    list = [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.basePrice - b.basePrice;
      if (sortBy === 'price-desc') return b.basePrice - a.basePrice;
      if (sortBy === 'lightest') return a.dimensions.weightGrams - b.dimensions.weightGrams;
      return a.featuredOrder - b.featuredOrder;
    });
    return list;
  }, [frames, shapeFilter, brandFilter, priceFilter, fitFilter, sortBy]);

  const activeFilterCount =
    (shapeFilter !== initialShape ? 1 : 0) +
    (priceFilter !== 'all' ? 1 : 0) +
    (fitFilter !== 'all' ? 1 : 0) +
    (brandFilter !== 'all' ? 1 : 0);

  const resetAll = () => {
    setShapeFilter(initialShape);
    setPriceFilter('all');
    setFitFilter('all');
    setBrandFilter('all');
    setSortBy('featured');
  };

  return (
    <div className="space-y-6 pb-20 md:pb-4">
      {/* Top Bar: Item Count (Exact "11 buah" Reference) + Desktop Filter/Sort Controls */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border-subtle pb-4">
        <div className="flex items-center gap-3">
          <p className="price-tabular text-[14.5px] font-semibold text-primary">
            Menampilkan {filtered.length} model
          </p>
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 text-xs font-semibold text-accent-primary hover:underline"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset ({activeFilterCount})</span>
            </button>
          )}
        </div>

        {/* Desktop Filter & Sort Bar */}
        <div className="hidden items-center gap-3 md:flex">
          {!hideShapeFilter && (
            <div className="flex items-center gap-1.5">
              {SHAPE_OPTIONS.map((opt) => {
                const active = shapeFilter === opt.key;
                return (
                  <button
                    key={opt.key}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setShapeFilter(opt.key)}
                    className={`min-h-[38px] cursor-pointer rounded-[2px] border px-3.5 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-accent-primary bg-accent-primary text-white'
                        : 'border-border-subtle bg-pure text-secondary hover:border-accent-primary hover:text-primary'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          )}

          <button
            type="button"
            onClick={() => setDesktopFiltersOpen((prev) => !prev)}
            aria-expanded={desktopFiltersOpen}
            className={`inline-flex h-[38px] cursor-pointer items-center gap-1.5 rounded-[3px] border px-4 text-xs font-bold transition-colors ${
              desktopFiltersOpen || activeFilterCount > 0
                ? 'border-accent-primary bg-accent-primary text-white'
                : 'border-border-mid bg-pure text-primary hover:border-accent-primary'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Filter</span>
            {activeFilterCount > 0 && <span>({activeFilterCount})</span>}
          </button>

          <select
            id="desktop-catalog-sort"
            aria-label="Urutkan produk"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortKey)}
            className="h-[38px] cursor-pointer rounded-[6px] border border-border-mid bg-pure px-3 text-xs font-semibold text-primary focus:border-primary focus:outline-none"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.key} value={opt.key}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Collapsible Desktop Secondary Filter Panel */}
      {desktopFiltersOpen && (
        <div className="hidden grid-cols-12 gap-6 border border-border-subtle bg-surface p-6 md:grid">
          <div className="col-span-4 space-y-2">
            <p className="text-xs font-bold text-primary">Rentang Harga</p>
            <div className="flex flex-wrap gap-1.5">
              {PRICE_OPTIONS.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setPriceFilter(opt.key)}
                  className={`min-h-[34px] cursor-pointer border px-3 text-xs font-medium transition-colors ${
                    priceFilter === opt.key
                      ? 'border-primary bg-primary text-white'
                      : 'border-border-subtle bg-pure text-secondary hover:border-primary'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="col-span-4 space-y-2">
            <p className="text-xs font-bold text-primary">Ukuran &amp; Berat</p>
            <div className="flex flex-wrap gap-1.5">
              {FIT_OPTIONS.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  onClick={() => setFitFilter(opt.key)}
                  className={`min-h-[34px] cursor-pointer border px-3 text-xs font-medium transition-colors ${
                    fitFilter === opt.key
                      ? 'border-primary bg-primary text-white'
                      : 'border-border-subtle bg-pure text-secondary hover:border-primary'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="col-span-4 space-y-2">
            <p className="text-xs font-bold text-primary">Merek</p>
            <div className="flex flex-wrap gap-1.5">
              <button
                type="button"
                onClick={() => setBrandFilter('all')}
                className={`min-h-[34px] cursor-pointer border px-3 text-xs font-medium transition-colors ${
                  brandFilter === 'all'
                    ? 'border-primary bg-primary text-white'
                    : 'border-border-subtle bg-pure text-secondary hover:border-primary'
                }`}
              >
                Semua
              </button>
              {brands.map((brand) => (
                <button
                  key={brand}
                  type="button"
                  onClick={() => setBrandFilter(brand)}
                  className={`min-h-[34px] cursor-pointer border px-3 text-xs font-medium transition-colors ${
                    brandFilter === brand
                      ? 'border-primary bg-primary text-white'
                      : 'border-border-subtle bg-pure text-secondary hover:border-primary'
                  }`}
                >
                  {brand}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Product Grid: EXACT 1-Column Stacked Cards on Mobile (Reference PLP) -> 2/3-Col on Tablet/Desktop */}
      {filtered.length === 0 ? (
        <div className="border border-border-subtle bg-surface px-6 py-14 text-center">
          <p className="text-base font-medium text-primary">
            Belum ada frame yang cocok dengan kombinasi filter ini.
          </p>
          <button
            type="button"
            onClick={resetAll}
            className="ow-btn-rect mt-5 cursor-pointer"
          >
            Tampilkan Semua Frame
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-y-10 sm:grid-cols-2 sm:gap-x-6 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-12">
          {filtered.map((frame) => {
            const activeVariantId = selectedVariants[frame.id] ?? frame.variants[0]?.id;
            const activeVariant =
              frame.variants.find((v) => v.id === activeVariantId) ?? frame.variants[0];
            const isSaved = tryOnSlugs.includes(frame.slug);

            return (
              <article key={frame.id} className="group flex flex-col">
                {/* Large #F8F8F8 Studio Photo Container + Bottom-Right Circular Favorite/Try-On Button */}
                <div className="relative aspect-[4/3.6] overflow-hidden bg-surface">
                  <a
                    href={`/koleksi/${frame.slug}`}
                    aria-label={`Lihat detail ${frame.brand} ${frame.modelName}`}
                    className="flex h-full w-full items-center justify-center p-6"
                  >
                    <img
                      src={activeVariant?.frontImage ?? ''}
                      alt={`${frame.brand} ${frame.modelName} warna ${activeVariant?.name ?? ''}`}
                      width="480"
                      height="360"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </a>

                  <button
                    type="button"
                    aria-pressed={isSaved}
                    aria-label={
                      isSaved
                        ? `Hapus ${frame.brand} ${frame.modelName} dari daftar coba`
                        : `Simpan ${frame.brand} ${frame.modelName} ke daftar coba`
                    }
                    onClick={() => toggleTryOnSlug(frame.slug)}
                    className={`absolute right-3.5 bottom-3.5 inline-flex h-[46px] w-[46px] cursor-pointer flex-col items-center justify-center rounded-full border bg-pure shadow-[0_2px_10px_rgba(20,20,19,0.08)] transition-colors ${
                      isSaved
                        ? 'border-accent-primary text-accent-primary'
                        : 'border-border-subtle text-primary hover:border-accent-primary'
                    }`}
                  >
                    <Heart
                      className="h-4 w-4"
                      fill={isSaved ? 'currentColor' : 'none'}
                      strokeWidth={1.6}
                      aria-hidden="true"
                    />
                    <span className="price-tabular text-[10px] font-medium leading-none mt-0.5 text-secondary">
                      {isSaved ? '1' : '0'}
                    </span>
                  </button>
                </div>

                {/* Circular 28x28px Color Swatches with #000000 Outer Active Ring */}
                <div className="mt-4 flex flex-wrap items-center gap-2.5" role="group" aria-label={`Pilihan warna ${frame.modelName}`}>
                  {frame.variants.map((variant) => {
                    const selected = variant.id === activeVariant?.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        aria-label={`Pilih warna ${variant.name}`}
                        aria-pressed={selected}
                        onClick={() =>
                          setSelectedVariants((prev) => ({ ...prev, [frame.id]: variant.id }))
                        }
                        className={`inline-flex h-[36px] w-[36px] cursor-pointer items-center justify-center rounded-full border transition-all ${
                          selected
                            ? 'border-primary p-[3px]'
                            : 'border-transparent p-[3px] hover:border-border-mid'
                        }`}
                      >
                        <span
                          className="h-[26px] w-[26px] rounded-full border border-black/15"
                          style={{ backgroundColor: variant.hex }}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* Brand -> Model / Size -> Price */}
                <a href={`/koleksi/${frame.slug}`} className="mt-3 block space-y-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="text-[15px] font-bold text-primary group-hover:text-accent-primary">
                      {frame.brand}
                    </p>
                    <span className="price-tabular text-[11px] font-medium text-muted">
                      {frame.dimensions.weightGrams}g · Size {FIT_SHORT[frame.fit]}
                    </span>
                  </div>
                  <p className="text-[12.5px] text-secondary">
                    {frame.modelName} · {activeVariant?.name}
                  </p>
                  <p className="price-tabular pt-0.5 text-[15px] font-bold text-primary">
                    {formatRupiah(frame.basePrice)}
                  </p>
                  <p className="text-[11px] font-medium text-accent-primary">
                    Termasuk lensa standar CRMC Rp 0
                  </p>
                </a>
              </article>
            );
          })}
        </div>
      )}

      {/* Mobile Floating Sticky Bottom 2-Button Bar (Opaque White Tray Prevents Text Peeking) */}
      <div className="fixed inset-x-0 bottom-0 z-[42] border-t border-border-subtle bg-pure px-4 pt-2.5 pb-[calc(0.75rem+env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(0,0,0,0.06)] md:hidden">
        <div className="mx-auto flex w-full max-w-[360px] items-center gap-2.5">
          <button
            type="button"
            onClick={() => setMobileSheet('sort')}
            className="inline-flex h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-[4px] border border-border-mid bg-pure px-4 text-[13px] font-semibold text-primary"
          >
            <ArrowUpDown className="h-4 w-4" aria-hidden="true" />
            <span>Urutkan</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileSheet('filter')}
            className="inline-flex h-[46px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-[4px] border border-accent-primary bg-accent-primary px-4 text-[13px] font-semibold text-white"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            <span>Filter{activeFilterCount > 0 ? ` (${activeFilterCount})` : ''}</span>
          </button>
        </div>
      </div>

      {/* Mobile Sort / Filter Bottom Sheet */}
      {mobileSheet !== 'none' && (
        <div
          role="presentation"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMobileSheet('none');
          }}
          className="fixed inset-0 z-[70] flex items-end bg-black/50 md:hidden"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-label={mobileSheet === 'sort' ? 'Atur urutan produk' : 'Filter produk'}
            className="flex max-h-[82dvh] w-full flex-col overflow-hidden rounded-t-2xl bg-pure"
          >
            <div className="flex items-center justify-between border-b border-border-subtle px-5 py-4">
              <p className="text-[15px] font-bold text-primary">
                {mobileSheet === 'sort' ? 'Atur urutan' : 'Filter kacamata'}
              </p>
              <button
                type="button"
                aria-label="Tutup panel"
                onClick={() => setMobileSheet('none')}
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center text-primary"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="overflow-y-auto px-5 py-4">
              {mobileSheet === 'sort' ? (
                <div className="space-y-2">
                  {SORT_OPTIONS.map((opt) => {
                    const active = sortBy === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => {
                          setSortBy(opt.key);
                          setMobileSheet('none');
                        }}
                        className={`flex min-h-[48px] w-full cursor-pointer items-center justify-between border px-4 text-sm font-semibold ${
                          active
                            ? 'border-primary bg-primary text-white'
                            : 'border-border-subtle bg-pure text-primary'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {active && <span className="text-xs">Aktif</span>}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="space-y-5">
                  {!hideShapeFilter && (
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-primary">Tipe / Bentuk</p>
                      <div className="flex flex-wrap gap-2">
                        {SHAPE_OPTIONS.map((opt) => (
                          <button
                            key={opt.key}
                            type="button"
                            onClick={() => setShapeFilter(opt.key)}
                            className={`min-h-[40px] cursor-pointer border px-3.5 text-xs font-semibold ${
                              shapeFilter === opt.key
                                ? 'border-primary bg-primary text-white'
                                : 'border-border-subtle bg-pure text-secondary'
                            }`}
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="space-y-2">
                    <p className="text-xs font-bold text-primary">Rentang Harga</p>
                    <div className="flex flex-wrap gap-2">
                      {PRICE_OPTIONS.map((opt) => (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => setPriceFilter(opt.key)}
                          className={`min-h-[40px] cursor-pointer border px-3.5 text-xs font-semibold ${
                            priceFilter === opt.key
                              ? 'border-primary bg-primary text-white'
                              : 'border-border-subtle bg-pure text-secondary'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-bold text-primary">Ukuran &amp; Berat</p>
                    <div className="flex flex-wrap gap-2">
                      {FIT_OPTIONS.map((opt) => (
                        <button
                          key={opt.key}
                          type="button"
                          onClick={() => setFitFilter(opt.key)}
                          className={`min-h-[40px] cursor-pointer border px-3.5 text-xs font-semibold ${
                            fitFilter === opt.key
                              ? 'border-primary bg-primary text-white'
                              : 'border-border-subtle bg-pure text-secondary'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-xs font-bold text-primary">Merek</p>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setBrandFilter('all')}
                        className={`min-h-[40px] cursor-pointer border px-3.5 text-xs font-semibold ${
                          brandFilter === 'all'
                            ? 'border-primary bg-primary text-white'
                            : 'border-border-subtle bg-pure text-secondary'
                        }`}
                      >
                        Semua
                      </button>
                      {brands.map((brand) => (
                        <button
                          key={brand}
                          type="button"
                          onClick={() => setBrandFilter(brand)}
                          className={`min-h-[40px] cursor-pointer border px-3.5 text-xs font-semibold ${
                            brandFilter === brand
                              ? 'border-primary bg-primary text-white'
                              : 'border-border-subtle bg-pure text-secondary'
                          }`}
                        >
                          {brand}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {mobileSheet === 'filter' && (
              <div className="flex items-center gap-2.5 border-t border-border-subtle bg-pure px-5 pt-3 pb-[calc(1rem+env(safe-area-inset-bottom))]">
                <button
                  type="button"
                  onClick={resetAll}
                  className="h-[46px] flex-1 cursor-pointer rounded-[6px] border border-border-mid bg-pure text-xs font-bold text-primary"
                >
                  Reset
                </button>
                <button
                  type="button"
                  onClick={() => setMobileSheet('none')}
                  className="h-[46px] flex-[2] cursor-pointer rounded-[4px] bg-accent-primary text-xs font-bold text-white"
                >
                  Tampilkan ({filtered.length} model)
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
