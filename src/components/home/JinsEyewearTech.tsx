import { useState } from 'react';
import { formatAddonRupiah } from '../../lib/format';
import { upgradeLensPackages } from '../../data/lenses';

interface LensEngineeringSpec {
  id: string;
  shortLabel: string;
  headline: string;
  benefit: string;
  indexLabel: string;
  edgeProfileMm: number;
  blueProtectionPct: number;
  uvGlarePct: number;
  idealNote: string;
}

const LENS_SPECS: readonly LensEngineeringSpec[] = [
  {
    id: 'crmc-standard',
    shortLabel: 'CRMC',
    headline: 'Gratis Sepaket Frame, Jernih & Anti-Pantul',
    benefit:
      'Lapisan multi-coat anti-refleksi, anti-gores harian, dan UV400 sudah termasuk Rp0 saat membeli bingkai baru.',
    indexLabel: 'Indeks 1.56 Standar',
    edgeProfileMm: 5.2,
    blueProtectionPct: 25,
    uvGlarePct: 45,
    idealNote: 'Minus ringan hingga -4.00 D · Pemakaian harian',
  },
  {
    id: 'blueray',
    shortLabel: 'Blueray',
    headline: 'Filter Sinar Biru Layar Laptop & Smartphone',
    benefit:
      'Menyaring spektrum cahaya biru 400–420nm agar mata tetap rileks dan tidak mudah perih saat bekerja lama di depan monitor.',
    indexLabel: 'Indeks 1.56 Blue-Cut',
    edgeProfileMm: 5.0,
    blueProtectionPct: 92,
    uvGlarePct: 55,
    idealNote: 'Kerja layar 6+ jam/hari · Bening natural',
  },
  {
    id: 'bluechromic',
    shortLabel: 'Bluechromic',
    headline: 'Bening di Ruangan, Otomatis Gelap di Terik Matahari',
    benefit:
      'Satu kacamata untuk semua kondisi: menyaring sinar biru layar saat indoor sekaligus meredam silau UV saat berkendara siang hari.',
    indexLabel: 'Indeks 1.56 Photochromic',
    edgeProfileMm: 5.0,
    blueProtectionPct: 94,
    uvGlarePct: 95,
    idealNote: 'Indoor + Outdoor aktif · Transisi cepat',
  },
  {
    id: 'high-index-167',
    shortLabel: 'Tipis 1.67',
    headline: '35% Lebih Tipis & Ringan untuk Minus Tinggi',
    benefit:
      'Material aspheric indeks tinggi memangkas ketebalan tepi lensa secara signifikan dan mengurangi distorsi agar mata tampak proporsional.',
    indexLabel: 'Indeks 1.67 Aspheric',
    edgeProfileMm: 3.3,
    blueProtectionPct: 92,
    uvGlarePct: 60,
    idealNote: 'Rekomendasi SPH -4.00 s/d -10.00 D',
  },
];

function TechnicalLensCrossSection({
  edgeMm,
  isDarkTint,
}: {
  edgeMm: number;
  isDarkTint: boolean;
}) {
  const halfEdge = Math.round(edgeMm * 6.2);
  const topY = 64 - halfEdge;
  const botY = 64 + halfEdge;

  return (
    <svg
      viewBox="0 0 320 128"
      fill="none"
      role="img"
      aria-label={`Diagram penampang teknis lensa ketebalan tepi ${edgeMm} milimeter`}
      className="h-28 w-full max-w-[300px]"
    >
      {/* Architectural Grid Lines */}
      <line x1="20" y1="64" x2="300" y2="64" stroke="#D7D4CC" strokeDasharray="3 3" strokeWidth="1" />
      <line x1="56" y1="16" x2="56" y2="112" stroke="#E2DFD7" strokeWidth="1" />
      <line x1="264" y1="16" x2="264" y2="112" stroke="#E2DFD7" strokeWidth="1" />

      {/* Frame Rim Cross-Section */}
      <rect x="44" y="45" width="12" height="38" rx="2" fill="#D5D2CA" />
      <rect x="264" y="45" width="12" height="38" rx="2" fill="#D5D2CA" />

      {/* Precision Concave Lens Profile */}
      <path
        d={`M56 ${topY} Q160 55 264 ${topY} L264 ${botY} Q160 73 56 ${botY} Z`}
        fill={isDarkTint ? '#111111' : '#111111'}
        fillOpacity={isDarkTint ? '0.28' : '0.09'}
        stroke="#111111"
        strokeWidth="1.75"
      />

      {/* Millimeter Measurement Dimension Caliper */}
      <line x1="290" y1={topY} x2="290" y2={botY} stroke="#111111" strokeWidth="1.2" />
      <line x1="285" y1={topY} x2="295" y2={topY} stroke="#111111" strokeWidth="1.2" />
      <line x1="285" y1={botY} x2="295" y2={botY} stroke="#111111" strokeWidth="1.2" />
    </svg>
  );
}

