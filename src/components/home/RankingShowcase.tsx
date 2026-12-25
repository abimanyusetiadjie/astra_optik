import { useMemo, useRef, useState } from 'react';
import { formatRupiah } from '../../lib/format';
import type { FrameProduct } from '../../types/optical';

interface RankingShowcaseProps {
  frames: FrameProduct[];
}

type PrimaryTab = 'popular' | 'new' | 'optometrist';
type SubFilter = 'all' | 'optical' | 'sunglasses';

const PRIMARY_TABS: readonly { id: PrimaryTab; label: string }[] = [
  { id: 'popular', label: 'Paling Diminati' },
  { id: 'new', label: 'Harga Terjangkau' },
  { id: 'optometrist', label: 'Pilihan Ringan' },
];

const SUB_FILTERS: readonly { id: SubFilter; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'optical', label: 'Optik' },
  { id: 'sunglasses', label: 'Sunglasses' },
];

function shortMaterialLabel(material: string): string {
  const lower = material.toLowerCase();
  if (lower.includes('titanium')) return 'Beta-Titanium';
  if (lower.includes('ultem') || lower.includes('tr90')) return 'Ultem Ringan';
  if (lower.includes('metal') && lower.includes('acetate')) return 'Acetate & Metal';
  if (lower.includes('acetate')) return 'Acetate';
  return 'Metal';
}

export default function RankingShowcase({ frames }: RankingShowcaseProps) {
  const [activeTab, setActiveTab] = useState<PrimaryTab>('popular');
  const [subFilter, setSubFilter] = useState<SubFilter>('all');
  const trackRef = useRef<HTMLDivElement>(null);

  const items = useMemo(() => {
    let pool = [...frames];
    if (subFilter === 'optical') {
      pool = pool.filter((f) => f.shape !== 'sunglasses');
    } else if (subFilter === 'sunglasses') {
      pool = pool.filter((f) => f.shape === 'sunglasses');
    }

    if (activeTab === 'popular') {
      pool.sort((a, b) => a.featuredOrder - b.featuredOrder);
    } else if (activeTab === 'new') {
      pool.sort((a, b) => a.basePrice - b.basePrice);
    } else {
      pool.sort((a, b) => a.dimensions.weightGrams - b.dimensions.weightGrams);
    }
    return pool.slice(0, 8);
  }, [frames, activeTab, subFilter]);

  const scrollTrack = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(260, Math.round(el.clientWidth * 0.75));
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  return (
    <section
      id="ranking"
      aria-label="Koleksi kacamata pilihan"
      className="w-full bg-pure py-12 md:py-16"
    >
      <div className="mx-auto max-w-[1060px] px-4 md:px-6">
        <div className="mb-4 text-center">
          <p className="spec-index">01 / KOLEKSI TERKURASI</p>
        </div>

        {/* 3 Full-Width Underline Tabs (Deep Forest Active Indicator) */}
        <div
          role="tablist"
          aria-label="Kategori pilihan produk"
          className="grid grid-cols-3 border-b border-border-subtle"
        >
          {PRIMARY_TABS.map((tab) => {
            const active = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveTab(tab.id);
                  if (trackRef.current) trackRef.current.scrollLeft = 0;
                }}
                className={`-mb-px flex min-h-[48px] cursor-pointer items-center justify-center border-b-2 px-1.5 py-2.5 text-center text-[12.5px] leading-snug transition-colors sm:text-[14px] md:text-[15px] ${
                  active
                    ? 'border-accent-primary font-semibold text-primary'
                    : 'border-transparent font-normal text-muted hover:text-primary'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Centered Sub-Filter Row */}
        <div className="mt-5 flex items-center justify-center gap-2 sm:mt-6 sm:gap-3">
          {SUB_FILTERS.map((filter) => {
            const active = filter.id === subFilter;
            return (
              <button
                key={filter.id}
                type="button"
                aria-pressed={active}
                onClick={() => {
                  setSubFilter(filter.id);
                  if (trackRef.current) trackRef.current.scrollLeft = 0;
                }}
                className={`min-h-[34px] cursor-pointer rounded-[2px] px-4 text-[12px] font-semibold transition-colors ${
                  active
                    ? 'bg-slate-tint text-accent-primary'
                    : 'bg-transparent text-secondary hover:text-primary'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Horizontal Product Slider (2-Col Mobile / Exact 3-Col Desktop — Bespoke Optical Index Labels) */}
        <div className="relative mt-6 md:mt-8">
          <button
            type="button"
            onClick={() => scrollTrack(-1)}
            aria-label="Geser produk ke kiri"
            className="absolute top-[42%] -left-2 z-10 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center text-muted transition-colors hover:text-accent-primary md:inline-flex"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="11 18 5 12 11 6" />
            </svg>
          </button>

          <div className="md:mx-9">
            <div
              ref={trackRef}
              className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-2 md:gap-6 md:px-0"
            >
              {items.map((frame, index) => {
                const primaryVariant = frame.variants[0];
                const rankLabel = `NO. 0${index + 1}`;
                return (
                  <a
                    key={frame.id}
                    href={`/koleksi/${frame.slug}`}
                    className="group flex w-[47%] shrink-0 snap-start flex-col text-left sm:w-[44%] md:w-[calc((100%-48px)/3)]"
                  >
                    {/* Bespoke Optical Specification Index Header (Zero Cartoon Crowns) */}
                    <div className="flex items-center justify-between border-b border-border-subtle pb-1.5">
                      <span className="price-tabular text-[10.5px] font-bold tracking-[0.14em] text-accent-warm">
                        {index < 3 ? rankLabel : `0${index + 1}`}
                      </span>
                      <span className="price-tabular text-[10.5px] text-muted">
                        {frame.dimensions.weightGrams}g
                      </span>
                    </div>

                    {/* Clean Mineral-Tinted Studio Image Frame */}
                    <div className="mt-2.5 flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-surface p-3">
                      <img
                        src={primaryVariant?.frontImage ?? ''}
                        alt={`${frame.brand} ${frame.modelName}`}
                        width="312"
                        height="195"
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>

                    {/* Crisp Left-Aligned Optical Metadata */}
                    <div className="mt-3 space-y-0.5">
                      <p className="text-[11px] font-semibold tracking-[0.08em] text-accent-primary uppercase">
                        {frame.brand}
                      </p>
                      <p className="line-clamp-1 text-[13.5px] font-semibold text-primary group-hover:underline underline-offset-4 md:text-[14px]">
                        {frame.modelName}
                      </p>
                      <p className="text-[11px] text-muted">
                        {shortMaterialLabel(frame.material)} · Gratis CRMC
                      </p>
                      <p className="price-tabular pt-1 text-[13.5px] font-bold text-primary">
                        {formatRupiah(frame.basePrice)}
                      </p>
                    </div>
                  </a>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => scrollTrack(1)}
            aria-label="Geser produk ke kanan"
            className="absolute top-[42%] right-0 z-10 inline-flex h-10 w-8 -translate-y-1/2 cursor-pointer items-center justify-center text-muted transition-colors hover:text-accent-primary md:-right-2 md:w-10"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="13 6 19 12 13 18" />
            </svg>
          </button>
        </div>

        <div className="mt-9 flex justify-center md:mt-11">
          <a href="/kacamata" className="ow-btn-rect">
            Lihat Semua Koleksi →
          </a>
        </div>
      </div>
    </section>
  );
}
