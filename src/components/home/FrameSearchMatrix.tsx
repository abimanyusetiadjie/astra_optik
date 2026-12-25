import { useState } from 'react';

type SearchTab = 'tipe' | 'gaya' | 'bahan' | 'warna';

interface ShapeItem {
  id: string;
  label: string;
  subtitle: string;
  href: string;
}

const TABS: readonly { id: SearchTab; label: string }[] = [
  { id: 'tipe', label: 'Tipe' },
  { id: 'gaya', label: 'Gaya' },
  { id: 'bahan', label: 'Bahan' },
  { id: 'warna', label: 'Warna' },
];

const SHAPE_CARDS: readonly ShapeItem[] = [
  { id: 'kotak', label: 'Kotak', subtitle: 'Kesan tajam', href: '/kacamata?shape=kotak' },
  { id: 'oval', label: 'Oval', subtitle: 'Kesan lembut', href: '/kacamata?shape=bulat' },
  { id: 'bundar', label: 'Bundar', subtitle: 'Kesan lembut', href: '/kacamata?shape=bulat' },
  { id: 'wellington', label: 'Wellington', subtitle: 'Desain standar', href: '/kacamata?shape=kotak' },
  { id: 'boston', label: 'Boston', subtitle: 'Kesan kasual', href: '/kacamata?shape=bulat' },
  { id: 'browline', label: 'Browline', subtitle: 'Gaya klasik', href: '/kacamata?shape=kotak' },
  { id: 'aviator', label: 'Aviator', subtitle: 'Gaya ikonik', href: '/kacamata?shape=aviator' },
  { id: 'sunglasses', label: 'Sunglasses', subtitle: 'Perlindungan UV400', href: '/kacamata-hitam' },
];

const STYLE_CARDS: readonly { title: string; subtitle: string; href: string }[] = [
  { title: 'Ultra-Ringan ≤ 15g', subtitle: 'Nyaman dipakai seharian', href: '/kacamata?fit=lightweight' },
  { title: 'Wajah Kecil (Narrow)', subtitle: 'Lebar bingkai ramping', href: '/kacamata?fit=narrow' },
  { title: 'Wajah Sedang (Medium)', subtitle: 'Proporsi paling universal', href: '/kacamata?fit=medium' },
  { title: 'Wajah Lebar (Wide)', subtitle: 'Bebas tekan di pelipis', href: '/kacamata?fit=wide' },
];

const MATERIAL_CARDS: readonly { title: string; subtitle: string; href: string }[] = [
  { title: 'Acetate', subtitle: 'Kaya warna & kokoh', href: '/kacamata?brand=Moscot' },
  { title: 'Beta-Titanium', subtitle: 'Anti karat & super tipis', href: '/kacamata?brand=Boss' },
  { title: 'Ultem / TR90', subtitle: 'Lentur & ultra-ringan', href: '/kacamata?fit=lightweight' },
  { title: 'Kombinasi Metal', subtitle: 'Tampilan rapi profesional', href: '/kacamata?brand=Ray-Ban' },
];

const COLOR_CARDS: readonly { title: string; subtitle: string; hex: string; href: string }[] = [
  { title: 'Hitam', subtitle: 'Serbaguna & tegas', hex: '#181818', href: '/kacamata' },
  { title: 'Tortoise', subtitle: 'Hangat & klasik', hex: '#63412B', href: '/kacamata?shape=bulat' },
  { title: 'Emas / Champagne', subtitle: 'Elegan & ringan', hex: '#C6A969', href: '/kacamata?shape=aviator' },
  { title: 'Abu / Gunmetal', subtitle: 'Modern & netral', hex: '#5A5E63', href: '/kacamata?shape=kotak' },
];

