import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { storeBranches, storeConfig } from '../../data/store';

interface HeroSlide {
  id: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  imageClass: string;
  canvasBg: string;
}

const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: 'warby-editorial-crmc',
    eyebrow: `${storeConfig.brandName.toUpperCase()} · ${storeBranches.length} CABANG JABODETABEK`,
    title: 'Frame Mulai Rp250rb, Gratis Lensa CRMC.',
    subtitle:
      'Beli bingkai langsung termasuk lensa standar CRMC Rp0, cek mata presisi gratis, dan garansi adaptasi 14 hari.',
    ctaLabel: 'Lihat Kacamata',
    ctaHref: '#koleksi',
    image: '/images/hero/hero-editorial.webp',
    imageAlt: `Model mengenakan kacamata koleksi ${storeConfig.brandName}`,
    imageClass: 'object-cover object-[52%_18%]',
    canvasBg: 'bg-[#ECECE8]',
  },
  {
    id: 'jins-studio-precision',
    eyebrow: 'PRESISI STUDIO · ULTRA-LIGHT 12–15 GRAM',
    title: 'Bingkai Ringan. Nyaman Dipakai Seharian.',
    subtitle:
      'Pilihan Beta-Titanium, Ultem lentur, dan Italian Acetate dengan detail ukuran milimeter presisi untuk kerja di depan layar.',
    ctaLabel: 'Koleksi Ringan',
    ctaHref: '/kacamata?fit=lightweight',
    image: '/images/frames/rayban-rx5154-clubmaster-black-gold-front.webp',
    imageAlt: 'Foto studio close-up bingkai kacamata presisi Optik Astra',
    imageClass: 'object-cover object-center',
    canvasBg: 'bg-[#F2F3EE]',
  },
  {
    id: 'sun-polarized-rx',
    eyebrow: 'SUNGLASSES · UV 400 POLARIZED',
    title: 'Teduh di Jalan. Bisa Pasang Lensa Minus.',
    subtitle:
      'Koleksi kacamata hitam polarized anti-silau mulai Rp350rb dengan opsi upgrade lensa minus berwarna sesuai resep Anda.',
    ctaLabel: 'Lihat Sunglasses',
    ctaHref: '/kacamata-hitam',
    image: '/images/categories/cat-sunglasses.webp',
    imageAlt: 'Koleksi kacamata hitam polarized Optik Astra',
    imageClass: 'object-cover object-[50%_18%]',
    canvasBg: 'bg-[#EAEAE6]',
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
    const timer = window.setInterval(goNext, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused, goNext]);

  const activeSlide = HERO_SLIDES[activeIndex] ?? HERO_SLIDES[0];

  return (
    <section
      id="main"
      aria-label="Hero utama Optik Astra"
      className="bg-canvas"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Slim JINS-Style Top Announcement Bar */}
      <div className="border-b border-border-subtle bg-surface px-4 py-2 text-center">
        <p className="text-[11.5px] font-medium text-primary sm:text-xs">
          Frame mulai <strong className="price-tabular font-semibold">Rp250rb</strong> · Gratis
          Lensa CRMC <strong className="price-tabular font-semibold">Rp0</strong> &amp; Cek Mata
        </p>
      </div>

      {/* Warby Parker Split Editorial Clean (Mobile Stacked Clean + Desktop 50/50 Split) */}
      <div className="mx-auto max-w-[1380px] lg:px-6 lg:pt-6">
        <div className="grid grid-cols-1 overflow-hidden bg-pure lg:grid-cols-12 lg:rounded-[28px] lg:border lg:border-border-subtle">
          {/* VISUAL HALF (Top on Mobile, Right 50% on Desktop — 100% Unobstructed Photo, Zero Text Over Face) */}
          <div
            className={`relative order-1 aspect-[4/3.65] w-full overflow-hidden sm:aspect-[16/10] lg:order-2 lg:col-span-6 lg:aspect-auto lg:min-h-[520px] ${activeSlide.canvasBg}`}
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
            {HERO_SLIDES.map((slide, idx) => {
              const isActive = idx === activeIndex;
              const isFirst = idx === 0;
              return (
                <div
                  key={slide.id}
                  aria-hidden={!isActive}
                  className={`absolute inset-0 transition-opacity duration-500 ease-out ${
                    isActive ? 'z-10 opacity-100' : 'pointer-events-none z-0 opacity-0'
                  }`}
                >
                  {isFirst ? (
                    <img
                      src={slide.image}
                      alt={slide.imageAlt}
                      width="1600"
                      height="920"
                      loading="eager"
                      fetchPriority="high"
                      className={`h-full w-full ${slide.imageClass}`}
                    />
                  ) : (
                    <img
                      src={slide.image}
                      alt={slide.imageAlt}
                      width="1600"
                      height="920"
                      loading="lazy"
                      decoding="async"
                      className={`h-full w-full ${slide.imageClass}`}
                    />
                  )}
                </div>
              );
            })}

            {/* Minimal Clean Slide Dots at Bottom Edge (High Contrast on Both Light & Dark Slides) */}
            <div
              role="tablist"
              aria-label="Pilih tampilan hero"
              className="absolute inset-x-0 bottom-3 z-20 flex justify-center"
            >
              <div className="inline-flex items-center gap-1 rounded-full bg-black/25 px-2 py-0.5">
                {HERO_SLIDES.map((slide, idx) => {
                  const isSelected = idx === activeIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      aria-label={`Tampilan ${idx + 1}: ${slide.title}`}
                      onClick={() => setActiveIndex(idx)}
                      className="inline-flex h-7 w-7 cursor-pointer items-center justify-center"
                    >
                      <span
                        className={`block h-1.5 rounded-full transition-all duration-300 ${
                          isSelected ? 'w-5 bg-pure' : 'w-1.5 bg-pure/65 hover:bg-pure'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* TYPOGRAPHY & CONVERSION HALF (Directly Below Photo on Pure White on Mobile, Left 50% on Desktop) */}
          <div className="order-2 flex flex-col justify-between bg-pure px-5 pt-6 pb-7 sm:px-8 sm:pt-8 sm:pb-9 lg:order-1 lg:col-span-6 lg:p-12 xl:p-14">
            <div className="space-y-3 sm:space-y-4">
              <p className="eyebrow-label text-primary/70">{activeSlide.eyebrow}</p>

              <h1 className="font-sans text-[26px] font-semibold leading-[1.16] tracking-[-0.025em] text-primary sm:text-[36px] lg:text-[42px] xl:text-[46px]">
                {activeSlide.title}
              </h1>

              <p className="max-w-md text-[13.5px] leading-relaxed text-secondary sm:text-[15px]">
                {activeSlide.subtitle}
              </p>

              {/* Crisp Dual Pill CTAs (100% Readable on Pure White) */}
              <div className="flex flex-row items-center gap-2.5 pt-2 sm:pt-3">
                <a
                  href={activeSlide.ctaHref}
                  className="ow-btn-pill flex-1 !min-h-[44px] !px-4 !text-[12.5px] sm:flex-none sm:!px-7 sm:!text-[13px]"
                >
                  <span>{activeSlide.ctaLabel}</span>
                  <span aria-hidden="true">›</span>
                </a>

                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent('open-booking-modal'))}
                  className="ow-btn-pill-outline flex-1 !min-h-[44px] cursor-pointer !px-4 !text-[12.5px] sm:flex-none sm:!px-6 sm:!text-[13px]"
                >
                  <span>Cek Mata Gratis</span>
                </button>
              </div>
            </div>

            {/* Desktop Clean Editorial Slide Controls */}
            <div className="mt-8 hidden items-center justify-between border-t border-border-subtle pt-5 lg:flex">
              <p className="price-tabular text-xs font-medium text-secondary">
                0{activeIndex + 1} / 0{HERO_SLIDES.length} ·{' '}
                <span className="text-primary">{storeConfig.brandName}</span>
              </p>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Slide hero sebelumnya"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border-subtle text-primary transition-colors hover:border-primary hover:bg-surface"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Slide hero berikutnya"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border-subtle text-primary transition-colors hover:border-primary hover:bg-surface"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* JINS-Style Crisp 3-Pillar Optical Proof Bar (Fits 100% on 360px Mobile, Zero Cutoff) */}
        <div className="mt-0 grid grid-cols-3 divide-x divide-border-subtle border-y border-border-subtle bg-canvas py-3.5 text-center lg:mt-5 lg:rounded-2xl lg:border">
          <a href="/lensa-dan-layanan" className="px-2 transition-opacity hover:opacity-70">
            <p className="price-tabular text-[12px] font-semibold text-primary sm:text-[13.5px]">
              Lensa CRMC Rp0
            </p>
            <p className="mt-0.5 text-[10.5px] text-secondary sm:text-xs">Gratis sepaket frame</p>
          </a>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('open-booking-modal'))}
            className="cursor-pointer px-2 transition-opacity hover:opacity-70"
          >
            <p className="text-[12px] font-semibold text-primary sm:text-[13.5px]">
              Cek Mata Gratis
            </p>
            <p className="mt-0.5 text-[10.5px] text-secondary sm:text-xs">Refraksi presisi</p>
          </button>
          <a href="/lensa-dan-layanan#asuransi-reimburse" className="px-2 transition-opacity hover:opacity-70">
            <p className="text-[12px] font-semibold text-primary sm:text-[13.5px]">
              Garansi 14 Hari
            </p>
            <p className="mt-0.5 text-[10.5px] text-secondary sm:text-xs">Siap reimburse</p>
          </a>
        </div>
      </div>
    </section>
  );
}
