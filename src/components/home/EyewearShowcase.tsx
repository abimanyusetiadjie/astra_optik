import { useMemo, useState } from 'react';
import { formatRupiah } from '../../lib/format';
import type { FrameProduct } from '../../types/optical';

interface EyewearShowcaseProps {
  frames: FrameProduct[];
}

type FilterTab = 'bestseller' | 'optical' | 'sunglasses' | 'lightweight';

const FILTER_TABS: readonly { id: FilterTab; label: string }[] = [
  { id: 'bestseller', label: 'Terlaris' },
  { id: 'optical', label: 'Optik' },
  { id: 'sunglasses', label: 'Sunglasses' },
  { id: 'lightweight', label: 'Ringan' },
];

export default function EyewearShowcase({ frames }: EyewearShowcaseProps) {
  const [activeTab, setActiveTab] = useState<FilterTab>('bestseller');

  const [selectedVariantByFrame, setSelectedVariantByFrame] = useState<Record<string, string>>(
    () => {
      const init: Record<string, string> = {};
      for (const frame of frames) {
        const first = frame.variants.find((v) => v.inStock) ?? frame.variants[0];
        if (first) init[frame.id] = first.id;
      }
      return init;
    }
  );

  const displayedFrames = useMemo(() => {
    let list = [...frames];
    if (activeTab === 'optical') {
      list = list.filter((f) => f.shape !== 'sunglasses');
    } else if (activeTab === 'sunglasses') {
      list = list.filter((f) => f.shape === 'sunglasses');
    } else if (activeTab === 'lightweight') {
      list = list
        .filter((f) => f.dimensions.weightGrams <= 16)
        .sort((a, b) => a.dimensions.weightGrams - b.dimensions.weightGrams);
    }
    return list.slice(0, 8);
  }, [frames, activeTab]);

  return (
    <section
      id="koleksi"
      aria-labelledby="eyewear-showcase-heading"
      className="scroll-mt-20 bg-pure py-11 md:py-16"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Clean Architectural Gallery Header + 4-Col Single-Row Underline Tabs (Zero Cutoff) */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="text-center md:text-left">
            <p className="eyebrow-label">PILIHAN KURASI</p>
            <h2
              id="eyewear-showcase-heading"
              className="editorial-serif mt-1.5 text-[28px] text-primary sm:text-[34px]"
            >
              Koleksi Kacamata
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Saring kategori koleksi"
            className="grid w-full grid-cols-4 border-b border-border-subtle md:flex md:w-auto md:gap-7"
          >
            {FILTER_TABS.map((tab) => {
              const isSelected = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveTab(tab.id)}
                  className={`min-h-[44px] cursor-pointer px-1 py-2.5 text-[12.5px] tracking-[0.02em] transition-colors sm:text-[13px] ${
                    isSelected
                      ? 'border-b-2 border-primary font-semibold text-primary'
                      : 'border-b-2 border-transparent font-normal text-muted hover:text-primary'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Pure Unobstructed Studio Gallery Grid (2-Col Mobile / 4-Col Desktop — Zero Photo Overlays) */}
        <div className="mt-7 grid grid-cols-2 gap-x-3.5 gap-y-8 sm:gap-x-6 sm:gap-y-11 lg:grid-cols-4">
          {displayedFrames.map((frame) => {
            const activeVariantId = selectedVariantByFrame[frame.id] ?? frame.variants[0]?.id;
            const activeVariant =
              frame.variants.find((v) => v.id === activeVariantId) ?? frame.variants[0];
            if (!activeVariant) return null;

            return (
              <article key={frame.id} className="group flex flex-col">
                <a
                  href={`/koleksi/${frame.slug}`}
                  aria-label={`Lihat detail ${frame.brand} ${frame.modelName}`}
                  className="relative block aspect-[4/3] overflow-hidden rounded-lg bg-surface"
                >
                  <img
                    src={activeVariant.frontImage}
                    alt={`${frame.brand} ${frame.modelName} warna ${activeVariant.name}`}
                    width="900"
                    height="675"
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-opacity duration-400 group-hover:opacity-0"
                  />
                  <img
                    src={activeVariant.angleImage}
                    alt={`${frame.brand} ${frame.modelName} dipakai model`}
                    width="900"
                    height="675"
                    loading="lazy"
                    decoding="async"
                    aria-hidden="true"
                    className="absolute inset-0 h-full w-full object-cover object-top opacity-0 transition-all duration-500 group-hover:scale-[1.03] group-hover:opacity-100"
                  />
                </a>

                {/* Clean JINS x Warby Parker Product Metadata */}
                <div className="mt-3 flex flex-1 flex-col justify-between space-y-1">
                  <div>
                    <p className="price-tabular truncate text-[10px] font-medium tracking-[0.12em] text-muted uppercase">
                      {frame.brand} · {frame.dimensions.lensWidthMm}□{frame.dimensions.bridgeMm} ·{' '}
                      {frame.dimensions.weightGrams}g
                    </p>

                    <h3 className="mt-0.5 line-clamp-2 text-[13px] font-medium leading-snug text-primary sm:line-clamp-1 sm:text-[15px]">
                      <a href={`/koleksi/${frame.slug}`} className="hover:opacity-65">
                        {frame.modelName}
                      </a>
                    </h3>

                    <p className="price-tabular mt-0.5 text-[13.5px] font-semibold text-primary sm:text-[14.5px]">
                      {formatRupiah(frame.basePrice)}
                    </p>
                  </div>

                  {/* Accessible 44px-Tall Interactive Color Swatch Row */}
                  <div
                    role="group"
                    aria-label={`Warna ${frame.modelName}`}
                    className="-ml-2 flex items-center pt-0.5"
                  >
                    {frame.variants.map((variant) => {
                      const isSelected = variant.id === activeVariant.id;
                      return (
                        <button
                          key={variant.id}
                          type="button"
                          onClick={() =>
                            setSelectedVariantByFrame((prev) => ({
                              ...prev,
                              [frame.id]: variant.id,
                            }))
                          }
                          aria-label={`Warna ${variant.name}`}
                          aria-pressed={isSelected}
                          className="inline-flex h-11 w-9 cursor-pointer items-center justify-center"
                        >
                          <span
                            style={{ backgroundColor: variant.hex }}
                            className={`block h-3.5 w-3.5 rounded-full border border-black/20 ${
                              isSelected ? 'ring-2 ring-primary ring-offset-2 ring-offset-pure' : ''
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Clean Centered View-All Button */}
        <div className="mt-10 flex justify-center">
          <a
            href={activeTab === 'sunglasses' ? '/kacamata-hitam' : '/kacamata'}
            className="ow-btn-pill-outline w-full sm:w-auto sm:min-w-[240px]"
          >
            <span>Lihat Semua {frames.length} Model</span>
            <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
