import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { storeConfig } from '../../data/store';

interface HeroSlide {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
}

const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: 'all-in-crmc',
    tag: `${storeConfig.brandName.toUpperCase()} · PORIS INDAH & CABANG LAINNYA`,
    title: 'Frame Mulai Rp250rb, Gratis Lensa CRMC.',
    subtitle: 'Beli bingkai langsung termasuk lensa standar CRMC Rp0 & cek mata presisi gratis.',
    ctaLabel: 'Lihat Kacamata',
    ctaHref: '#koleksi',
    image: '/images/hero/hero-editorial.webp',
    imageAlt: `Koleksi kacamata multi-brand original di ${storeConfig.brandName}`,
    objectPosition: 'object-center',
  },
  {
    id: 'ultra-light',
    tag: 'ULTRA-LIGHT · 12–15 GRAM',
    title: 'Ringan di Hidung. Nyaman Seharian.',
    subtitle: 'Bingkai Beta-Titanium & Ultem lentur untuk kerja lama di depan layar.',
    ctaLabel: 'Koleksi Ringan',
    ctaHref: '/kacamata?fit=lightweight',
    image: '/images/categories/cat-optical.webp',
    imageAlt: 'Koleksi kacamata ringan titanium dan ultem',
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 'sun-polarized',
    tag: 'SUNGLASSES · UV 400 POLARIZED',
    title: 'Teduh di Jalan. Bisa Pasang Minus.',
    subtitle: 'Koleksi sunglasses polarized original mulai Rp350rb dengan opsi lensa minus berwarna.',
    ctaLabel: 'Lihat Sunglasses',
    ctaHref: '/kacamata-hitam',
    image: '/images/categories/cat-sunglasses.webp',
    imageAlt: 'Koleksi kacamata hitam polarized',
    objectPosition: 'object-[50%_20%]',
  },
];

