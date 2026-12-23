import { useRef, useState } from 'react';
import { formatRupiah } from '../../lib/format';
import type { FrameProduct } from '../../types/optical';

interface JinsTrendCarouselProps {
  frames: FrameProduct[];
}

const TRENDING_SLUGS = [
  'astra-essentials-kuro-square',
  'moscot-lemtosh-optical',
  'rayban-rx5154-clubmaster',
  'boss-1458-titanium',
  'oakley-oo9102-holbrook-sun',
] as const;

export default function JinsTrendCarousel({ frames }: JinsTrendCarouselProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const [scrollRatio, setScrollRatio] = useState(0);

  const trendingFrames = TRENDING_SLUGS.map((slug) => frames.find((f) => f.slug === slug)).filter(
    (f): f is FrameProduct => Boolean(f)
  );

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) {
      setScrollRatio(0);
      return;
    }
    setScrollRatio(Math.min(1, Math.max(0, el.scrollLeft / maxScroll)));
  };

  return (
    <section
      aria-labelledby="jins-trend-heading"
      className="border-b border-border-subtle bg-canvas py-9 md:py-12"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6">
        {/* JINS-Inspired Calm Uppercase Header */}
        <div className="flex flex-col items-center justify-between gap-1.5 text-center md:flex-row md:text-left">
          <div>
            <h2
              id="jins-trend-heading"
              className="font-sans text-[20px] font-medium tracking-[0.06em] text-primary uppercase sm:text-[24px]"
            >
              Pilihan Bulan Ini
            </h2>
          </div>
          <a
            href="/kacamata"
            className="inline-flex min-h-[36px] items-center text-xs font-medium text-secondary transition-colors hover:text-primary"
          >
            Jelajahi Semua Model ›
          </a>
        </div>

        {/* Pure White-Space Product-First Horizontal Carousel (JINS THIS MONTH'S TREND Discipline) */}
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="no-scrollbar -mx-4 mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:gap-5 sm:px-0"
        >
          {trendingFrames.map((frame) => {
            const variant = frame.variants.find((v) => v.inStock) ?? frame.variants[0];
            if (!variant) return null;

            return (
              <article
                key={frame.id}
                className="group w-[68vw] max-w-[260px] shrink-0 snap-start sm:w-[250px] md:w-[270px]"
              >
                <a
                  href={`/koleksi/${frame.slug}`}
                  aria-label={`${frame.brand} ${frame.modelName} — ${formatRupiah(frame.basePrice)}`}
                  className="block"
                >
                  <div className="aspect-[4/3] overflow-hidden rounded-2xl bg-surface transition-shadow duration-300 group-hover:shadow-[0_12px_28px_rgba(0,0,0,0.07)]">
                    <img
                      src={variant.frontImage}
                      alt={`${frame.brand} ${frame.modelName} tampak studio`}
                      width="900"
                      height="675"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="mt-3.5 space-y-1 text-center">
                    <p className="text-[10.5px] font-medium tracking-[0.12em] text-muted uppercase">
                      {frame.brand} · {frame.dimensions.lensWidthMm}□{frame.dimensions.bridgeMm} ·{' '}
                      {frame.dimensions.weightGrams}g
                    </p>
                    <h3 className="truncate text-[13.5px] font-semibold tracking-[0.01em] text-primary">
                      {frame.modelName}
                    </h3>
                    <p className="price-tabular text-[14px] font-medium text-secondary">
                      {formatRupiah(frame.basePrice)}
                    </p>
                  </div>
                </a>
              </article>
            );
          })}
        </div>

        {/* Crisp JINS Scroll Progress Bar (Mobile & Tablet Cue) */}
        <div
          aria-hidden="true"
          className="mx-auto mt-5 h-[2.5px] w-full max-w-[260px] overflow-hidden rounded-full bg-border-subtle lg:hidden"
        >
          <div
            style={{
              width: '36%',
              transform: `translateX(${scrollRatio * 178}%)`,
            }}
            className="h-full rounded-full bg-primary transition-transform duration-100"
          />
        </div>
      </div>
    </section>
  );
}
