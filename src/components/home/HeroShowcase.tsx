import { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play } from 'lucide-react';
import { storeConfig } from '../../data/store';
import { formatRupiah } from '../../lib/format';

interface HeroShowcaseProps {
  lowestFramePrice: number;
  lowestLensPrice: number;
}

interface HeroSlide {
  id: string;
  tag: string;
  tabLabel: string;
  headlineTop: string;
  headlineAccent: string;
  description: string;
  image: string;
  imageAlt: string;
  imagePosition: string;
  primaryCta: {
    label: string;
    href: string;
    shapeFilter?: string;
    fitFilter?: string;
  };
  secondaryCta: {
    label: string;
    action: 'booking' | 'link';
    href?: string;
  };
}

export default function HeroShowcase({
  lowestFramePrice,
  lowestLensPrice,
}: HeroShowcaseProps) {
  const slides: readonly HeroSlide[] = [
    {
      id: 'heritage-daily',
      tag: `COLLECTION 01 · GERAI ${storeConfig.cityArea.toUpperCase()}`,
      tabLabel: '01 · Koleksi Kurasi',
      headlineTop: 'Kacamata Presisi.',
      headlineAccent: 'Harga Lensa Transparan.',
      description: `Koleksi frame multi-brand original mulai ${formatRupiah(lowestFramePrice)} dengan pilihan paket lensa jujur mulai +${formatRupiah(lowestLensPrice)}. Dilengkapi pemeriksaan mata presisi gratis di gerai.`,
      image: '/images/hero/hero-editorial.webp',
      imageAlt: `Koleksi kacamata multi-brand modern di ${storeConfig.brandName}`,
      imagePosition: 'object-[68%_20%] sm:object-top',
      primaryCta: {
        label: 'Cari Berdasarkan Bentuk',
        href: '#koleksi',
        shapeFilter: 'all',
      },
      secondaryCta: {
        label: 'Booking Cek Mata Gratis',
        action: 'booking',
      },
    },
    {
      id: 'air-ultralight',
      tag: 'COLLECTION 02 · ULTRA-LIGHT ≤ 15G',
      tabLabel: '02 · Seri Ringan',
      headlineTop: 'Titanium & Ultem.',
      headlineAccent: 'Ringan Mulai 13 Gram.',
      description:
        'Dirancang agar tidak meninggalkan bekas di pangkal hidung saat bekerja 9 jam di depan layar. Tersedia pilihan lensa Blueray & High-Index 1.67 tipis.',
      image: '/images/frames/boss-1458-titanium-champagne-gold-front.webp',
      imageAlt: 'Koleksi kacamata beta-titanium ultra ringan di etalase studio',
      imagePosition: 'object-center',
      primaryCta: {
        label: 'Lihat Frame Ringan ≤ 15g',
        href: '#koleksi',
        fitFilter: 'lightweight',
      },
      secondaryCta: {
        label: 'Simulasi Ketipisan Lensa',
        action: 'link',
        href: '#paket-lensa',
      },
    },
    {
      id: 'sun-bluechromic',
      tag: 'COLLECTION 03 · INDOOR TO OUTDOOR',
      tabLabel: '03 · Sun & Bluechromic',
      headlineTop: 'Bening di Ruangan.',
      headlineAccent: 'Teduh di Bawah Matahari.',
      description:
        'Jelajahi sunglasses polarized dan teknologi lensa Bluechromic 2-in-1 yang otomatis menggelap di luar ruangan sekaligus menyaring sinar biru layar.',
      image: '/images/categories/cat-sunglasses.webp',
      imageAlt: 'Editorial model mengenakan sunglasses klasik anti-silau',
      imagePosition: 'object-[50%_18%]',
      primaryCta: {
        label: 'Lihat Sunglasses',
        href: '#koleksi',
        shapeFilter: 'sunglasses',
      },
      secondaryCta: {
        label: 'Uji Simulasi Cahaya',
        action: 'link',
        href: '#paket-lensa',
      },
    },
  ];

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [userPaused, setUserPaused] = useState(false);

  const effectivelyPaused = isPaused || userPaused;

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  }, [slides.length]);

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  }, [slides.length]);

  useEffect(() => {
    if (effectivelyPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [effectivelyPaused, slides.length, activeIndex]);

  const activeSlide = slides[activeIndex] ?? slides[0];

  const handlePrimaryClick = (slide: HeroSlide) => {
    if (slide.primaryCta.fitFilter) {
      (window as Window & { __pendingFitFilter?: string | null }).__pendingFitFilter =
        slide.primaryCta.fitFilter;
      window.dispatchEvent(
        new CustomEvent('filter-by-fit', { detail: { fit: slide.primaryCta.fitFilter } })
      );
    } else if (slide.primaryCta.shapeFilter) {
      (window as Window & { __pendingFrameShapeFilter?: string | null }).__pendingFrameShapeFilter =
        slide.primaryCta.shapeFilter;
      window.dispatchEvent(
        new CustomEvent('filter-by-frame-shape', {
          detail: { shape: slide.primaryCta.shapeFilter },
        })
      );
    }
  };

  const handleOpenBooking = () => {
    window.dispatchEvent(new CustomEvent('open-booking-modal'));
  };

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Koleksi kampanye utama"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="relative min-h-[560px] w-full overflow-hidden bg-ink-dark sm:min-h-[610px] lg:min-h-[660px]"
    >
      {/* Background Slides dengan Smooth Crossfade + Subtle Editorial Zoom */}
      {slides.map((slide, idx) => {
        const isCurrent = idx === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isCurrent}
            className={`absolute inset-0 transition-all duration-700 ease-out ${
              isCurrent
                ? 'z-0 scale-100 opacity-100'
                : 'pointer-events-none z-0 scale-[1.04] opacity-0'
            }`}
          >
            <img
              src={slide.image}
              alt={slide.imageAlt}
              width="1600"
              height="920"
              loading={idx === 0 ? 'eager' : 'lazy'}
              fetchPriority={idx === 0 ? 'high' : undefined}
              decoding={idx === 0 ? 'sync' : 'async'}
              className={`h-full w-full object-cover ${slide.imagePosition}`}
            />
          </div>
        );
      })}

      {/* Directional Contrast Scrim */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/88 via-black/52 to-black/15 lg:bg-gradient-to-r lg:from-black/85 lg:via-black/48 lg:to-black/10"
      />

      {/* Active Slide Copy & CTA */}
      <div className="relative z-20 mx-auto flex min-h-[560px] max-w-7xl flex-col justify-end px-5 pt-16 pb-24 sm:min-h-[610px] md:px-8 lg:min-h-[660px] lg:justify-center lg:pb-24">
        <div key={activeSlide.id} className="max-w-xl space-y-5 text-white">
          <div className="inline-flex items-center gap-2.5 border border-white/30 bg-black/55 px-3.5 py-1.5 text-[10px] font-bold tracking-[0.16em] text-white uppercase sm:text-[11px]">
            <span>{activeSlide.tag}</span>
          </div>

          <h1 className="font-sans text-[34px] font-extrabold leading-[1.06] tracking-[-0.03em] text-white sm:text-[48px] lg:text-[58px]">
            {activeSlide.headlineTop}
            <span className="mt-0.5 block font-serif font-normal italic tracking-[-0.01em] text-white/95">
              {activeSlide.headlineAccent}
            </span>
          </h1>

          <p className="max-w-lg text-[14px] leading-relaxed text-neutral-200 sm:text-base">
            {activeSlide.description}
          </p>

          <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={activeSlide.primaryCta.href}
              onClick={() => handlePrimaryClick(activeSlide)}
              className="inline-flex min-h-[48px] items-center justify-center bg-pure px-7 py-3 text-xs font-bold tracking-[0.1em] text-primary uppercase transition-colors hover:bg-surface"
            >
              {activeSlide.primaryCta.label} →
            </a>

            {activeSlide.secondaryCta.action === 'booking' ? (
              <button
                type="button"
                onClick={handleOpenBooking}
                className="inline-flex min-h-[48px] cursor-pointer items-center justify-center border border-white/75 bg-black/35 px-6 py-3 text-xs font-bold tracking-[0.1em] text-white uppercase transition-colors hover:bg-white hover:text-primary"
              >
                {activeSlide.secondaryCta.label}
              </button>
            ) : (
              <a
                href={activeSlide.secondaryCta.href}
                className="inline-flex min-h-[48px] items-center justify-center border border-white/75 bg-black/35 px-6 py-3 text-xs font-bold tracking-[0.1em] text-white uppercase transition-colors hover:bg-white hover:text-primary"
              >
                {activeSlide.secondaryCta.label}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Interactive Campaign Tab Bar + Progress Indicator + Prev/Next/Pause */}
      <div className="absolute inset-x-0 bottom-0 z-20 border-t border-white/15 bg-black/45">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-3 md:px-8">
          {/* 3 Clickable Campaign Progress Tabs */}
          <div role="tablist" aria-label="Pilih slide kampanye" className="grid flex-1 grid-cols-3 gap-3 sm:gap-5">
            {slides.map((slide, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={isCurrent}
                  onClick={() => setActiveIndex(idx)}
                  className="group flex min-h-[40px] cursor-pointer flex-col justify-center gap-1.5 text-left"
                >
                  <span
                    className={`truncate text-[10px] font-bold tracking-[0.1em] uppercase transition-colors sm:text-[11px] ${
                      isCurrent ? 'text-white' : 'text-white/55 group-hover:text-white/85'
                    }`}
                  >
                    {slide.tabLabel}
                  </span>
                  <span className="relative h-[2px] w-full overflow-hidden bg-white/25">
                    {isCurrent && (
                      <span
                        key={`${slide.id}-${activeIndex}`}
                        className={`hero-progress-bar absolute inset-0 bg-white ${
                          effectivelyPaused ? 'hero-progress-paused' : ''
                        }`}
                      />
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Prev / Next / Pause Controls */}
          <div className="hidden shrink-0 items-center gap-1.5 sm:flex">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Slide sebelumnya"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-primary"
            >
              <ChevronLeft className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Slide berikutnya"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-primary"
            >
              <ChevronRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setUserPaused((p) => !p)}
              aria-label={userPaused ? 'Lanjutkan rotasi slide' : 'Jeda rotasi slide'}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center border border-white/25 text-white transition-colors hover:bg-white hover:text-primary"
            >
              {userPaused ? (
                <Play className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              ) : (
                <Pause className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
