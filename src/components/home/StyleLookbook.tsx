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
  image: string;
  variantLabel: string;
}

const LOOKBOOK_ENTRIES: readonly LookEntry[] = [
  {
    slug: 'moscot-lemtosh-optical',
    persona: 'Klasik Harian',
    image: '/images/frames/moscot-lemtosh-optical-tortoise-angle.webp',
    variantLabel: 'Tortoiseshell',
  },
  {
    slug: 'rayban-rx5154-clubmaster',
    persona: 'Formal Modern',
    image: '/images/frames/rayban-rx5154-clubmaster-black-gold-angle.webp',
    variantLabel: 'Ebony & Gold',
  },
  {
    slug: 'boss-1458-titanium',
    persona: 'Ultra-Ringan 13g',
    image: '/images/frames/boss-1458-titanium-champagne-gold-angle.webp',
    variantLabel: 'Champagne Gold',
  },
  {
    slug: 'oakley-oo9102-holbrook-sun',
    persona: 'Sunglasses UV400',
    image: '/images/frames/oakley-oo9102-holbrook-sun-matte-black-prizm-angle.webp',
    variantLabel: 'Matte Black / Prizm',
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
      className="scroll-mt-20 bg-canvas py-10 md:py-14"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6">
        <div className="flex items-end justify-between gap-4">
          <h2 id="style-lookbook-heading" className="ow-section-title text-[22px] sm:text-[26px]">
            Inspirasi Gaya
          </h2>
          <a
            href="/kacamata"
            className="inline-flex min-h-[40px] items-center text-xs font-medium text-secondary transition-colors hover:text-primary"
          >
            Semua Koleksi ›
          </a>
        </div>

        {/* 4 Rounded Portrait Lookbook Cards (Horizontal Snap Swipe on Mobile, 2/4-Col Grid on Tablet/Desktop) */}
        <div className="no-scrollbar -mx-4 mt-5 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 py-1.5 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:px-0 sm:py-0 lg:grid-cols-4">
          {LOOKBOOK_ENTRIES.map((entry) => {
            const frame = frames.find((f) => f.slug === entry.slug);
            if (!frame) return null;
            const isSelected = entry.slug === selectedSlug;

            return (
              <div
                key={entry.slug}
                className={`group w-[60vw] max-w-[220px] shrink-0 snap-start overflow-hidden rounded-2xl bg-surface transition-all duration-300 sm:w-auto sm:max-w-none ${
                  isSelected
                    ? 'ring-2 ring-primary ring-offset-2 ring-offset-canvas'
                    : 'hover:-translate-y-1'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedSlug(entry.slug)}
                  aria-label={`Tampilkan detail ${frame.brand} ${frame.modelName}`}
                  aria-pressed={isSelected}
                  className="block w-full cursor-pointer text-left"
                >
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <img
                      src={entry.image}
                      alt={`${frame.brand} ${frame.modelName} — ${entry.persona}`}
                      width="600"
                      height="800"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/10 to-transparent"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-3 text-white sm:p-4">
                      <span className="inline-block rounded-full bg-pure/20 px-2.5 py-0.5 text-[10px] font-medium text-white">
                        {entry.persona}
                      </span>
                      <p className="mt-1.5 truncate text-[13px] font-semibold text-white sm:text-[14px]">
                        {frame.brand} {frame.modelName}
                      </p>
                      <p className="price-tabular text-[11.5px] text-white/90">
                        {formatRupiah(frame.basePrice)}
                      </p>
                    </div>
                  </div>
                </button>
              </div>
            );
          })}
        </div>

        {/* Sleek Rounded Spotlight Pill Bar */}
        {selectedFrame && (
          <div className="mt-4 flex flex-col items-start justify-between gap-3 rounded-2xl bg-surface px-5 py-4 sm:flex-row sm:items-center sm:px-6">
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-primary">
                {selectedFrame.brand} {selectedFrame.modelName}{' '}
                <span className="font-normal text-secondary">· {selectedEntry.variantLabel}</span>
              </p>
              <p className="price-tabular text-xs font-medium text-secondary">
                {formatRupiah(selectedFrame.basePrice)} · {selectedFrame.dimensions.weightGrams}g ·{' '}
                {selectedFrame.material}
              </p>
            </div>

            <a
              href={`/koleksi/${selectedFrame.slug}`}
              className="ow-btn-pill !min-h-[42px] w-full shrink-0 !px-5 !py-2 !text-xs sm:w-auto"
            >
              <span>Lihat Frame</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        )}
      </div>
    </section>
  );
}
