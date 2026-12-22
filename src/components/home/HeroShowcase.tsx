import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { storeConfig } from '../../data/store';

interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  ctaAction?: 'booking' | 'shape-sunglasses' | 'fit-lightweight';
  image: string;
  imageAlt: string;
  objectPosition: string;
}

const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: 'collection-2026',
    eyebrow: `${storeConfig.brandName.toUpperCase()} · ${storeConfig.cityArea.toUpperCase()}`,
    title: 'Koleksi Kacamata Multi-Brand Original.',
    subtitle:
      'Harga frame dan paket lensa transparan sejak awal — termasuk pemeriksaan mata presisi gratis di gerai.',
    ctaLabel: 'Lihat Koleksi Terkurasi',
    ctaHref: '#ranking',
    image: '/images/hero/hero-editorial.webp',
    imageAlt: `Koleksi kacamata optik multi-brand original di ${storeConfig.brandName}`,
    objectPosition: 'object-center',
  },
  {
    id: 'air-titanium',
    eyebrow: 'ULTRA-LIGHT SERIES · ≤ 15 GRAM',
    title: 'Ringan di Hidung. Nyaman Seharian.',
    subtitle:
      'Rangka Japanese Beta-Titanium dan Ultem fleksibel dari BOSS, New Balance, dan Levi’s tanpa bekas di pangkal hidung.',
    ctaLabel: 'Jelajahi Seri Ringan',
    ctaHref: '#search-frame',
    ctaAction: 'fit-lightweight',
    image: '/images/categories/cat-optical.webp',
    imageAlt: 'Koleksi kacamata ultra-ringan titanium dan ultem',
    objectPosition: 'object-[50%_22%]',
  },
  {
    id: 'sun-polarized',
    eyebrow: 'SUN & BLUECHROMIC COLLECTION',
    title: 'Perlindungan UV 99,9% & Lensa Otomatis Gelap.',
    subtitle:
      'Kacamata hitam polarized Oakley serta opsi lensa Bluechromic 2-in-1 yang bening di ruangan dan teduh di bawah matahari.',
    ctaLabel: 'Lihat Kacamata Hitam',
    ctaHref: '#search-frame',
    ctaAction: 'shape-sunglasses',
    image: '/images/categories/cat-sunglasses.webp',
    imageAlt: 'Koleksi kacamata hitam polarized dan lensa anti-UV',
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

  const handleSlideCta = (slide: HeroSlide) => {
    if (slide.ctaAction === 'booking') {
      window.dispatchEvent(new CustomEvent('open-booking-modal'));
    } else if (slide.ctaAction === 'shape-sunglasses') {
      (window as Window & { __pendingFrameShapeFilter?: string | null }).__pendingFrameShapeFilter =
        'sunglasses';
      window.dispatchEvent(
        new CustomEvent('filter-by-frame-shape', { detail: { shape: 'sunglasses' } })
      );
    } else if (slide.ctaAction === 'fit-lightweight') {
      (window as Window & { __pendingFitFilter?: string | null }).__pendingFitFilter = 'lightweight';
      window.dispatchEvent(new CustomEvent('filter-by-fit', { detail: { fit: 'lightweight' } }));
    }
  };

  return (
    <section
      id="main"
      aria-label="Banner kampanye utama"
      className="relative w-full bg-canvas"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Full-Width Horizontal Sliding Track (Slick-Style Smooth Slide) */}
      <div
        className="relative w-full overflow-hidden bg-surface"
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
          className="flex transition-transform duration-700 ease-[cubic-bezier(0.25,0.8,0.25,1)]"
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
                <div className="relative h-[460px] w-full sm:h-[500px] lg:h-[580px] xl:h-[620px]">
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

                  {/* Mobile Bottom-Up Contrast Gradient -> Desktop Left-to-Right Editorial Gradient */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/84 via-black/42 to-black/10 sm:bg-gradient-to-r sm:from-black/68 sm:via-black/32 sm:to-black/5"
                  />

                  {/* Slide Content (Bottom-Aligned on Mobile so Model Face Stays Clear; Vertically Centered on sm+) */}
                  <div className="absolute inset-0 mx-auto flex max-w-[1296px] items-end px-5 pb-7 sm:items-center sm:px-10 sm:pb-0 md:px-14">
                    <div className="w-full max-w-xl space-y-3 text-white sm:space-y-4">
                      <p className="text-[10.5px] font-medium tracking-[0.16em] text-white/85 uppercase sm:text-[11px] sm:tracking-[0.18em]">
                        {slide.eyebrow}
                      </p>

                      <HeadingTag className="font-sans text-[25px] font-light leading-[1.18] tracking-[0.02em] text-white sm:text-[40px] lg:text-[48px]">
                        {slide.title}
                      </HeadingTag>

                      <p className="max-w-md text-[13px] font-light leading-relaxed text-white/88 sm:text-[15px]">
                        {slide.subtitle}
                      </p>

                      <div className="flex flex-col gap-2.5 pt-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 sm:pt-2">
                        <a
                          href={slide.ctaHref}
                          onClick={() => handleSlideCta(slide)}
                          tabIndex={idx === activeIndex ? 0 : -1}
                          className="inline-flex min-h-[44px] w-full items-center justify-center rounded-full border border-white bg-white px-6 py-2.5 text-[12.5px] font-medium tracking-[0.03em] text-primary transition-colors hover:bg-transparent hover:text-white sm:w-auto sm:px-7 sm:text-[13px]"
                        >
                          {slide.ctaLabel} <span aria-hidden="true" className="ml-1.5">›</span>
                        </a>

                        <button
                          type="button"
                          onClick={() =>
                            window.dispatchEvent(new CustomEvent('open-booking-modal'))
                          }
                          tabIndex={idx === activeIndex ? 0 : -1}
                          className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-full border border-white/75 bg-black/35 px-6 py-2.5 text-[12.5px] font-normal tracking-[0.03em] text-white transition-colors hover:bg-white hover:text-primary sm:w-auto sm:text-[13px]"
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

        {/* Left / Right Circular Slider Arrows */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Slide banner sebelumnya"
          className="absolute top-1/2 left-3 z-20 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/92 text-primary shadow-sm transition-all hover:bg-white sm:inline-flex md:left-6"
        >
          <ChevronLeft className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={goNext}
          aria-label="Slide banner berikutnya"
          className="absolute top-1/2 right-3 z-20 hidden h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/92 text-primary shadow-sm transition-all hover:bg-white sm:inline-flex md:right-6"
        >
          <ChevronRight className="h-5 w-5" strokeWidth={1.6} aria-hidden="true" />
        </button>
      </div>

      {/* Classic OWNDAYS Centered Pagination Dots Directly Below Banner */}
      <div
        role="tablist"
        aria-label="Navigasi slide utama"
        className="flex items-center justify-center gap-1 bg-canvas py-2.5 sm:gap-1.5 sm:py-4"
      >
        {HERO_SLIDES.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Tampilkan banner ${idx + 1}: ${slide.title}`}
              onClick={() => setActiveIndex(idx)}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center"
            >
              <span
                className={`block rounded-full transition-all duration-300 ${
                  isActive ? 'h-2.5 w-2.5 bg-primary' : 'h-2 w-2 bg-border-mid hover:bg-secondary'
                }`}
              />
            </button>
          );
        })}
      </div>
    </section>
  );
}
