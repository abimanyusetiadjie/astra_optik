import { useEffect, useState } from 'react';
import { storeBranches, storeConfig } from '../../data/store';

interface HeroSlide {
  id: string;
  eyebrow: string;
  headline: string;
  subline: string;
  href: string;
  image: string;
  imageAlt: string;
}

const SLIDES: readonly HeroSlide[] = [
  {
    id: 'clear-in-every-view',
    eyebrow: storeConfig.brandName.toUpperCase(),
    headline: 'CLEAR IN BLACK',
    subline: 'Koleksi kacamata mulai Rp250.000 · Sudah termasuk lensa CRMC Rp 0',
    href: '/kacamata',
    image: '/images/hero/hero-editorial.webp',
    imageAlt: `Koleksi kacamata ${storeConfig.brandName} dengan lensa standar CRMC gratis`,
  },
  {
    id: 'thin-lens-zero',
    eyebrow: 'LENSA STANDAR CRMC',
    headline: 'TANPA BIAYA TAMBAHAN Rp 0',
    subline: 'Upgrade Blueray, Bluechromic & High-Index 1.67 dengan harga transparan',
    href: '/lensa-dan-layanan',
    image: '/images/categories/cat-lens.webp',
    imageAlt: 'Lensa optik presisi anti-pantul dan anti-sinar biru',
  },
  {
    id: 'branches-care',
    eyebrow: `${storeBranches.length} CABANG JABODETABEK`,
    headline: 'CEK MATA GRATIS SETIAP HARI',
    subline: `${storeBranches.map((b) => b.shortLabel).join(' · ')} — Buka 10.00–21.00 WIB`,
    href: '/lokasi',
    image: '/images/hero/store-experience.webp',
    imageAlt: `Pemeriksaan mata gratis di gerai ${storeConfig.brandName}`,
  },
];

export default function HeroShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, []);

  const current = SLIDES[activeIndex];

  return (
    <section aria-label="Kampanye utama" className="w-full bg-pure">
      {/* Full-Bleed Campaign Hero Carousel (1:0.9 Square-Feel on Mobile, 620px Full-Bleed on Desktop) */}
      <div className="relative w-full overflow-hidden bg-[#1a1a1a]">
        <a
          href={current.href}
          className="group relative block aspect-[1/0.92] w-full min-h-[320px] sm:aspect-[16/9] md:aspect-auto md:h-[540px] lg:h-[620px]"
        >
          {SLIDES.map((slide, idx) => (
            <img
              key={slide.id}
              src={slide.image}
              alt={slide.imageAlt}
              width="1440"
              height="620"
              loading={idx === 0 ? 'eager' : 'lazy'}
              fetchPriority={idx === 0 ? 'high' : 'auto'}
              decoding={idx === 0 ? 'sync' : 'async'}
              className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-700 ${
                idx === activeIndex ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            />
          ))}

          {/* Clean Editorial Scrim for Crisp Centered White Typography */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/35 to-black/45"
          />

          <div className="relative z-10 flex h-full flex-col items-center justify-center px-6 text-center text-white">
            <p className="text-[12px] font-bold tracking-[0.26em] text-white/95 uppercase md:text-[15px]">
              {current.eyebrow}
            </p>
            <span aria-hidden="true" className="my-3 block h-[1px] w-24 bg-white/80 md:my-4 md:w-36" />
            {activeIndex === 0 ? (
              <h1 className="max-w-3xl text-[26px] font-bold tracking-[0.06em] text-white uppercase sm:text-[36px] md:text-[44px]">
                {current.headline}
              </h1>
            ) : (
              <p className="max-w-3xl text-[26px] font-bold tracking-[0.06em] text-white uppercase sm:text-[36px] md:text-[44px]">
                {current.headline}
              </p>
            )}
            <p className="mt-2.5 max-w-xl text-[12.5px] font-normal text-white/90 sm:text-[14px]">
              {current.subline}
            </p>
          </div>
        </a>

        {/* Centered Bottom Pagination Dots (Exact Live Reference Placement) */}
        <div
          className="absolute inset-x-0 bottom-3.5 z-20 flex items-center justify-center gap-2.5 md:bottom-5"
          role="tablist"
          aria-label="Pilih slide kampanye"
        >
          {SLIDES.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Tampilkan slide ${idx + 1}: ${slide.headline}`}
              onClick={() => setActiveIndex(idx)}
              className="inline-flex h-6 w-6 cursor-pointer items-center justify-center"
            >
              <span
                className={`block h-2.5 w-2.5 rounded-full transition-all ${
                  idx === activeIndex
                    ? 'bg-primary ring-2 ring-white/85'
                    : 'bg-white/60 hover:bg-white/90'
                }`}
              />
            </button>
          ))}
        </div>
      </div>

      {/* Mobile-Only Signature Grey-Framed White Rp 0 Highlight Card Right Below Hero */}
      <div className="bg-surface-mid px-4 py-4 md:hidden">
        <a
          href="/lensa-dan-layanan"
          className="flex items-center justify-between gap-3 bg-pure px-4 py-3.5 shadow-[0_1px_3px_rgba(0,0,0,0.06)] transition-opacity active:opacity-80"
        >
          <div className="min-w-0 space-y-1">
            <p className="text-[13px] font-semibold leading-snug text-ow-red">
              Untuk lensa standar CRMC, gratis tanpa biaya tambahan
            </p>
            <p className="text-[11px] leading-snug text-ow-red/90">
              Cek mata gratis &amp; frame mulai Rp250.000 di {storeBranches.length} cabang
            </p>
          </div>

          <div className="flex shrink-0 items-baseline gap-1 text-ow-red">
            <span className="price-tabular text-[13px] font-bold">Rp</span>
            <span className="price-tabular text-[34px] font-extrabold leading-none">0</span>
            <svg width="8" height="10" viewBox="0 0 8 10" fill="currentColor" aria-hidden="true" className="ml-0.5 self-center">
              <polygon points="0,0 8,5 0,10" />
            </svg>
          </div>
        </a>
      </div>
    </section>
  );
}