function FrameSilhouetteSvg({ id }: { id: string }) {
  switch (id) {
    case 'kotak':
      return (
        <svg width="78" height="28" viewBox="0 0 84 30" fill="none" stroke="#000000" strokeWidth="2" aria-hidden="true">
          <rect x="4" y="6" width="31" height="17" rx="3" />
          <rect x="49" y="6" width="31" height="17" rx="3" />
          <path d="M35 12H49" strokeLinecap="round" />
        </svg>
      );
    case 'oval':
      return (
        <svg width="78" height="28" viewBox="0 0 84 30" fill="none" stroke="#000000" strokeWidth="1.9" aria-hidden="true">
          <ellipse cx="20" cy="15" rx="15" ry="9" />
          <ellipse cx="64" cy="15" rx="15" ry="9" />
          <path d="M35 13.5C38 11.5 46 11.5 49 13.5" strokeLinecap="round" />
        </svg>
      );
    case 'bundar':
      return (
        <svg width="78" height="28" viewBox="0 0 84 30" fill="none" stroke="#000000" strokeWidth="1.8" aria-hidden="true">
          <circle cx="21" cy="15" r="11.5" />
          <circle cx="63" cy="15" r="11.5" />
          <path d="M32.5 14C36.5 11.5 47.5 11.5 51.5 14" strokeLinecap="round" />
        </svg>
      );
    case 'wellington':
      return (
        <svg width="78" height="28" viewBox="0 0 84 30" fill="none" stroke="#000000" strokeWidth="2.1" aria-hidden="true">
          <path d="M5 7H35L32.5 23C31.8 25 29.5 26 26.5 26H13C9.5 26 7 24.2 6.2 21L5 7Z" />
          <path d="M49 7H79L77.8 21C77 24.2 74.5 26 71 26H57.5C54.5 26 52.2 25 51.5 23L49 7Z" />
          <path d="M35 11H49" strokeLinecap="round" />
        </svg>
      );
    case 'boston':
      return (
        <svg width="78" height="28" viewBox="0 0 84 30" fill="none" stroke="#000000" strokeWidth="2" aria-hidden="true">
          <path d="M7 11C7 7 12 5 20 5C28 5 34 7 34 12C34 20 28 25 20 25C12 25 7 20 7 11Z" />
          <path d="M50 12C50 7 56 5 64 5C72 5 77 7 77 11C77 20 72 25 64 25C56 25 50 20 50 12Z" />
          <path d="M34 11.5C38 9.5 46 9.5 50 11.5" strokeLinecap="round" />
        </svg>
      );
    case 'browline':
      return (
        <svg width="78" height="28" viewBox="0 0 84 30" fill="none" stroke="#000000" aria-hidden="true">
          <path d="M5 8.5C11 6 29 6 35 8.5" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M49 8.5C55 6 73 6 79 8.5" strokeWidth="3.6" strokeLinecap="round" />
          <path d="M6.5 9V17.5C6.5 22 11 25 19.5 25C28 25 33.5 22 33.5 17.5V9" strokeWidth="1.4" />
          <path d="M50.5 9V17.5C50.5 22 56 25 64.5 25C73 25 77.5 22 77.5 17.5V9" strokeWidth="1.4" />
          <path d="M35 10.5H49" strokeWidth="1.8" />
        </svg>
      );
    case 'aviator':
      return (
        <svg width="78" height="28" viewBox="0 0 84 30" fill="none" stroke="#000000" strokeWidth="1.7" aria-hidden="true">
          <path d="M8 7H76" strokeLinecap="round" />
          <path d="M6 9C6 19 11 26 21 26C30 26 36 20 36 11C36 8.5 33 7.5 21 7.5C10 7.5 6 7.5 6 9Z" />
          <path d="M48 11C48 20 54 26 63 26C73 26 78 19 78 9C78 7.5 74 7.5 63 7.5C51 7.5 48 8.5 48 11Z" />
          <path d="M36 11.5H48" />
        </svg>
      );
    default:
      return (
        <svg width="78" height="28" viewBox="0 0 84 30" fill="none" stroke="#000000" strokeWidth="2" aria-hidden="true">
          <rect x="4" y="6" width="31" height="18" rx="4" fill="#111111" fillOpacity="0.16" />
          <rect x="49" y="6" width="31" height="18" rx="4" fill="#111111" fillOpacity="0.16" />
          <path d="M35 11H49" strokeLinecap="round" />
        </svg>
      );
  }
}

