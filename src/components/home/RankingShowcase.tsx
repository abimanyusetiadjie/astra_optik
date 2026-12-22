import { useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { formatRupiah } from '../../lib/format';
import type { FrameProduct } from '../../types/optical';

interface RankingShowcaseProps {
  frames: FrameProduct[];
}

type MainTab = 'weekly' | 'new' | 'staff';
type AudienceTab = 'all' | 'men' | 'women';

const MAIN_TABS: readonly { id: MainTab; label: string }[] = [
  { id: 'weekly', label: 'Peringkat kacamata mingguan' },
  { id: 'new', label: 'Produk baru' },
  { id: 'staff', label: 'Rekomendasi staf' },
];

const AUDIENCE_TABS: readonly { id: AudienceTab; label: string }[] = [
  { id: 'all', label: 'ALL' },
  { id: 'men', label: 'MEN' },
  { id: 'women', label: 'WOMEN' },
];

// Realistic audience tagging matching each curated multi-brand frame's silhouette & sizing
const MEN_SLUGS = new Set([
  'rayban-rx5154-clubmaster',
  'new-balance-nb09284-ultralight',
  'boss-1458-titanium',
  'oakley-oo9102-holbrook-sun',
  'moscot-lemtosh-optical',
]);

const WOMEN_SLUGS = new Set([
  'moscot-lemtosh-optical',
  'levis-lv5016-heritage-round',
  'rayban-rx5154-clubmaster',
  'new-balance-nb09284-ultralight',
  'boss-1458-titanium',
]);

export default function RankingShowcase({ frames }: RankingShowcaseProps) {
  const [mainTab, setMainTab] = useState<MainTab>('weekly');
  const [audienceTab, setAudienceTab] = useState<AudienceTab>('all');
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

  const trackRef = useRef<HTMLDivElement | null>(null);

  const displayedFrames = useMemo(() => {
    let list = [...frames];

    if (audienceTab === 'men') {
      list = list.filter((f) => MEN_SLUGS.has(f.slug));
    } else if (audienceTab === 'women') {
      list = list.filter((f) => WOMEN_SLUGS.has(f.slug));
    }

    if (mainTab === 'weekly') {
      list.sort((a, b) => a.featuredOrder - b.featuredOrder);
    } else if (mainTab === 'new') {
      // Showcase newer sleek titanium, lightweight & sunglasses models first
      const newOrder = [
        'boss-1458-titanium',
        'oakley-oo9102-holbrook-sun',
        'new-balance-nb09284-ultralight',
        'levis-lv5016-heritage-round',
        'moscot-lemtosh-optical',
        'rayban-rx5154-clubmaster',
      ];
      list.sort((a, b) => newOrder.indexOf(a.slug) - newOrder.indexOf(b.slug));
    } else {
      // Staff favorites: lightest & most versatile daily optician picks first
      const staffOrder = [
        'new-balance-nb09284-ultralight',
        'moscot-lemtosh-optical',
        'boss-1458-titanium',
        'rayban-rx5154-clubmaster',
        'levis-lv5016-heritage-round',
        'oakley-oo9102-holbrook-sun',
      ];
      list.sort((a, b) => staffOrder.indexOf(a.slug) - staffOrder.indexOf(b.slug));
    }

    return list;
  }, [frames, mainTab, audienceTab]);

  const scrollTrack = (direction: 'prev' | 'next') => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.72));
    el.scrollBy({ left: direction === 'next' ? step : -step, behavior: 'smooth' });
  };

  return (
    <section
      id="ranking"
      aria-label="Peringkat kacamata dan rekomendasi"
      className="scroll-mt-20 bg-canvas pt-6 pb-16 md:pt-10 md:pb-20"
    >
      <div className="mx-auto max-w-[1296px] px-5 md:px-8">
        {/* Exact OWNDAYS 3-Tab Header Bar (.l-ranking .nav-tabs) */}
        <div
          role="tablist"
          aria-label="Kategori peringkat kacamata"
          className="mx-auto grid max-w-3xl grid-cols-3 border-b border-border-subtle"
        >
          {MAIN_TABS.map((tab) => {
            const isActive = mainTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setMainTab(tab.id);
                  trackRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
                }}
                className={`relative flex min-h-[46px] cursor-pointer items-center justify-center px-1.5 py-2.5 text-center text-[11px] leading-tight tracking-[0.01em] transition-colors sm:min-h-[48px] sm:px-2 sm:py-3 sm:text-[14px] sm:leading-snug sm:tracking-[0.02em] md:text-[15px] ${
                  isActive
                    ? 'font-medium text-primary after:absolute after:inset-x-0 after:-bottom-[1px] after:h-[3px] after:bg-primary'
                    : 'font-normal text-[#AAAAB4] hover:text-primary'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Exact OWNDAYS Sub-Tabs: ALL | MEN | WOMEN (.l-product__tab) */}
        <div
          role="tablist"
          aria-label="Filter gender atau gaya"
          className="mt-6 flex items-center justify-center gap-6 sm:gap-10"
        >
          {AUDIENCE_TABS.map((sub) => {
            const isActive = audienceTab === sub.id;
            return (
              <button
                key={sub.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setAudienceTab(sub.id);
                  trackRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
                }}
                className={`min-h-[40px] cursor-pointer px-3 text-[12.5px] tracking-[0.1em] uppercase transition-colors ${
                  isActive
                    ? 'font-semibold text-primary underline decoration-primary decoration-2 underline-offset-8'
                    : 'font-normal text-muted hover:text-primary'
                }`}
              >
                {sub.label}
              </button>
            );
          })}
        </div>

        {/* Horizontal Interactive Product Slider Track with Edge Arrows */}
        <div className="relative mt-8">
          <button
            type="button"
            onClick={() => scrollTrack('prev')}
            aria-label="Geser produk ke kiri"
            className="absolute top-[34%] -left-3 z-20 hidden h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-pure text-primary shadow-sm transition-colors hover:border-primary hover:bg-surface lg:inline-flex"
          >
            <ChevronLeft className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => scrollTrack('next')}
            aria-label="Geser produk ke kanan"
            className="absolute top-[34%] -right-3 z-20 hidden h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border-subtle bg-pure text-primary shadow-sm transition-colors hover:border-primary hover:bg-surface lg:inline-flex"
          >
            <ChevronRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
          </button>

          <div
            ref={trackRef}
            className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-3.5 overflow-x-auto px-5 pb-2 sm:mx-0 sm:gap-5 sm:px-0 lg:gap-6"
          >
            {displayedFrames.map((frame, index) => {
              const activeVariantId = selectedVariantByFrame[frame.id] ?? frame.variants[0]?.id;
              const activeVariant =
                frame.variants.find((v) => v.id === activeVariantId) ?? frame.variants[0];
              if (!activeVariant) return null;

              const rankNum = index + 1;

              return (
                <article
                  key={`${mainTab}-${audienceTab}-${frame.id}`}
                  className="group w-[68vw] max-w-[248px] shrink-0 snap-start sm:w-[44vw] sm:max-w-[310px] lg:w-[calc(25%-18px)] lg:max-w-none"
                >
                  {/* Ranking Number + Studio/Model Image */}
                  <div className="relative">
                    {mainTab === 'weekly' && (
                      <span
                        aria-label={`Peringkat ${rankNum}`}
                        className={`price-tabular absolute top-2.5 left-2.5 z-10 inline-flex h-7 w-7 items-center justify-center rounded-full text-[12px] font-semibold ${
                          rankNum === 1
                            ? 'bg-primary text-white'
                            : rankNum === 2
                              ? 'bg-neutral-600 text-white'
                              : rankNum === 3
                                ? 'bg-accent-warm text-white'
                                : 'border border-border-subtle bg-pure text-primary'
                        }`}
                      >
                        {rankNum}
                      </span>
                    )}

                    <a
                      href={`/koleksi/${frame.slug}`}
                      aria-label={`Lihat detail ${frame.brand} ${frame.modelName}`}
                      className="relative block aspect-[4/3] overflow-hidden bg-surface-alt"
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
                        alt={`${frame.brand} ${frame.modelName} warna ${activeVariant.name} dipakai model`}
                        width="900"
                        height="675"
                        loading="lazy"
                        decoding="async"
                        aria-hidden="true"
                        className="absolute inset-0 h-full w-full object-cover object-top opacity-0 transition-all duration-400 group-hover:scale-[1.03] group-hover:opacity-100"
                      />
                    </a>
                  </div>

                  {/* Minimalist OWNDAYS Product Metadata */}
                  <div className="mt-3.5 space-y-2 text-center">
                    {/* Interactive Swatch Row */}
                    <div
                      role="group"
                      aria-label={`Pilihan warna ${frame.brand} ${frame.modelName}`}
                      className="flex items-center justify-center gap-1"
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
                            aria-label={`Pilih warna ${variant.name} untuk ${frame.brand} ${frame.modelName}`}
                            aria-pressed={isSelected}
                            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full transition-transform hover:scale-110"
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

                    <div className="space-y-0.5">
                      <p className="text-[11px] tracking-[0.12em] text-muted uppercase">
                        {frame.brand}
                      </p>
                      <h3 className="truncate text-[14px] font-medium text-primary">
                        <a
                          href={`/koleksi/${frame.slug}`}
                          className="transition-opacity hover:opacity-65"
                        >
                          {frame.modelName}
                        </a>
                      </h3>
                    </div>

                    <p className="price-tabular text-[15px] font-semibold text-primary">
                      {formatRupiah(frame.basePrice)}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex justify-center sm:mt-10">
          <a href="#search-frame" className="ow-btn-pill w-full max-w-[280px] sm:w-auto sm:min-w-[240px]">
            <span>Baca lebih lanjut</span>
            <span aria-hidden="true">›</span>
          </a>
        </div>
      </div>
    </section>
  );
}
