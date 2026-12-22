import { useState } from 'react';
import { storeConfig } from '../../data/store';

interface MaterialPillar {
  id: string;
  tabLabel: string;
  tag: string;
  title: string;
  description: string;
  specNote: string;
  image: string;
  imageAlt: string;
  sampleSlug: string;
  sampleLabel: string;
}

const MATERIAL_PILLARS: readonly MaterialPillar[] = [
  {
    id: 'acetate',
    tabLabel: 'Italian Acetate',
    tag: 'CELLULOSE ACETATE',
    title: 'Kilau Organik & Konstruksi 5-Barrel Rivet',
    description:
      'Bingkai selulosa berbasis serat kapas menghasilkan gradasi warna tortoise yang kaya, terasa hangat di kulit, serta dapat disetel presisi mengikuti lengkung telinga tanpa mudah patah.',
    specNote: 'Tahan poles ulang · Engsel 5-Barrel Rivet · Nyaman untuk lensa minus sedang',
    image: '/images/frames/moscot-lemtosh-optical-tortoise-detail.webp',
    imageAlt: 'Detail material Italian Cellulose Acetate dan engsel rivet',
    sampleSlug: 'moscot-lemtosh-optical',
    sampleLabel: 'Lihat Moscot Lemtosh',
  },
  {
    id: 'titanium',
    tabLabel: 'Beta-Titanium',
    tag: 'JAPANESE BETA-TITANIUM',
    title: 'Ultra-Ringan 13g, Hipoalergenik & Anti Karat',
    description:
      'Dipilih khusus untuk pemakai aktif yang menginginkan bingkai nyaris tanpa bobot di pangkal hidung. Lentur menerima tekanan harian dan aman untuk kulit sensitif terhadap logam biasa.',
    specNote: 'Bobot rangka 13 gram · Bebas nikel · Nosepad silikon dapat disetel',
    image: '/images/frames/boss-1458-titanium-champagne-gold-detail.webp',
    imageAlt: 'Detail bingkai Japanese Beta-Titanium ultra ringan',
    sampleSlug: 'boss-1458-titanium',
    sampleLabel: 'Lihat BOSS 1458 Titanium',
  },
  {
    id: 'ultem',
    tabLabel: 'Ultem Ultra-Light',
    tag: 'FLEXIBLE ULTEM POLYMER',
    title: 'Elastis Seharian dengan Ujung Gagang Anti-Selip',
    description:
      'Polimer optik ringan berdaya lentur tinggi yang dipadukan dengan lapisan elasto-rubber di ujung gagang agar kacamata tetap stabil saat menunduk bekerja maupun berkendara.',
    specNote: 'Bobot rangka 14 gram · Spring hinge fleksibel · Ideal kerja 8+ jam',
    image: '/images/frames/new-balance-nb09284-ultralight-matte-charcoal-detail.webp',
    imageAlt: 'Detail rangka Ultem ultra ringan dengan gagang anti-selip',
    sampleSlug: 'new-balance-nb09284-ultralight',
    sampleLabel: 'Lihat New Balance NB09284',
  },
  {
    id: 'optics',
    tabLabel: 'Lensa Optik',
    tag: 'PRECISION OPTICAL LENSES',
    title: 'Lapisan Anti-Silau, Blueray & High-Index Tipis',
    description:
      'Setiap lensa dipotong dan difokuskan mengikuti jarak pupil (PD) Anda dari rekanan resmi Essilor, Hoya, ZEISS, dan Domas—dilengkapi amplop asli serta garansi adaptasi 14 hari.',
    specNote: 'UV 400 · Opsi High-Index 1.67 · Kartu garansi resmi pabrikan',
    image: '/images/categories/cat-lens.webp',
    imageAlt: 'Kualitas lapisan lensa optik anti-refleksi dan UV 400',
    sampleSlug: '',
    sampleLabel: 'Pelajari Panduan Lensa',
  },
];

export default function DetailsMatter() {
  const [activeId, setActiveId] = useState<string>('acetate');
  const active = MATERIAL_PILLARS.find((item) => item.id === activeId) ?? MATERIAL_PILLARS[0];

  return (
    <section
      id="craftsmanship"
      aria-labelledby="details-matter-heading"
      className="scroll-mt-20 border-t border-border-subtle bg-canvas"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Kiri 50%: Macro Material Visual */}
          <div className="relative aspect-[4/3] overflow-hidden bg-surface lg:col-span-6 lg:aspect-auto lg:min-h-[520px]">
            <img
              key={active.id}
              src={active.image}
              alt={active.imageAlt}
              width="900"
              height="675"
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
            <span className="absolute bottom-4 left-4 bg-pure/95 px-3 py-1.5 text-[10.5px] font-semibold tracking-[0.14em] text-primary uppercase">
              {active.tag}
            </span>
          </div>

          {/* Kanan 50%: Editorial Whitespace & Interactive Material Switcher */}
          <div className="flex flex-col justify-center bg-canvas px-6 py-12 sm:px-10 md:px-14 lg:col-span-6 lg:py-16 xl:px-20">
            <p className="text-[11px] font-semibold tracking-[0.22em] text-muted uppercase">
              KUALITAS MATERIAL · {storeConfig.brandName.toUpperCase()}
            </p>

            <h2
              id="details-matter-heading"
              className="mt-2 font-sans text-[26px] font-bold tracking-[0.12em] text-primary uppercase sm:text-[30px]"
            >
              DETAILS MATTER
            </h2>

            {/* Material Tabs — Horizontal Single-Row Scroll on Mobile, Wrap on sm+ */}
            <div
              role="tablist"
              aria-label="Pilih kategori material kacamata"
              className="no-scrollbar -mx-6 mt-5 flex gap-2 overflow-x-auto px-6 pb-1 sm:mx-0 sm:mt-6 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
            >
              {MATERIAL_PILLARS.map((item) => {
                const isSelected = item.id === active.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setActiveId(item.id)}
                    className={`min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                      isSelected
                        ? 'border-primary bg-primary text-white'
                        : 'border-border-subtle bg-pure text-secondary hover:border-primary hover:text-primary'
                    }`}
                  >
                    {item.tabLabel}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 space-y-4">
              <h3 className="font-serif text-[22px] font-normal leading-snug text-primary sm:text-[26px]">
                {active.title}
              </h3>

              <p className="text-[14px] leading-[1.75] text-secondary">{active.description}</p>

              {/* Soft Cool-Slate Material Spec Pill */}
              <div className="inline-block rounded-md bg-slate-tint px-4 py-2.5 text-xs font-medium text-slate-ink">
                {active.specNote}
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-5 border-t border-border-subtle pt-6">
              <a
                href={active.sampleSlug ? `/koleksi/${active.sampleSlug}` : '/lensa-dan-layanan'}
                className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-bold tracking-[0.1em] text-primary uppercase underline decoration-primary/45 underline-offset-4 transition-colors hover:decoration-primary"
              >
                <span>{active.sampleLabel}</span>
                <span aria-hidden="true">›</span>
              </a>

              <a
                href="/lensa-dan-layanan"
                className="inline-flex min-h-[40px] items-center text-xs font-medium text-secondary transition-colors hover:text-primary"
              >
                Pelajari semua material &amp; lensa
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