export default function FrameSearchMatrix() {
  const [activeTab, setActiveTab] = useState<SearchTab>('tipe');

  return (
    <section
      id="search-frame"
      aria-labelledby="search-frame-heading"
      className="w-full bg-pure py-14 md:py-20"
    >
      <div className="mx-auto max-w-[1040px] px-4 md:px-6">
        <h2
          id="search-frame-heading"
          className="ow-section-title text-center text-[24px] md:text-[32px]"
        >
          Mencari kacamata
        </h2>

        {/* 4-Column Segmented Rectangular Tab Bar with Bottom Triangle Pointer */}
        <div
          role="tablist"
          aria-label="Filter pencarian kacamata"
          className="mt-7 grid grid-cols-4 border border-border-subtle md:mt-9"
        >
          {TABS.map((tab, idx) => {
            const active = tab.id === activeTab;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex min-h-[48px] cursor-pointer items-center justify-center px-2 text-[12px] transition-colors sm:text-[13.5px] md:min-h-[54px] ${
                  idx > 0 ? 'border-l border-border-subtle' : ''
                } ${
                  active
                    ? 'z-10 -m-px border border-primary bg-pure font-semibold text-primary'
                    : 'bg-pure font-normal text-muted hover:text-primary'
                }`}
              >
                <span>{tab.label}</span>
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute -bottom-[6px] left-1/2 h-0 w-0 -translate-x-1/2 border-x-[6px] border-t-[6px] border-x-transparent border-t-primary"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Tab 1: Tipe — Exact 2x4 Mobile / 4x2 Desktop Shape Cards with #F8F8F8 Top SVG Band */}
        {activeTab === 'tipe' && (
          <div className="mt-6 grid grid-cols-2 gap-3 md:mt-7 md:grid-cols-4 md:gap-4">
            {SHAPE_CARDS.map((card) => (
              <a
                key={card.id}
                href={card.href}
                className="group block border border-border-subtle bg-pure transition-colors hover:border-primary"
              >
                <div className="flex h-[84px] items-center justify-center bg-surface px-3 md:h-[96px]">
                  <div className="transition-transform duration-200 group-hover:scale-105">
                    <FrameSilhouetteSvg id={card.id} />
                  </div>
                </div>
                <div className="px-4 py-3.5 md:px-5 md:py-4">
                  <p className="text-[15px] font-medium text-primary">{card.label}</p>
                  <p className="mt-0.5 text-[11.5px] text-secondary">{card.subtitle}</p>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* Tab 2: Gaya / Fit */}
        {activeTab === 'gaya' && (
          <div className="mt-6 grid grid-cols-2 gap-3 md:mt-7 md:grid-cols-4 md:gap-4">
            {STYLE_CARDS.map((card) => (
              <a
                key={card.title}
                href={card.href}
                className="group flex min-h-[124px] flex-col justify-between border border-border-subtle bg-pure p-5 transition-colors hover:border-primary"
              >
                <p className="text-[15px] font-medium text-primary group-hover:underline underline-offset-4">
                  {card.title}
                </p>
                <p className="mt-2 text-[12px] text-secondary">{card.subtitle}</p>
              </a>
            ))}
          </div>
        )}

        {/* Tab 3: Bahan */}
        {activeTab === 'bahan' && (
          <div className="mt-6 grid grid-cols-2 gap-3 md:mt-7 md:grid-cols-4 md:gap-4">
            {MATERIAL_CARDS.map((card) => (
              <a
                key={card.title}
                href={card.href}
                className="group flex min-h-[124px] flex-col justify-between border border-border-subtle bg-pure p-5 transition-colors hover:border-primary"
              >
                <p className="text-[15px] font-medium text-primary group-hover:underline underline-offset-4">
                  {card.title}
                </p>
                <p className="mt-2 text-[12px] text-secondary">{card.subtitle}</p>
              </a>
            ))}
          </div>
        )}

        {/* Tab 4: Warna */}
        {activeTab === 'warna' && (
          <div className="mt-6 grid grid-cols-2 gap-3 md:mt-7 md:grid-cols-4 md:gap-4">
            {COLOR_CARDS.map((card) => (
              <a
                key={card.title}
                href={card.href}
                className="group flex items-center gap-3.5 border border-border-subtle bg-pure p-4 transition-colors hover:border-primary md:p-5"
              >
                <span
                  aria-hidden="true"
                  className="h-9 w-9 shrink-0 rounded-full border border-black/15"
                  style={{ backgroundColor: card.hex }}
                />
                <div className="min-w-0">
                  <p className="text-[14.5px] font-medium text-primary">{card.title}</p>
                  <p className="mt-0.5 text-[11.5px] text-secondary">{card.subtitle}</p>
                </div>
              </a>
            ))}
          </div>
        )}

        {/* Centered Sharp 0px Outline CTA */}
        <div className="mt-9 flex justify-center md:mt-11">
          <a href="/kacamata" className="ow-btn-rect">
            Klik di sini untuk mencari produk
          </a>
        </div>
      </div>
    </section>
  );
}
