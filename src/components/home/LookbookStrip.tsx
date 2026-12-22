import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { formatRupiah } from '../../lib/format';
import type { FrameProduct } from '../../types/optical';

interface LookbookStripProps {
  frames: FrameProduct[];
}

interface LookbookSlide {
  id: string;
  slug: string;
  captionTag: string;
  styleNote: string;
  image: string;
  hotspotTop: string;
  hotspotLeft: string;
}

const LOOKBOOK_ITEMS: readonly LookbookSlide[] = [
  {
    id: 'look-1',
    slug: 'moscot-lemtosh-optical',
    captionTag: 'LOOK 01 · SMART CASUAL',
    styleNote: 'Blazer minimal + acetate klasik bulat',
    image: '/images/frames/moscot-lemtosh-optical-tortoise-angle.webp',
    hotspotTop: '36%',
    hotspotLeft: '49%',
  },
  {
    id: 'look-2',
    slug: 'rayban-rx5154-clubmaster',
    captionTag: 'LOOK 02 · MODERN OFFICE',
    styleNote: 'Browline ikonik untuk tampilan profesional tajam',
    image: '/images/frames/rayban-rx5154-clubmaster-black-gold-angle.webp',
    hotspotTop: '44%',
    hotspotLeft: '51%',
  },
  {
    id: 'look-3',
    slug: 'oakley-oo9102-holbrook-sun',
    captionTag: 'LOOK 03 · WEEKEND OUTDOOR',
    styleNote: 'Sunglasses gelap anti-silau dengan siluet tegas',
    image: '/images/frames/oakley-oo9102-holbrook-sun-matte-black-prizm-angle.webp',
    hotspotTop: '42%',
    hotspotLeft: '50%',
  },
];

export default function LookbookStrip({ frames }: LookbookStripProps) {
  const [activeLookId, setActiveLookId] = useState<string>('look-1');

  return (
    <section aria-labelledby="lookbook-heading" className="border-t border-border-subtle bg-canvas py-16 md:py-24">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="space-y-1.5">
            <p className="eyebrow-label">STYLE LOOKBOOK · SHOP THE LOOK</p>
            <h2
              id="lookbook-heading"
              className="font-sans text-2xl font-extrabold tracking-[-0.025em] text-primary md:text-[34px]"
            >
              Inspirasi Pemakaian Sehari-hari
            </h2>
            <p className="text-[15px] text-secondary">
              Ketuk titik pada foto untuk melihat frame yang dikenakan dan langsung cek harganya.
            </p>
          </div>
        </div>

        <div className="mt-9 grid grid-cols-1 gap-5 md:grid-cols-3">
          {LOOKBOOK_ITEMS.map((look) => {
            const matchedFrame = frames.find((f) => f.slug === look.slug);
            if (!matchedFrame) return null;
            const isOpen = activeLookId === look.id;

            return (
              <article
                key={look.id}
                onMouseEnter={() => setActiveLookId(look.id)}
                className="group relative overflow-hidden bg-surface"
              >
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={look.image}
                    alt={`${matchedFrame.brand} ${matchedFrame.modelName} — ${look.styleNote}`}
                    width="720"
                    height="900"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />

                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15"
                  />

                  {/* Top Lookbook Tag */}
                  <span className="absolute top-4 left-4 bg-black/65 px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-white uppercase">
                    {look.captionTag}
                  </span>

                  {/* Interactive Pulsing Hotspot Pin */}
                  <button
                    type="button"
                    onClick={() => setActiveLookId(look.id)}
                    aria-label={`Lihat produk ${matchedFrame.brand} ${matchedFrame.modelName}`}
                    aria-expanded={isOpen}
                    style={{ top: look.hotspotTop, left: look.hotspotLeft }}
                    className="hotspot-pulse absolute z-20 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full"
                  >
                    <span
                      className={`h-3.5 w-3.5 rounded-full border-2 border-white transition-transform duration-200 ${
                        isOpen ? 'scale-125 bg-black' : 'bg-white'
                      }`}
                    />
                  </button>

                  {/* Shoppable Floating Tag Card */}
                  <div
                    className={`absolute inset-x-4 bottom-4 z-20 transition-all duration-300 ${
                      isOpen
                        ? 'translate-y-0 opacity-100'
                        : 'translate-y-2 opacity-90 group-hover:translate-y-0 group-hover:opacity-100'
                    }`}
                  >
                    <a
                      href={`/koleksi/${matchedFrame.slug}`}
                      className="flex items-center justify-between gap-3 bg-pure/96 p-4 text-primary shadow-lg transition-colors hover:bg-pure"
                    >
                      <div className="min-w-0">
                        <p className="text-[10px] font-bold tracking-[0.14em] text-secondary uppercase">
                          {matchedFrame.brand}
                        </p>
                        <p className="truncate text-sm font-bold text-primary">
                          {matchedFrame.modelName}
                        </p>
                        <p className="price-tabular mt-0.5 text-xs font-extrabold text-primary">
                          {formatRupiah(matchedFrame.basePrice)}
                        </p>
                      </div>

                      <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center bg-primary text-white">
                        <ArrowUpRight className="h-4 w-4" strokeWidth={2} aria-hidden="true" />
                      </span>
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