export default function HeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartXRef = useRef<number | null>(null);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  }, []);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(goNext, 6000);
    return () => window.clearInterval(timer);
  }, [isPaused, goNext]);

  return (
    <section
      id="main"
      aria-label="Banner kampanye utama"
      className="bg-canvas px-3 pt-3 pb-2 sm:px-5 sm:pt-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-[1380px]">
        {/* Modern Rounded Full-Bleed Sliding Frame */}
        <div
          className="relative overflow-hidden rounded-[24px] bg-surface sm:rounded-[30px]"
          onTouchStart={(e) => {
            touchStartXRef.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            const startX = touchStartXRef.current;
            const endX = e.changedTouches[0]?.clientX ?? null;
            touchStartXRef.current = null;
            if (startX === null || endX === null) return;
            const delta = endX - startX;
            if (Math.abs(delta) > 45) {
              if (delta < 0) goNext();
              else goPrev();
            }
          }}
        >
          <div
            style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
            className="flex transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isFirst = idx === 0;
              const HeadingTag = isFirst ? 'h1' : 'h2';

              return (
                <div
                  key={slide.id}
                  aria-hidden={idx !== activeIndex}
                  className="relative min-w-full shrink-0"
                >
                  <div className="relative h-[400px] min-[390px]:h-[440px] w-full sm:h-[490px] lg:h-[540px]">
                    {isFirst ? (
                      <img
                        src={slide.image}
                        alt={slide.imageAlt}
                        width="1600"
                        height="920"
                        loading="eager"
                        fetchPriority="high"
                        className={`h-full w-full object-cover ${slide.objectPosition}`}
                      />
                    ) : (
                      <img
                        src={slide.image}
                        alt={slide.imageAlt}
                        width="1600"
                        height="920"
                        loading="lazy"
                        decoding="async"
                        className={`h-full w-full object-cover ${slide.objectPosition}`}
                      />
                    )}

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/82 via-black/36 to-black/10 sm:bg-gradient-to-r sm:from-black/72 sm:via-black/30 sm:to-transparent"
                    />

                    <div className="absolute inset-0 flex items-end p-5 pb-7 sm:items-center sm:p-12 lg:p-16">
                      <div className="w-full max-w-lg space-y-3 text-white sm:space-y-4">
                        <p className="text-[10.5px] font-semibold tracking-[0.16em] text-white/80 uppercase">
                          {slide.tag}
                        </p>

                        <HeadingTag className="font-sans text-[26px] font-semibold leading-[1.15] tracking-[-0.02em] text-white sm:text-[40px] lg:text-[46px]">
                          {slide.title}
                        </HeadingTag>

                        <p className="max-w-md text-[13.5px] font-normal leading-relaxed text-white/88 sm:text-[15px]">
                          {slide.subtitle}
                        </p>

                        <div className="flex flex-col gap-2.5 pt-1 sm:flex-row sm:items-center">
                          <a
                            href={slide.ctaHref}
                            tabIndex={idx === activeIndex ? 0 : -1}
                            className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full bg-pure px-6 py-2.5 text-[13px] font-semibold text-primary transition-transform active:scale-[0.98] hover:-translate-y-0.5 sm:w-auto sm:px-7"
                          >
                            {slide.ctaLabel} <span aria-hidden="true" className="ml-1.5">›</span>
                          </a>

                          <button
                            type="button"
                            onClick={() =>
                              window.dispatchEvent(new CustomEvent('open-booking-modal'))
                            }
                            tabIndex={idx === activeIndex ? 0 : -1}
                            className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-full border border-white/70 bg-black/30 px-6 py-2.5 text-[13px] font-medium text-white transition-all active:scale-[0.98] hover:bg-pure hover:text-primary sm:w-auto"
                          >
                            Booking Cek Mata Gratis
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile Swipe Counter Badge */}
          <span
            aria-hidden="true"
            className="price-tabular pointer-events-none absolute top-3.5 right-3.5 z-20 rounded-full bg-black/45 px-2.5 py-1 text-[10.5px] font-semibold text-white sm:hidden"
          >
            {activeIndex + 1} / {HERO_SLIDES.length}
          </span>

          {/* Desktop Circular Arrows */}
          <button
            type="button"
            onClick={goPrev}
            aria-label="Slide banner sebelumnya"
            className="absolute top-1/2 left-4 z-20 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-pure/90 text-primary shadow-sm transition-transform hover:scale-105 sm:inline-flex"
          >
            <ChevronLeft className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={goNext}
            aria-label="Slide banner berikutnya"
            className="absolute top-1/2 right-4 z-20 hidden h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-pure/90 text-primary shadow-sm transition-transform hover:scale-105 sm:inline-flex"
          >
            <ChevronRight className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
          </button>

          {/* Compact Pill Dots Inside Bottom Center */}
          <div
            role="tablist"
            aria-label="Navigasi slide utama"
            className="absolute inset-x-0 bottom-3 z-20 hidden items-center justify-center gap-1.5 sm:flex"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  aria-label={`Banner ${idx + 1}: ${slide.title}`}
                  onClick={() => setActiveIndex(idx)}
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      isActive ? 'w-6 bg-pure' : 'w-1.5 bg-pure/50 hover:bg-pure/80'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile Dots + Ultra-Clean 1-Line Value Pill Strip */}
        <div className="mt-3 flex flex-col items-center gap-2.5 sm:mt-4">
          <div role="tablist" aria-label="Navigasi slide mobile" className="flex items-center gap-1 sm:hidden">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={`Slide ${idx + 1}`}
                onClick={() => setActiveIndex(idx)}
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center"
              >
                <span
                  className={`block h-1.5 rounded-full transition-all ${
                    idx === activeIndex ? 'w-5 bg-primary' : 'w-1.5 bg-border-mid'
                  }`}
                />
              </button>
            ))}
          </div>

          <div className="no-scrollbar flex w-full items-center justify-start gap-2 overflow-x-auto pb-1 sm:justify-center sm:overflow-visible">
            <span className="shrink-0 rounded-full bg-surface px-3.5 py-1.5 text-[11.5px] font-medium text-primary">
              Lensa CRMC <strong>Rp0</strong>
            </span>
            <span className="shrink-0 rounded-full bg-surface px-3.5 py-1.5 text-[11.5px] font-medium text-primary">
              Gratis Cek Mata
            </span>
            <span className="shrink-0 rounded-full bg-surface px-3.5 py-1.5 text-[11.5px] font-medium text-primary">
              Garansi Adaptasi 14 Hari
            </span>
            <span className="shrink-0 rounded-full bg-surface px-3.5 py-1.5 text-[11.5px] font-medium text-primary">
              Siap Reimburse Kantor
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
