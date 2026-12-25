import { useEffect, useState } from 'react';
import { storeBranches, storeConfig } from '../../data/store';

interface HeroSlide {
  id: string;
  tag: string;
  headline: string;
  subline: string;
  ctaLabel: string;
  href: string;
  image: string;
  imageAlt: string;
  objectPosition: string;
}

const SLIDES: readonly HeroSlide[] = [
  {
    id: 'everyday-clarity',
    tag: `${storeConfig.brandName.toUpperCase()} · KOLEKSI OPTIK`,
    headline: 'Ringan Dipakai, Jernih Seharian.',
    subline: 'Frame original mulai Rp250.000 — sudah termasuk lensa standar CRMC Rp 0.',
    ctaLabel: 'Lihat Koleksi',
    href: '/kacamata',
    image: '/images/hero/hero-editorial.webp',
    imageAlt: `Koleksi kacamata ${storeConfig.brandName} dengan lensa standar CRMC gratis`,
    objectPosition: 'object-[center_22%]',
  },
  {
    id: 'thin-lens-zero',
    tag: 'TRANSPARANSI HARGA LENSA',
    headline: 'Lensa Standar CRMC Rp 0.',
    subline: 'Tersedia pilihan upgrade Blueray, Bluechromic, High-Index 1.67, dan Progresif.',
    ctaLabel: 'Paket Lensa',
    href: '/lensa-dan-layanan',
    image: '/images/categories/cat-lens.webp',
    imageAlt: 'Lensa optik presisi anti-pantul dan anti-sinar biru',
    objectPosition: 'object-center',
  },
  {
    id: 'branches-care',
    tag: `${storeBranches.length} GERAI JABODETABEK`,
    headline: 'Cek Mata Gratis Setiap Hari.',
    subline: `Kunjungi ${storeBranches.map((b) => b.shortLabel).join(', ')} — buka 10.00–21.00 WIB.`,
    ctaLabel: 'Lokasi Cabang',
    href: '/lokasi',
    image: '/images/hero/store-experience.webp',
    imageAlt: `Pemeriksaan mata gratis di gerai ${storeConfig.brandName}`,
    objectPosition: 'object-center',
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
      <h1 className="sr-only">
        {storeConfig.brandName} — Ringan Dipakai, Jernih Seharian. Frame Original Mulai Rp250.000 Gratis Lensa CRMC Rp 0
      </h1>
      {/* Unified Media Frame: Clean Unobstructed Portrait on Mobile | Full-Bleed Editorial Overlay on Desktop */}
      <div className="relative w-full overflow-hidden bg-[#191d1b]">
        <div className="relative aspect-[4/3.1] w-full sm:aspect-[16/9] md:aspect-auto md:h-[550px] lg:h-[610px]">
          {SLIDES.map((slide, idx) => (
            <img
              key={slide.id}
              src={slide.image}
              alt={slide.imageAlt}
              width="1440"
              height="610"
              loading={idx === 0 ? 'eager' : 'lazy'}
              fetchPriority={idx === 0 ? 'high' : 'auto'}
              decoding={idx === 0 ? 'sync' : 'async'}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${slide.objectPosition} ${
                idx === activeIndex ? 'opacity-100' : 'pointer-events-none opacity-0'
              }`}
            />
          ))}

          {/* Desktop-Only Directional Scrim & Lower-Left Typography (Mobile Face Stays 100% Clear!) */}
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent md:bg-gradient-to-tr md:from-black/78 md:via-black/28 md:to-transparent"
          />

          <div className="relative z-10 mx-auto hidden h-full max-w-[1180px] flex-col justify-end px-8 pb-14 md:flex">
            <div className="max-w-xl text-left text-white">
              <p className="text-[11.5px] font-bold tracking-[0.2em] text-white/85 uppercase">
                {current.tag}
              </p>

              <p className="mt-2 text-[42px] font-semibold leading-[1.12] tracking-[-0.02em] text-white lg:text-[46px]">
                {current.headline}
              </p>

              <p className="mt-2.5 max-w-md text-[14.5px] leading-relaxed text-white/90">
                {current.subline}
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <a
                  href={current.href}
                  className="inline-flex min-h-[44px] items-center justify-center rounded-[2px] bg-pure px-5 text-[12.5px] font-semibold text-primary transition-colors hover:bg-accent-primary hover:text-white"
                >
                  {current.ctaLabel} →
                </a>
                <button
                  type="button"
                  data-open-booking
                  className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[2px] border border-white/75 bg-transparent px-5 text-[12.5px] font-semibold text-white transition-colors hover:border-pure hover:bg-pure hover:text-primary"
                >
                  Booking Cek Mata
                </button>
              </div>
            </div>
          </div>

          {/* Minimalist Progress Line Indicators */}
          <div
            className="absolute inset-x-4 bottom-3 z-20 flex items-center justify-center md:inset-x-8 md:bottom-6 md:justify-end"
            role="tablist"
            aria-label="Pilih slide kampanye"
          >
            <div className="flex items-center gap-2">
              {SLIDES.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === activeIndex}
                  aria-label={`Slide ${idx + 1}: ${slide.headline}`}
                  onClick={() => setActiveIndex(idx)}
                  className="inline-flex h-6 cursor-pointer items-center px-1"
                >
                  <span
                    className={`block h-[2.5px] transition-all duration-300 ${
                      idx === activeIndex ? 'w-8 bg-pure' : 'w-4 bg-white/50 hover:bg-white/80'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile-Only Editorial Copy Block Below Clean Unobstructed Photo (Zero Text Over Eyes!) */}
      <div className="bg-pure px-4 pt-5 pb-4 md:hidden">
        <p className="spec-index">{current.tag}</p>
        <p className="mt-1.5 text-[24px] font-semibold leading-[1.18] tracking-[-0.02em] text-primary">
          {current.headline}
        </p>
        <p className="mt-1.5 text-[13px] leading-relaxed text-secondary">
          {current.subline}
        </p>
        <div className="mt-4 grid grid-cols-2 gap-2.5">
          <a
            href={current.href}
            className="inline-flex min-h-[44px] items-center justify-center rounded-[3px] bg-accent-primary px-3 text-[12.5px] font-semibold text-white"
          >
            {current.ctaLabel} →
          </a>
          <button
            type="button"
            data-open-booking
            className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[3px] border border-primary bg-pure px-3 text-[12.5px] font-semibold text-primary"
          >
            Cek Mata Gratis
          </button>
        </div>
      </div>

      {/* Mobile-Only Mineral-Framed Deep Optical Forest Rp 0 Highlight Bar */}
      <div className="bg-surface-mid px-4 py-3.5 md:hidden">
        <a
          href="/lensa-dan-layanan"
          className="flex items-center justify-between gap-3 border-l-[3px] border-accent-primary bg-pure px-4 py-3.5 shadow-[0_1px_3px_rgba(20,20,19,0.05)] transition-opacity active:opacity-80"
        >
          <div className="min-w-0 space-y-0.5">
            <p className="text-[13px] font-semibold leading-snug text-accent-primary">
              Lensa standar CRMC gratis tanpa biaya tambahan
            </p>
            <p className="text-[11px] leading-snug text-secondary">
              Cek mata gratis &amp; frame mulai Rp250.000 di {storeBranches.length} cabang
            </p>
          </div>

          <div className="flex shrink-0 items-baseline gap-0.5 whitespace-nowrap text-accent-primary">
            <span className="price-tabular text-[12px] font-bold">Rp</span>
            <span className="price-tabular text-[30px] font-bold leading-none">0</span>
          </div>
        </a>
      </div>
    </section>
  );
}
