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
    tag: `${storeConfig.brandName.toUpperCase()} · PORIS INDAH`,
    title: 'Frame Mulai Rp250rb, Gratis Lensa CRMC.',
    subtitle: 'Sudah termasuk lensa standar CRMC Rp0 & cek mata presisi gratis.',
    ctaLabel: 'Lihat Kacamata',
    ctaHref: '#koleksi',
    image: '/images/hero/hero-editorial.webp',
    imageAlt: `Koleksi kacamata multi-brand original di ${storeConfig.brandName}`,
    objectPosition: 'object-[52%_20%] sm:object-center',
  },
  {
    id: 'ultra-light',
    tag: 'ULTRA-LIGHT · 12–15 GRAM',
    title: 'Ringan di Hidung. Nyaman Seharian.',
    subtitle: 'Bingkai Beta-Titanium & Ultem lentur untuk kerja di depan layar.',
    ctaLabel: 'Koleksi Ringan',
    ctaHref: '/kacamata?fit=lightweight',
    image: '/images/categories/cat-optical.webp',
    imageAlt: 'Koleksi kacamata ringan titanium dan ultem',
    objectPosition: 'object-[50%_18%]',
  },
  {
    id: 'sun-polarized',
    tag: 'SUNGLASSES · UV 400 POLARIZED',
    title: 'Teduh di Jalan. Bisa Pasang Minus.',
    subtitle: 'Sunglasses polarized original mulai Rp350rb dengan opsi lensa minus.',
    ctaLabel: 'Lihat Sunglasses',
    ctaHref: '/kacamata-hitam',
    image: '/images/categories/cat-sunglasses.webp',
    imageAlt: 'Koleksi kacamata hitam polarized',
    objectPosition: 'object-[50%_18%]',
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
      className="bg-canvas px-0 pt-0 pb-0 sm:px-5 sm:pt-4 sm:pb-2"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      <div className="mx-auto max-w-[1380px]">
        {/* Full-Bleed Mobile / Rounded Desktop Hero Slider (Strict 100% Slide Width — Zero Split) */}
        <div
          className="relative w-full overflow-hidden bg-surface sm:rounded-[28px]"
          onTouchStart={(e) => {
            touchStartXRef.current = e.touches[0]?.clientX ?? null;
          }}
          onTouchEnd={(e) => {
            const startX = touchStartXRef.current;
            const endX = e.changedTouches[0]?.clientX ?? null;
            touchStartXRef.current = null;
            if (startX === null || endX === null) return;
            const delta = endX - startX;
            if (Math.abs(delta) > 40) {
              if (delta < 0) goNext();
              else goPrev();
            }
          }}
        >
          <div
            style={{ transform: `translate3d(-${activeIndex * 100}%, 0, 0)` }}
            className="flex w-full transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]"
          >
            {HERO_SLIDES.map((slide, idx) => {
              const isFirst = idx === 0;
              const HeadingTag = isFirst ? 'h1' : 'h2';

              return (
                <div
                  key={slide.id}
                  aria-hidden={idx !== activeIndex}
                  className="relative w-full min-w-full max-w-full flex-[0_0_100%] shrink-0 overflow-hidden"
                >
                  <div className="relative h-[345px] min-[390px]:h-[370px] w-full sm:h-[490px] lg:h-[540px]">
                    {/* Absolute Image prevents intrinsic 1600x920 width from expanding flex slide */}
                    {isFirst ? (
                      <img
                        src={slide.image}
                        alt={slide.imageAlt}
                        width="1600"
                        height="920"
                        loading="eager"
                        fetchPriority="high"
                        className={`absolute inset-0 h-full w-full object-cover ${slide.objectPosition}`}
                      />
                    ) : (
                      <img
                        src={slide.image}
                        alt={slide.imageAlt}
                        width="1600"
                        height="920"
                        loading="lazy"
                        decoding="async"
                        className={`absolute inset-0 h-full w-full object-cover ${slide.objectPosition}`}
                      />
                    )}

                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/84 via-black/32 to-black/5 sm:bg-gradient-to-r sm:from-black/74 sm:via-black/30 sm:to-transparent"
                    />

                    <div className="absolute inset-0 flex items-end px-4 pt-6 pb-11 sm:items-center sm:p-12 lg:p-16">
                      <div className="w-full max-w-full space-y-2 text-white sm:max-w-lg sm:space-y-4">
                        <p className="text-[10px] font-semibold tracking-[0.15em] text-white/85 uppercase sm:text-[11px]">
                          {slide.tag}
                        </p>

                        <HeadingTag className="font-sans text-[22px] font-semibold leading-[1.18] tracking-[-0.02em] text-white sm:text-[40px] lg:text-[46px]">
                          {slide.title}
                        </HeadingTag>

                        <p className="max-w-md text-[12.5px] font-normal leading-snug text-white/90 sm:text-[15px] sm:leading-relaxed">
                          {slide.subtitle}
                        </p>

                        {/* Compact Single-Row Action Bar on Mobile, Expanded on Desktop */}
                        <div className="flex flex-row items-center gap-2 pt-1.5 sm:gap-2.5 sm:pt-2">
                          <a
                            href={slide.ctaHref}
                            tabIndex={idx === activeIndex ? 0 : -1}
                            className="inline-flex min-h-[40px] flex-1 items-center justify-center whitespace-nowrap rounded-full bg-pure px-4 py-2 text-[12px] font-semibold text-primary transition-transform active:scale-[0.98] hover:-translate-y-0.5 sm:min-h-[44px] sm:flex-none sm:px-7 sm:text-[13px]"
                          >
                            <span>{slide.ctaLabel}</span>
                            <span aria-hidden="true" className="ml-1">
                              ›
                            </span>
                          </a>

                          <button
                            type="button"
                            onClick={() =>
                              window.dispatchEvent(new CustomEvent('open-booking-modal'))
                            }
                            tabIndex={idx === activeIndex ? 0 : -1}
                            className="inline-flex min-h-[40px] flex-1 cursor-pointer items-center justify-center whitespace-nowrap rounded-full border border-white/75 bg-black/35 px-3.5 py-2 text-[12px] font-medium text-white transition-all active:scale-[0.98] hover:bg-pure hover:text-primary sm:min-h-[44px] sm:flex-none sm:px-6 sm:text-[13px]"
                          >
                            <span className="sm:hidden">Cek Mata Gratis</span>
                            <span className="hidden sm:inline">Booking Cek Mata Gratis</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile Compact Slide Counter (Top-Right) */}
          <span
            aria-hidden="true"
            className="price-tabular pointer-events-none absolute top-3 right-3 z-20 rounded-full bg-black/45 px-2.5 py-0.5 text-[10px] font-semibold text-white sm:hidden"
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

          {/* Compact Pill Dots Inside Bottom Center (Mobile & Desktop) */}
          <div
            role="tablist"
            aria-label="Navigasi slide utama"
            className="absolute inset-x-0 bottom-1.5 z-20 flex items-center justify-center gap-1 sm:bottom-3"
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
                      isActive ? 'w-5 bg-pure sm:w-6' : 'w-1.5 bg-pure/55 hover:bg-pure/85'
                    }`}
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* 80% OWNDAYS Signature Attached Rp 0 All-In Lens Band (Zero Horizontal Cutoff on Mobile) */}
        <div className="bg-surface-mid px-4 py-3.5 sm:bg-transparent sm:px-0 sm:pt-4 sm:pb-0">
          <a
            href="/lensa-dan-layanan"
            className="group flex items-center justify-between gap-3 rounded-2xl bg-pure px-4 py-3.5 shadow-[0_2px_10px_rgba(0,0,0,0.03)] transition-colors hover:bg-surface sm:border sm:border-border-subtle sm:px-6 sm:py-4"
          >
            <div className="min-w-0 space-y-0.5">
              <p className="text-[13px] font-semibold leading-snug text-primary sm:text-[14.5px]">
                Lensa Standar CRMC Gratis Sepaket Frame
              </p>
              <p className="text-[11.5px] leading-snug text-secondary sm:text-xs">
                Cek mata presisi gratis · Garansi adaptasi 14 hari · Siap reimburse kantor
              </p>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 pl-2">
              <span className="price-tabular text-[20px] font-bold tracking-tight text-primary sm:text-[24px]">
                Rp0
              </span>
              <ChevronRight
                className="h-4 w-4 text-muted transition-transform group-hover:translate-x-0.5 group-hover:text-primary"
                aria-hidden="true"
              />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