export default function JinsEyewearTech() {
  const [activeLensId, setActiveLensId] = useState<string>('crmc-standard');

  const activeSpec = LENS_SPECS.find((s) => s.id === activeLensId) ?? LENS_SPECS[0];
  const activePkg =
    upgradeLensPackages.find((pkg) => pkg.id === activeSpec.id) ?? upgradeLensPackages[0];

  return (
    <section aria-label="Craftsmanship material dan teknologi lensa" className="w-full">
      {/* BAND A: Full-Bleed Tokyo Cream Craftsmanship Split (JINS Golden Ratio Restraint — Zero Outer Box) */}
      <div className="w-full border-b border-border-subtle bg-surface-editorial">
        <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-center lg:grid-cols-12">
          <div className="space-y-6 px-5 py-11 sm:px-8 sm:py-14 lg:col-span-6 lg:px-14 lg:py-16">
            <div className="space-y-2.5">
              <p className="eyebrow-label text-accent-warm">CRAFTSMANSHIP &amp; PROPORSI FIT</p>
              <h2 className="editorial-serif text-[30px] text-primary sm:text-[38px] lg:text-[42px]">
                Ringan di Hidung. <span className="italic">Seimbang Seharian.</span>
              </h2>
              <p className="max-w-md text-[13.5px] leading-relaxed text-secondary sm:text-[15px]">
                Setiap bingkai dipilih berdasarkan distribusi bobot, fleksibilitas engsel, dan
                ukuran milimeter yang proporsional dengan struktur wajah Asia.
              </p>
            </div>

            {/* 3 Hairline-Divided Spec Metrics */}
            <div className="grid grid-cols-3 divide-x divide-border-mid/70 border-y border-border-mid/70 py-4">
              <div className="pr-3">
                <p className="price-tabular text-[20px] font-medium text-primary sm:text-[24px]">
                  12–15g
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-secondary">
                  Titanium &amp; Ultem ringan
                </p>
              </div>
              <div className="px-3">
                <p className="price-tabular text-[20px] font-medium text-primary sm:text-[24px]">
                  3 Fit
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-secondary">
                  Narrow, Medium, Wide
                </p>
              </div>
              <div className="pl-3">
                <p className="price-tabular text-[20px] font-medium text-primary sm:text-[24px]">
                  Gratis
                </p>
                <p className="mt-0.5 text-[11px] leading-snug text-secondary">
                  Stel &amp; cuci ultrasonik
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 pt-1 text-xs font-medium">
              <a
                href="/kacamata?fit=lightweight"
                className="ow-btn-pill !min-h-[44px] !px-6 !text-xs"
              >
                Jelajahi Seri Ringan
              </a>
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-style-finder'))}
                className="inline-flex min-h-[44px] cursor-pointer items-center text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
              >
                Quiz Bentuk Wajah (30 Detik) →
              </button>
            </div>
          </div>

          <div className="aspect-[4/3] w-full overflow-hidden bg-surface lg:col-span-6 lg:aspect-auto lg:h-full lg:min-h-[460px]">
            <img
              src="/images/frames/moscot-lemtosh-optical-tortoise-front.webp"
              alt="Detail presisi material Italian Acetate dan engsel kacamata"
              width="900"
              height="675"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>

      {/* BAND B: Full-Bleed Architectural Optical Lens Engineering Matrix (No Clipart Circles!) */}
      <div className="w-full border-b border-border-subtle bg-pure py-11 md:py-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div className="space-y-1.5">
              <p className="eyebrow-label">TEKNOLOGI LENSA · ESSILOR · HOYA · ZEISS</p>
              <h2 className="editorial-serif text-[28px] text-primary sm:text-[36px]">
                Lensa Transparan Sesuai Aktivitas.
              </h2>
            </div>
            <a
              href="/lensa-dan-layanan"
              className="inline-flex min-h-[40px] items-center text-xs font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
            >
              Simulasi &amp; Ganti Lensa Frame Lama →
            </a>
          </div>

          {/* 4-Col Architectural Hairline Tab Strip */}
          <div
            role="tablist"
            aria-label="Pilih spesifikasi lensa optik"
            className="mt-7 grid grid-cols-2 border-t border-l border-border-subtle sm:grid-cols-4"
          >
            {LENS_SPECS.map((item) => {
              const isSelected = item.id === activeSpec.id;
              const pkgMatch = upgradeLensPackages.find((p) => p.id === item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveLensId(item.id)}
                  className={`flex min-h-[60px] cursor-pointer flex-col items-start justify-center border-r border-b border-border-subtle px-4 py-3 text-left transition-colors ${
                    isSelected
                      ? 'bg-primary text-white'
                      : 'bg-pure text-primary hover:bg-surface-alt'
                  }`}
                >
                  <span className="text-[13px] font-medium">{item.shortLabel}</span>
                  <span
                    className={`price-tabular mt-0.5 text-[11px] ${
                      isSelected ? 'text-white/75' : 'text-secondary'
                    }`}
                  >
                    {pkgMatch && pkgMatch.addonPrice === 0
                      ? 'Gratis Rp0'
                      : pkgMatch
                        ? formatAddonRupiah(pkgMatch.addonPrice)
                        : ''}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Clean 2-Col Technical Blueprint & Specification Sheet */}
          <div className="grid grid-cols-1 border-x border-b border-border-subtle bg-surface-alt lg:grid-cols-12">
            {/* Left: Precision Lens Profile Blueprint SVG */}
            <div className="flex flex-col items-center justify-center border-b border-border-subtle bg-surface px-6 py-8 lg:col-span-5 lg:border-r lg:border-b-0">
              <TechnicalLensCrossSection
                edgeMm={activeSpec.edgeProfileMm}
                isDarkTint={activeSpec.id === 'bluechromic'}
              />
              <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-[11px] text-secondary">
                <span className="font-medium text-primary">{activeSpec.indexLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="price-tabular">
                  Profil Tepi ±{activeSpec.edgeProfileMm.toFixed(1)} mm (pada -5.00 D)
                </span>
              </div>
            </div>

            {/* Right: Crisp Specs & Performance Meters */}
            <div className="flex flex-col justify-between space-y-6 bg-pure p-6 sm:p-8 lg:col-span-7 lg:p-10">
              <div className="space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-[18px] font-medium text-primary sm:text-[21px]">
                    {activeSpec.headline}
                  </h3>
                  <span className="price-tabular text-sm font-semibold text-primary">
                    {activePkg.addonPrice === 0
                      ? 'Gratis (Rp0)'
                      : formatAddonRupiah(activePkg.addonPrice)}
                  </span>
                </div>

                <p className="text-[13.5px] leading-relaxed text-secondary">{activeSpec.benefit}</p>
                <p className="price-tabular text-xs font-medium text-primary">
                  {activeSpec.idealNote}
                </p>
              </div>

              {/* Clean Minimal Optical Performance Bars */}
              <div className="grid grid-cols-2 gap-5 border-t border-border-subtle pt-5">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11.5px]">
                    <span className="text-secondary">Filter Sinar Biru</span>
                    <span className="price-tabular font-semibold text-primary">
                      {activeSpec.blueProtectionPct}%
                    </span>
                  </div>
                  <div className="h-[3px] w-full bg-border-subtle">
                    <div
                      style={{ width: `${activeSpec.blueProtectionPct}%` }}
                      className="h-full bg-primary transition-all duration-400"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11.5px]">
                    <span className="text-secondary">Redam Silau Luar</span>
                    <span className="price-tabular font-semibold text-primary">
                      {activeSpec.uvGlarePct}%
                    </span>
                  </div>
                  <div className="h-[3px] w-full bg-border-subtle">
                    <div
                      style={{ width: `${activeSpec.uvGlarePct}%` }}
                      className="h-full bg-primary transition-all duration-400"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
