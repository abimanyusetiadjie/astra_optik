import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { storeBranches, storeConfig } from '../../data/store';

interface HeroSlide {
  id: string;
  eyebrow: string;
  headlineTop: string;
  headlineItalic: string;
  subtitle: string;
  ctaLabel: string;
  ctaHref: string;
  image: string;
  imageAlt: string;
  imageClass: string;
}

const HERO_SLIDES: readonly HeroSlide[] = [
  {
    id: 'warby-editorial-crmc',
    eyebrow: `${storeConfig.brandName.toUpperCase()} · ${storeBranches.length} CABANG JABODETABEK`,
    headlineTop: 'Kacamata Presisi,',
    headlineItalic: 'Gratis Lensa CRMC.',
    subtitle:
      'Bingkai mulai Rp250.000 sudah termasuk lensa standar CRMC Rp0, cek mata presisi gratis, dan garansi adaptasi 14 hari.',
    ctaLabel: 'Lihat Koleksi',
    ctaHref: '#koleksi',
    image: '/images/hero/hero-editorial.webp',
    imageAlt: `Model mengenakan kacamata koleksi ${storeConfig.brandName}`,
    imageClass: 'object-cover object-[52%_18%]',
  },
  {
    id: 'jins-studio-precision',
    eyebrow: 'SERI ULTRA-LIGHT · 12–15 GRAM',
    headlineTop: 'Ringan di Hidung,',
    headlineItalic: 'Nyaman Seharian.',
    subtitle:
      'Beta-Titanium, Ultem lentur, dan Italian Acetate dengan ukuran milimeter presisi untuk kerja panjang di depan layar.',
    ctaLabel: 'Koleksi Ringan',
    ctaHref: '/kacamata?fit=lightweight',
    image: '/images/frames/rayban-rx5154-clubmaster-black-gold-front.webp',
    imageAlt: 'Foto studio bingkai kacamata presisi Optik Astra',
    imageClass: 'object-cover object-center',
  },
  {
    id: 'sun-polarized-rx',
    eyebrow: 'SUNGLASSES · UV 400 POLARIZED',
    headlineTop: 'Teduh di Jalan,',
    headlineItalic: 'Bisa Pasang Minus.',
    subtitle:
      'Kacamata hitam polarized anti-silau mulai Rp350.000 dengan opsi lensa minus berwarna sesuai resep mata Anda.',
    ctaLabel: 'Lihat Sunglasses',
    ctaHref: '/kacamata-hitam',
    image: '/images/categories/cat-sunglasses.webp',
    imageAlt: 'Koleksi kacamata hitam polarized Optik Astra',
    imageClass: 'object-cover object-[50%_18%]',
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
      className="w-full bg-pure"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Full-Bleed Edge-to-Edge Split Canvas (Mobile Stacked Pure Clean | Desktop 50/50 Architectural Split) */}
      <div className="grid w-full grid-cols-1 lg:grid-cols-12">
        {/* VISUAL HALF: 100% Unobstructed Edge-to-Edge Photography (Top on Mobile, Right 50% on Desktop) */}
        <div
          className="relative order-1 aspect-[4/3.75] w-full overflow-hidden bg-surface sm:aspect-[16/10] lg:order-2 lg:col-span-6 lg:aspect-auto lg:min-h-[500px] xl:min-h-[560px]"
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

          {/* Crisp Contrast Slide Indicator Dots */}
          <div
            role="tablist"
            aria-label="Pilih slide hero"
            className="absolute inset-x-0 bottom-3.5 z-20 flex justify-center"
          >
            <div className="inline-flex items-center gap-1 rounded-full bg-black/28 px-2 py-0.5">
              {HERO_SLIDES.map((slide, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    aria-label={`Slide ${idx + 1}: ${slide.headlineTop}`}
                    onClick={() => setActiveIndex(idx)}
                    className="inline-flex h-7 w-7 cursor-pointer items-center justify-center"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-300 ${
                        isSelected ? 'w-5 bg-pure' : 'w-1.5 bg-pure/60 hover:bg-pure'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* EDITORIAL COPY HALF: Pure Gallery White Canvas (Below Photo on Mobile, Left 50% on Desktop) */}
        <div className="order-2 flex flex-col justify-center bg-pure px-5 pt-7 pb-8 sm:px-8 sm:py-10 lg:order-1 lg:col-span-6 lg:px-14 lg:py-16 xl:px-20">
          <div className="mx-auto w-full max-w-[500px] space-y-4 lg:mx-0">
            <p className="eyebrow-label text-secondary">{activeSlide.eyebrow}</p>

            <h1 className="editorial-serif text-[32px] leading-[1.08] text-primary sm:text-[42px] lg:text-[50px] xl:text-[56px]">
              {activeSlide.headlineTop}{' '}
              <span className="italic">{activeSlide.headlineItalic}</span>
            </h1>

            <p className="max-w-md text-[13.5px] leading-relaxed text-secondary sm:text-[15px]">
              {activeSlide.subtitle}
            </p>

            {/* Dual Surgical Flagship CTAs */}
            <div className="flex flex-row items-center gap-2.5 pt-2 sm:gap-3 sm:pt-3">
              <a
                href={activeSlide.ctaHref}
                className="ow-btn-pill flex-1 !min-h-[44px] !px-5 !text-[12.5px] sm:flex-none sm:!px-8 sm:!text-[13px]"
              >
                <span>{activeSlide.ctaLabel}</span>
              </a>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-booking-modal'))}
                className="ow-btn-pill-outline flex-1 !min-h-[44px] cursor-pointer !px-4 !text-[12.5px] sm:flex-none sm:!px-7 sm:!text-[13px]"
              >
                <span>Cek Mata Gratis</span>
              </button>
            </div>

            {/* Minimal Architectural Slide Controls (Desktop) */}
            <div className="hidden items-center justify-between border-t border-border-subtle pt-6 lg:mt-8 lg:flex">
              <span className="price-tabular text-xs tracking-[0.14em] text-muted uppercase">
                0{activeIndex + 1} — 0{HERO_SLIDES.length}
              </span>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Slide sebelumnya"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border-subtle text-primary transition-colors hover:border-primary"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Slide berikutnya"
                  className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border-subtle text-primary transition-colors hover:border-primary"
                >
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Full-Bleed Architectural 3-Pillar Hairline Band */}
      <div className="border-y border-border-subtle bg-surface-alt">
        <div className="mx-auto grid max-w-[1440px] grid-cols-3 divide-x divide-border-subtle py-3.5 text-center sm:py-4">
          <a href="/lensa-dan-layanan" className="px-2 transition-opacity hover:opacity-70">
            <p className="price-tabular text-[12px] font-semibold text-primary sm:text-[13px]">
              Lensa CRMC Rp0
            </p>
            <p className="mt-0.5 text-[10.5px] text-secondary sm:text-xs">Termasuk frame</p>
          </a>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent('open-booking-modal'))}
            className="cursor-pointer px-2 transition-opacity hover:opacity-70"
          >
            <p className="text-[12px] font-semibold text-primary sm:text-[13px]">Cek Mata Gratis</p>
            <p className="mt-0.5 text-[10.5px] text-secondary sm:text-xs">Refraksi presisi</p>
          </button>
          <a
            href="/lensa-dan-layanan#asuransi-reimburse"
            className="px-2 transition-opacity hover:opacity-70"
          >
            <p className="text-[12px] font-semibold text-primary sm:text-[13px]">Garansi 14 Hari</p>
            <p className="mt-0.5 text-[10.5px] text-secondary sm:text-xs">Siap reimburse</p>
          </a>
        </div>
      </div>
    </section>
  );
}
