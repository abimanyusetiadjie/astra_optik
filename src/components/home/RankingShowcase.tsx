import { useMemo, useRef, useState } from 'react';
import { formatRupiah } from '../../lib/format';
import type { FrameProduct } from '../../types/optical';

interface RankingShowcaseProps {
  frames: FrameProduct[];
}

type PrimaryTab = 'ranking' | 'new' | 'staff';
type SubFilter = 'all' | 'optical' | 'sunglasses';

const PRIMARY_TABS: readonly { id: PrimaryTab; label: string }[] = [
  { id: 'ranking', label: 'Peringkat kacamata mingguan' },
  { id: 'new', label: 'Produk baru' },
  { id: 'staff', label: 'Rekomendasi staf' },
];

const SUB_FILTERS: readonly { id: SubFilter; label: string }[] = [
  { id: 'all', label: 'ALL' },
  { id: 'optical', label: 'OPTIK' },
  { id: 'sunglasses', label: 'SUNGLASSES' },
];

function CrownBadge({ rank }: { rank: number }) {
  const color =
    rank === 1 ? '#D6B84B' : rank === 2 ? '#A6B1B9' : rank === 3 ? '#B48853' : '#999999';
  return (
    <span
      className="inline-flex h-8 w-9 items-center justify-center"
      aria-label={`Peringkat ${rank}`}
    >
      <svg width="34" height="24" viewBox="0 0 36 26" fill="none" aria-hidden="true">
        <path
          d="M4 21L2 7L11 13L18 3L25 13L34 7L32 21H4Z"
          fill={color}
        />
        <circle cx="2" cy="6" r="1.8" fill={color} />
        <circle cx="18" cy="2.2" r="2" fill={color} />
        <circle cx="34" cy="6" r="1.8" fill={color} />
        <text
          x="18"
          y="18.2"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="10"
          fontWeight="700"
          fontFamily="Lato, sans-serif"
        >
          {rank}
        </text>
      </svg>
    </span>
  );
}

export default function RankingShowcase({ frames }: RankingShowcaseProps) {
  const [activeTab, setActiveTab] = useState<PrimaryTab>('ranking');
  const [subFilter, setSubFilter] = useState<SubFilter>('all');
  const trackRef = useRef<HTMLDivElement>(null);

  const items = useMemo(() => {
    let pool = [...frames];
    if (subFilter === 'optical') {
      pool = pool.filter((f) => f.shape !== 'sunglasses');
    } else if (subFilter === 'sunglasses') {
      pool = pool.filter((f) => f.shape === 'sunglasses');
    }

    if (activeTab === 'ranking') {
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
      aria-label="Peringkat kacamata populer"
      className="w-full bg-pure py-12 md:py-16"
    >
      <div className="mx-auto max-w-[1040px] px-4 md:px-6">
        {/* 3 Full-Width Underline Tabs (Exact Live Reference) */}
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
                className={`-mb-px flex min-h-[52px] cursor-pointer items-center justify-center border-b-2 px-1.5 py-2.5 text-center text-[12px] leading-snug transition-colors sm:text-[14px] md:text-[15px] ${
                  active
                    ? 'border-primary font-semibold text-primary'
                    : 'border-transparent font-normal text-muted hover:text-primary'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Centered Sub-Filter Row: ALL (Light Grey Box + Link-Blue Text) | OPTIK | SUNGLASSES */}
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
                className={`min-h-[34px] min-w-[68px] cursor-pointer px-4 text-[12px] font-medium tracking-[0.04em] transition-colors ${
                  active
                    ? 'bg-surface-alt text-ow-blue'
                    : 'bg-transparent text-secondary hover:text-primary'
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        {/* Horizontal Product Slider (2-Col Mobile / 3-Col Desktop + Right/Left Thin Arrows) */}
        <div className="relative mt-6 md:mt-8">
          <button
            type="button"
            onClick={() => scrollTrack(-1)}
            aria-label="Geser produk ke kiri"
            className="absolute top-[40%] -left-2 z-10 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center text-muted transition-colors hover:text-primary md:inline-flex"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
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
                return (
                  <a
                    key={frame.id}
                    href={`/koleksi/${frame.slug}`}
                    className="group flex w-[47%] shrink-0 snap-start flex-col items-center text-center sm:w-[44%] md:w-[calc((100%-48px)/3)]"
                  >
                    {/* Top-Left Crown Badge Area */}
                    <div className="flex h-8 w-full items-center justify-start">
                      {activeTab === 'ranking' && index < 3 ? (
                        <CrownBadge rank={index + 1} />
                      ) : (
                        <span className="text-[11px] font-medium text-muted">
                          {activeTab === 'staff' ? `${frame.dimensions.weightGrams}g` : ''}
                        </span>
                      )}
                    </div>

                    {/* Clean White Product Image */}
                    <div className="mt-1 flex aspect-[16/10] w-full items-center justify-center overflow-hidden bg-pure px-2 py-2">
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

                    {/* Centered Metadata: Model Code -> Brand -> Price */}
                    <p className="mt-3 line-clamp-1 text-[11px] text-muted">
                      {frame.modelName}
                    </p>
                    <p className="mt-0.5 text-[13px] font-medium tracking-[0.03em] text-primary uppercase md:text-[14px]">
                      {frame.brand}
                    </p>
                    <p className="price-tabular mt-1 text-[12px] text-secondary">
                      {formatRupiah(frame.basePrice)}
                    </p>
                  </a>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={() => scrollTrack(1)}
            aria-label="Geser produk ke kanan"
            className="absolute top-[40%] right-0 z-10 inline-flex h-10 w-8 -translate-y-1/2 cursor-pointer items-center justify-center text-muted transition-colors hover:text-primary md:-right-2 md:w-10"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="13 6 19 12 13 18" />
            </svg>
          </button>
        </div>

        {/* Centered Sharp 0px Outline Button (Exact 298x50px Reference) */}
        <div className="mt-9 flex justify-center md:mt-11">
          <a href="/kacamata" className="ow-btn-rect">
            Baca lebih lanjut
          </a>
        </div>
      </div>
    </section>
  );
}
