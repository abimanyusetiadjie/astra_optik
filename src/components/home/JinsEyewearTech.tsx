import { useState } from 'react';
import { formatAddonRupiah } from '../../lib/format';
import { upgradeLensPackages } from '../../data/lenses';

interface LensVisualSpec {
  id: string;
  shortLabel: string;
  headline: string;
  benefit: string;
  rightLensTintClass: string;
  rightBadge: string;
  leftBadge: string;
  thicknessNote: string;
}

const LENS_VISUALS: readonly LensVisualSpec[] = [
  {
    id: 'crmc-standard',
    shortLabel: 'CRMC · Rp0',
    headline: 'Gratis Sepaket Frame, Bening & Anti-Pantul',
    benefit:
      'Sudah termasuk lapisan multi-coat anti-refleksi dan anti-gores dasar untuk pemakaian harian yang jernih tanpa biaya tambahan.',
    rightLensTintClass: 'bg-sky-100/20',
    leftBadge: 'Lensa Biasa (Silau)',
    rightBadge: 'CRMC Anti-Pantul (Rp0)',
    thicknessNote: 'Indeks 1.56 · Minus s/d -4.00',
  },
  {
    id: 'blueray',
    shortLabel: 'Blueray',
    headline: 'Redam Sinar Biru Layar Laptop & HP',
    benefit:
      'Menyaring paparan sinar biru gadget hingga 420nm agar mata tidak cepat lelah, kering, atau tegang saat bekerja di depan monitor.',
    rightLensTintClass: 'bg-amber-200/28',
    leftBadge: 'Tanpa Filter Layar',
    rightBadge: 'Blueray UV420',
    thicknessNote: 'Cocok kerja layar 6+ jam/hari',
  },
  {
    id: 'bluechromic',
    shortLabel: 'Bluechromic',
    headline: 'Bening di Ruangan, Otomatis Teduh di Luar',
    benefit:
      '2-in-1 praktis: menyaring sinar biru layar saat indoor sekaligus otomatis berubah gelap meredam silau matahari di luar ruangan.',
    rightLensTintClass: 'bg-neutral-900/58',
    leftBadge: 'Silau Terik Matahari',
    rightBadge: 'Bluechromic Auto-Tint',
    thicknessNote: 'Aktif Indoor + Berkendara Outdoor',
  },
  {
    id: 'high-index-167',
    shortLabel: 'Tipis 1.67',
    headline: '35% Lebih Tipis & Ringan untuk Minus Tinggi',
    benefit:
      'Desain aspheric presisi mengurangi efek mata terlihat kecil dan memangkas ketebalan tepi lensa untuk minus -4.00 ke atas.',
    rightLensTintClass: 'bg-teal-100/22',
    leftBadge: 'Lensa Tebal 1.56',
    rightBadge: 'Aspheric Tipis 1.67',
    thicknessNote: 'Rekomendasi SPH -4.00 s/d -10.00',
  },
];

