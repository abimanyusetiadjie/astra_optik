import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { formatRupiah } from '../../lib/format';
import type { FrameProduct } from '../../types/optical';

interface StyleLookbookProps {
  frames: FrameProduct[];
}

interface LookEntry {
  slug: string;
  persona: string;
  occasion: string;
  image: string;
  variantLabel: string;
}

const LOOKBOOK_ENTRIES: readonly LookEntry[] = [
  {
    slug: 'moscot-lemtosh-optical',
    persona: 'Smart Casual & Kafe',
    occasion: 'Acetate Bulat · Tortoiseshell',
    image: '/images/frames/moscot-lemtosh-optical-tortoise-angle.webp',
    variantLabel: 'Tortoiseshell',
  },
  {
    slug: 'rayban-rx5154-clubmaster',
    persona: 'Meeting & Formal Modern',
    occasion: 'Browline Klasik · Ebony & Gold',
    image: '/images/frames/rayban-rx5154-clubmaster-black-gold-angle.webp',
    variantLabel: 'Ebony & Gold',
  },
  {
    slug: 'boss-1458-titanium',
    persona: 'Eksekutif Ultra-Ringan',
    occasion: 'Beta-Titanium 13g · Champagne Gold',
    image: '/images/frames/boss-1458-titanium-champagne-gold-angle.webp',
    variantLabel: 'Champagne Gold',
  },
  {
    slug: 'oakley-oo9102-holbrook-sun',
    persona: 'Weekend & Berkendara',
    occasion: 'Polarized UV 99,9% · Matte Black',
    image: '/images/frames/oakley-oo9102-holbrook-sun-matte-black-prizm-angle.webp',
    variantLabel: 'Matte Black / Prizm Grey',
  },
];

export default function StyleLookbook({ frames }: StyleLookbookProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>(LOOKBOOK_ENTRIES[0].slug);

  const selectedEntry =
    LOOKBOOK_ENTRIES.find((item) => item.slug === selectedSlug) ?? LOOKBOOK_ENTRIES[0];
  const selectedFrame = frames.find((f) => f.slug === selectedEntry.slug);

  return (
    <section
      id="lookbook"
      aria-labelledby="style-lookbook-heading"
      className="scroll-mt-20 border-t border-border-subtle bg-canvas py-16 md:py-24"
    >
      <div className="mx-auto max-w-[1296px] px-5 md:px-8">
        {/* Clean Editorial Header Band (#F6F7F8) */}
        <div className="flex flex-col items-start justify-between gap-4 bg-surface-editorial px-6 py-6 sm:flex-row sm:items-center sm:px-8">
          <div className="space-y-1">
            <h2
              id="style-lookbook-heading"
              className="font-sans text-[20px] font-bold tracking-[0.18em] text-primary uppercase sm:text-[24px]"
            >
              STYLE POWERED BY YOU
            </h2>
            <p className="text-xs text-secondary sm:text-[13px]">
              Inspirasi pemakaian nyata di wajah — klik foto untuk melihat detail frame &amp; estimasi harga.
            </p>
          </div>

          <button
            type="button"
            data-open-style-finder
            className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 text-xs font-semibold tracking-[0.08em] text-primary uppercase underline decoration-primary/45 underline-offset-4 transition-colors hover:decoration-primary"
          >
            <span>Cek Kecocokan Wajah</span>
            <span aria-hidden="true">›</span>
          </button>
        </div>

        {/* 4-Column Portrait Lookbook Gallery */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {LOOKBOOK_ENTRIES.map((entry) => {
            const frame = frames.find((f) => f.slug === entry.slug);
            if (!frame) return null;
            const isSelected = entry.slug === selectedSlug;

            return (
              <div
                key={entry.slug}
                className={`group relative overflow-hidden bg-surface-alt transition-all ${
                  isSelected ? 'ring-2 ring-primary ring-offset-2 ring-offset-canvas' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedSlug(entry.slug)}
                  aria-label={`Tampilkan detail gaya ${frame.brand} ${frame.modelName}`}
                  aria-pressed={isSelected}
                  className="block w-full cursor-pointer text-left"
                >
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <img
                      src={entry.image}
                      alt={`${frame.brand} ${frame.modelName} dipakai untuk gaya ${entry.persona}`}
                      width="600"
                      height="800"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-2.5 text-white sm:p-4">
                      <p className="truncate text-[9.5px] font-medium tracking-[0.12em] text-white/80 uppercase sm:text-[10px] sm:tracking-[0.14em]">
                        {entry.persona}
                      </p>
                      <p className="mt-0.5 truncate text-[12px] font-semibold text-white sm:text-[13.5px]">
                        {frame.brand} {frame.modelName}
                      </p>
                      <p className="price-tabular mt-0.5 text-[11px] text-white/90 sm:text-xs">
                        {formatRupiah(frame.basePrice)}
                      </p>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Active Shoppable Lookbook Spotlight Bar */}
        {selectedFrame && (
          <div className="mt-5 flex flex-col items-start justify-between gap-4 border border-border-subtle bg-pure px-5 py-4 sm:flex-row sm:items-center sm:px-6">
            <div className="space-y-0.5">
              <p className="text-[11px] font-semibold tracking-[0.12em] text-muted uppercase">
                DIPAKAI PADA FOTO · {selectedEntry.persona}
              </p>
              <p className="text-sm font-medium text-primary">
                <strong className="font-semibold">
                  {selectedFrame.brand} {selectedFrame.modelName}
                </strong>{' '}
                <span className="text-secondary">
                  ({selectedEntry.variantLabel} · {selectedFrame.dimensions.weightGrams}g)
                </span>{' '}
                —{' '}
                <span className="price-tabular font-semibold text-primary">
                  {formatRupiah(selectedFrame.basePrice)}
                </span>
              </p>
            </div>

            <a
              href={`/koleksi/${selectedFrame.slug}`}
              className="ow-btn-pill !min-h-[42px] w-full shrink-0 !px-5 !py-2 !text-xs sm:w-auto"
            >
              <span>Lihat Frame &amp; Pilih Lensa</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