export default function JinsEyewearTech() {
  const [activeLensId, setActiveLensId] = useState<string>('crmc-standard');

  const activeVisual = LENS_VISUALS.find((v) => v.id === activeLensId) ?? LENS_VISUALS[0];
  const activePkg =
    upgradeLensPackages.find((pkg) => pkg.id === activeVisual.id) ?? upgradeLensPackages[0];

  return (
    <section
      aria-label="Teknologi bingkai dan lensa optik"
      className="bg-canvas py-10 md:py-16"
    >
      <div className="mx-auto max-w-[1380px] space-y-5 px-4 sm:px-6 md:space-y-7">
        {/* BLOCK A: JINS-Inspired Frame Ergonomics & Material Precision (Warm Stone Canvas) */}
        <div className="overflow-hidden rounded-[26px] border border-border-subtle bg-[#F6F5EF]">
          <div className="grid grid-cols-1 items-center lg:grid-cols-12">
            <div className="space-y-5 p-6 sm:p-9 lg:col-span-6 lg:p-12">
              <div className="space-y-2">
                <p className="eyebrow-label text-accent-warm">
                  PRESISI MATERIAL &amp; PROPORSI FIT
                </p>
                <h2 className="font-serif text-[26px] font-normal leading-[1.18] text-primary sm:text-[34px]">
                  Ringan di Hidung. Seimbang untuk Pemakaian Seharian.
                </h2>
                <p className="text-[13.5px] leading-relaxed text-secondary sm:text-[15px]">
                  Setiap bingkai dipilih berdasarkan keseimbangan bobot, fleksibilitas engsel, dan
                  lebar lensa milimeter agar nyaman dipakai dari pagi hingga malam.
                </p>
              </div>

              {/* 3 Concrete Eyewear Spec Proofs */}
              <div className="grid grid-cols-3 gap-2.5 border-y border-border-subtle/90 py-4 sm:gap-4">
                <div>
                  <p className="price-tabular text-[18px] font-bold text-primary sm:text-[22px]">
                    12–15g
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-secondary">
                    Seri Titanium &amp; Ultem ringan
                  </p>
                </div>
                <div>
                  <p className="price-tabular text-[18px] font-bold text-primary sm:text-[22px]">
                    3 Fit
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-secondary">
                    Narrow, Medium &amp; Wide
                  </p>
                </div>
                <div>
                  <p className="price-tabular text-[18px] font-bold text-primary sm:text-[22px]">
                    100%
                  </p>
                  <p className="mt-0.5 text-[11px] leading-snug text-secondary">
                    Original &amp; servis stel gratis
                  </p>
                </div>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <a
                  href="/kacamata?fit=lightweight"
                  className="ow-btn-pill !min-h-[44px] !px-6 !text-xs"
                >
                  <span>Jelajahi Seri Ringan ≤15g ›</span>
                </a>
                <button
                  type="button"
                  onClick={() => window.dispatchEvent(new CustomEvent('open-style-finder'))}
                  className="ow-btn-pill-outline !min-h-[44px] cursor-pointer !px-5 !text-xs"
                >
                  <span>Quiz Bentuk Wajah (30 Detik)</span>
                </button>
              </div>
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden bg-surface lg:col-span-6 lg:aspect-auto lg:h-full lg:min-h-[410px]">
              <img
                src="/images/frames/moscot-lemtosh-optical-tortoise-front.webp"
                alt="Detail craftsmanship material Italian Acetate dan engsel presisi"
                width="900"
                height="675"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* BLOCK B: Interactive JINS-Style Optical Lens Clarity & Transparent Pricing */}
        <div className="overflow-hidden rounded-[26px] border border-border-subtle bg-pure p-5 sm:p-8 lg:p-11">
          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12 lg:gap-10">
            {/* Left: Visual Split Optical Lens Circle Diagram (JINS Glare/Lens Proof Style) */}
            <div className="lg:col-span-5">
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#DCEAF4] via-[#EEF3F7] to-[#D6E4EE] p-6 sm:p-8">
                {/* Pure Optical Split-Lens Circle (Zero Clipped Labels Inside Curve) */}
                <div className="relative mx-auto flex h-[184px] w-[184px] items-center justify-center overflow-hidden rounded-full border-2 border-primary/25 shadow-[0_14px_34px_rgba(20,20,22,0.12)] sm:h-[212px] sm:w-[212px]">
                  {/* Left half: Standard / Uncoated */}
                  <div className="relative flex h-full w-1/2 items-center justify-center bg-gradient-to-b from-white/80 via-sky-200/45 to-slate-300/60">
                    <span className="h-14 w-14 rounded-full bg-white/85 blur-md" aria-hidden="true" />
                  </div>

                  {/* Center Precision Divider */}
                  <div className="h-full w-[1.5px] bg-primary/40" aria-hidden="true" />

                  {/* Right half: Active Selected Lens Treatment */}
                  <div
                    className={`relative flex h-full w-1/2 items-center justify-center transition-colors duration-400 ${activeVisual.rightLensTintClass}`}
                  >
                    <span
                      aria-hidden="true"
                      className="h-10 w-10 rounded-full border border-primary/20 bg-pure/35"
                    />
                  </div>
                </div>

                {/* Clean Unclipped Side-by-Side Comparison Legend Below Lens */}
                <div className="mt-4 grid grid-cols-2 gap-2 text-center">
                  <div className="rounded-xl bg-pure/80 px-2.5 py-2">
                    <p className="text-[9.5px] font-semibold tracking-[0.08em] text-muted uppercase">
                      Kiri
                    </p>
                    <p className="mt-0.5 text-[11px] font-semibold leading-snug text-secondary">
                      {activeVisual.leftBadge}
                    </p>
                  </div>
                  <div className="rounded-xl bg-pure px-2.5 py-2 shadow-2xs">
                    <p className="text-[9.5px] font-semibold tracking-[0.08em] text-primary uppercase">
                      Kanan
                    </p>
                    <p className="mt-0.5 text-[11px] font-bold leading-snug text-primary">
                      {activeVisual.rightBadge}
                    </p>
                  </div>
                </div>

                <p className="price-tabular mt-3 text-center text-[11px] font-semibold text-primary">
                  {activeVisual.thicknessNote}
                </p>
              </div>
            </div>

            {/* Right: Interactive 4-Lens Selector + Plain-Language Specs */}
            <div className="space-y-5 lg:col-span-7">
              <div className="space-y-1.5">
                <p className="eyebrow-label">TEKNOLOGI LENSA OPTIK · ESSILOR · HOYA · ZEISS</p>
                <h2 className="ow-section-title text-[22px] leading-snug sm:text-[30px]">
                  {activeVisual.headline}
                </h2>
              </div>

              {/* Clean 2x2 Mobile / 4-Col Desktop Lens Switcher */}
              <div
                role="tablist"
                aria-label="Pilih teknologi lensa"
                className="grid grid-cols-2 gap-2 sm:grid-cols-4"
              >
                {LENS_VISUALS.map((item) => {
                  const isSelected = item.id === activeVisual.id;
                  const pkgMatch = upgradeLensPackages.find((p) => p.id === item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveLensId(item.id)}
                      className={`flex min-h-[54px] cursor-pointer flex-col items-start justify-center rounded-xl border px-3 py-2 text-left transition-all ${
                        isSelected
                          ? 'border-primary bg-primary text-white'
                          : 'border-border-subtle bg-surface/60 text-primary hover:border-primary'
                      }`}
                    >
                      <span className="text-[12px] font-semibold leading-tight">
                        {item.shortLabel}
                      </span>
                      <span
                        className={`price-tabular mt-0.5 text-[10.5px] ${
                          isSelected ? 'text-white/80' : 'text-secondary'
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

              <div className="rounded-2xl bg-surface p-4 sm:p-5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-sm font-semibold text-primary">{activePkg.name}</p>
                  <span className="price-tabular text-sm font-bold text-primary">
                    {activePkg.addonPrice === 0
                      ? 'Termasuk Frame (Rp0)'
                      : `Upgrade ${formatAddonRupiah(activePkg.addonPrice)}`}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-secondary sm:text-[13.5px]">
                  {activeVisual.benefit}
                </p>
              </div>

              <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
                <a
                  href="/lensa-dan-layanan"
                  className="ow-btn-pill !min-h-[44px] !px-6 !text-xs"
                >
                  <span>Simulasi Lensa &amp; Ganti Lensa Frame Lama ›</span>
                </a>
                <a
                  href="/softlens"
                  className="ow-btn-pill-outline !min-h-[44px] !px-5 !text-xs"
                >
                  <span>Softlens &amp; Cairan</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
