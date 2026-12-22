import { useEffect, useMemo, useState } from 'react';
import { ArrowRight, RotateCcw, Store } from 'lucide-react';
import { storeConfig } from '../../data/store';
import { formatRupiah } from '../../lib/format';
import type { FaceShape, FrameProduct, FrameShape } from '../../types/optical';

type FilterShape = 'all' | FrameShape;

interface CuratedCatalogProps {
  frames: FrameProduct[];
}

interface FilterFaceShapeDetail {
  faceShape?: FaceShape;
}

declare global {
  interface Window {
    __pendingFaceShapeFilter?: FaceShape | null;
  }
}

const FACE_SHAPE_LABELS: Record<FaceShape, string> = {
  bulat: 'Bulat',
  oval: 'Oval',
  kotak: 'Kotak',
  hati: 'Hati',
};

const VALID_FACE_SHAPES: readonly FaceShape[] = ['bulat', 'oval', 'kotak', 'hati'];

function isValidFaceShape(value: unknown): value is FaceShape {
  return (
    typeof value === 'string' &&
    (VALID_FACE_SHAPES as readonly string[]).includes(value)
  );
}

const SHAPE_FILTERS: readonly { id: FilterShape; label: string }[] = [
  { id: 'all', label: 'Semua' },
  { id: 'bulat', label: 'Bulat' },
  { id: 'kotak', label: 'Kotak' },
  { id: 'aviator', label: 'Aviator' },
  { id: 'sunglasses', label: 'Sunglasses' },
];

function ShapeSilhouetteIcon({ shape }: { shape: FilterShape }) {
  switch (shape) {
    case 'bulat':
      return (
        <svg
          width="24"
          height="14"
          viewBox="0 0 28 14"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <circle cx="7.5" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="20.5" cy="7" r="4.5" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M12 6.5C13 5.5 15 5.5 16 6.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path d="M1 6.5H3M25 6.5H27" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'kotak':
      return (
        <svg
          width="24"
          height="14"
          viewBox="0 0 28 14"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect x="2.5" y="3" width="9.5" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <rect x="16" y="3" width="9.5" height="8" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M12 6H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M1 5.5H2.5M25.5 5.5H27" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'aviator':
      return (
        <svg
          width="24"
          height="14"
          viewBox="0 0 28 14"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <path
            d="M2.5 4.2C2.5 3.3 3.5 3 7.5 3C11.2 3 12 4.2 12 6.2C12 9.4 10 11.4 7 11.4C4 11.4 2.5 8.8 2.5 4.2Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M25.5 4.2C25.5 3.3 24.5 3 20.5 3C16.8 3 16 4.2 16 6.2C16 9.4 18 11.4 21 11.4C24 11.4 25.5 8.8 25.5 4.2Z"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M10.5 3.2H17.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
          <path d="M12 5.8Q14 4.8 16 5.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
        </svg>
      );
    case 'sunglasses':
      return (
        <svg
          width="24"
          height="14"
          viewBox="0 0 28 14"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect
            x="2.5"
            y="2.8"
            width="9.5"
            height="8.4"
            rx="2.2"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <rect
            x="16"
            y="2.8"
            width="9.5"
            height="8.4"
            rx="2.2"
            fill="currentColor"
            fillOpacity="0.22"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path d="M12 5.5H16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'all':
    default:
      return (
        <svg
          width="18"
          height="14"
          viewBox="0 0 18 14"
          fill="none"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect x="1.5" y="1.5" width="5.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <rect x="11" y="1.5" width="5.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <rect x="1.5" y="8" width="5.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
          <rect x="11" y="8" width="5.5" height="4.5" rx="1" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      );
  }
}

export default function CuratedCatalog({ frames }: CuratedCatalogProps) {
  const [activeShape, setActiveShape] = useState<FilterShape>('all');
  const [activeFaceShape, setActiveFaceShape] = useState<FaceShape | null>(null);
  const [selectedVariantByFrame, setSelectedVariantByFrame] = useState<Record<string, string>>(
    () => {
      const initial: Record<string, string> = {};
      for (const frame of frames) {
        const firstInStock = frame.variants.find((v) => v.inStock) ?? frame.variants[0];
        if (firstInStock) {
          initial[frame.id] = firstInStock.id;
        }
      }
      return initial;
    }
  );

  useEffect(() => {
    if (isValidFaceShape(window.__pendingFaceShapeFilter)) {
      setActiveFaceShape(window.__pendingFaceShapeFilter);
      setActiveShape('all');
      window.__pendingFaceShapeFilter = null;
    }

    const handleFaceShapeFilter = (event: Event) => {
      const customEvent = event as CustomEvent<FilterFaceShapeDetail | undefined>;
      const faceShape = customEvent.detail?.faceShape;
      if (isValidFaceShape(faceShape)) {
        setActiveFaceShape(faceShape);
        setActiveShape('all');
      }
    };

    window.addEventListener('filter-by-face-shape', handleFaceShapeFilter);
    return () => {
      window.removeEventListener('filter-by-face-shape', handleFaceShapeFilter);
    };
  }, []);

  const filteredFrames = useMemo(() => {
    return frames.filter((frame) => {
      const matchesShape = activeShape === 'all' || frame.shape === activeShape;
      const matchesFace =
        activeFaceShape === null || frame.recommendedFaces.includes(activeFaceShape);
      return matchesShape && matchesFace;
    });
  }, [frames, activeShape, activeFaceShape]);

  const handleVariantSelect = (frameId: string, variantId: string) => {
    setSelectedVariantByFrame((prev) => ({
      ...prev,
      [frameId]: variantId,
    }));
  };

  const handleOpenBooking = () => {
    window.dispatchEvent(new CustomEvent('open-booking-modal'));
  };

  return (
    <section id="koleksi" className="scroll-mt-20 bg-canvas py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        {/* Header Seksi */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl space-y-2.5">
            <p className="eyebrow-label">Koleksi Pilihan Online</p>
            <h2 className="font-serif text-[28px] leading-[1.2] text-primary md:text-[38px]">
              Kurasi Frame Unggulan
            </h2>
            <p className="text-[15px] leading-[1.65] text-secondary">
              Sengaja kami kurasi {frames.length} siluet paling nyaman dan relevan untuk wajah
              Asia — klik titik warna untuk melihat varian atau buka detail untuk menghitung harga
              paket lensa.
            </p>
          </div>

          <p className="price-tabular text-xs font-medium text-secondary">
            Menampilkan {filteredFrames.length} dari {frames.length} frame kurasi
          </p>
        </div>

        {/* Pill Filter Bentuk Frame ala OWNDAYS */}
        <div
          role="tablist"
          aria-label="Filter bentuk frame"
          className="mt-8 flex max-w-full items-center gap-2.5 overflow-x-auto pb-2"
        >
          {SHAPE_FILTERS.map((filter) => {
            const isActive = activeShape === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveShape(filter.id)}
                className={`inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-2.5 rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
                  isActive
                    ? 'border-accent-primary bg-accent-primary text-canvas'
                    : 'border-border-subtle bg-transparent text-primary hover:border-accent-primary/45 hover:bg-surface/70'
                }`}
              >
                <ShapeSilhouetteIcon shape={filter.id} />
                <span>{filter.label}</span>
              </button>
            );
          })}
        </div>

        {/* Banner Aktif Filter Bentuk Wajah */}
        {activeFaceShape && (
          <div
            role="status"
            aria-live="polite"
            className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-md border border-accent-warm/35 bg-surface px-4 py-3 text-sm text-primary"
          >
            <p>
              Menampilkan rekomendasi untuk wajah{' '}
              <strong className="font-semibold text-accent-primary">
                {FACE_SHAPE_LABELS[activeFaceShape]}
              </strong>
              {activeShape !== 'all' && (
                <span className="text-secondary"> · Bentuk {activeShape}</span>
              )}
            </p>

            <button
              type="button"
              onClick={() => {
                setActiveFaceShape(null);
                setActiveShape('all');
              }}
              className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border border-border-subtle bg-pure px-4 py-1.5 text-xs font-medium text-primary transition-colors hover:border-accent-primary hover:text-accent-primary"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>Reset Filter</span>
            </button>
          </div>
        )}

        {/* Grid Koleksi 3 Kolom Lega (Gaya Bridges Eyewear) */}
        {filteredFrames.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
            {filteredFrames.map((frame) => {
              const activeVariantId = selectedVariantByFrame[frame.id] ?? frame.variants[0]?.id;
              const activeVariant =
                frame.variants.find((variant) => variant.id === activeVariantId) ??
                frame.variants[0];

              if (!activeVariant) return null;

              const detailHref = `/koleksi/${frame.slug}`;

              return (
                <article key={frame.id} className="group flex flex-col">
                  {/* Area Gambar 4:3 — Tanpa Border Kotak Tebal & Tanpa Drop Shadow Berat */}
                  <a
                    href={detailHref}
                    aria-label={`Lihat detail ${frame.brand} ${frame.modelName}`}
                    className="relative block aspect-[4/3] overflow-hidden rounded-md bg-surface p-6 sm:p-8"
                  >
                    {frame.badge && (
                      <span className="absolute top-3 left-3 z-10 rounded-sm bg-canvas/90 px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-primary uppercase">
                        {frame.badge}
                      </span>
                    )}

                    {/* Foto Tampak Depan */}
                    <img
                      src={activeVariant.frontImage}
                      alt={`${frame.brand} ${frame.modelName} warna ${activeVariant.name} tampak depan`}
                      width="800"
                      height="600"
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-contain transition-opacity duration-300 group-hover:opacity-0"
                    />

                    {/* Foto Sudut 3/4 saat Hover */}
                    <img
                      src={activeVariant.angleImage}
                      alt={`${frame.brand} ${frame.modelName} warna ${activeVariant.name} sudut tiga perempat`}
                      width="800"
                      height="600"
                      loading="lazy"
                      decoding="async"
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full object-contain p-6 opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:p-8"
                    />
                  </a>

                  {/* Info Bawah */}
                  <div className="mt-4 flex flex-1 flex-col justify-between space-y-3">
                    <div className="space-y-1">
                      <p className="text-[11px] font-semibold tracking-[0.12em] text-accent-warm uppercase">
                        {frame.brand}
                      </p>
                      <h3 className="text-[17px] font-medium text-primary">
                        <a
                          href={detailHref}
                          className="transition-colors hover:text-accent-primary"
                        >
                          {frame.modelName}
                        </a>
                      </h3>
                    </div>

                    {/* Color Swatches Interaktif */}
                    <div className="flex items-center justify-between gap-2">
                      <div
                        role="group"
                        aria-label={`Pilihan warna ${frame.brand} ${frame.modelName}`}
                        className="flex items-center gap-0.5"
                      >
                        {frame.variants.map((variant) => {
                          const isSelected = variant.id === activeVariant.id;
                          return (
                            <button
                              key={variant.id}
                              type="button"
                              onClick={() => handleVariantSelect(frame.id, variant.id)}
                              aria-label={`Pilih warna ${variant.name} untuk ${frame.brand} ${frame.modelName}`}
                              aria-pressed={isSelected}
                              title={variant.name}
                              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full"
                            >
                              <span
                                style={{ backgroundColor: variant.hex }}
                                className={`h-4 w-4 rounded-full border border-primary/15 transition-transform ${
                                  isSelected
                                    ? 'scale-105 ring-1 ring-primary ring-offset-2 ring-offset-canvas'
                                    : 'hover:scale-110'
                                }`}
                              />
                            </button>
                          );
                        })}
                      </div>

                      <span className="truncate text-xs text-secondary">
                        {activeVariant.name}
                      </span>
                    </div>

                    {/* Harga & Tautan Estimasi */}
                    <div className="flex items-baseline justify-between border-t border-border-subtle/80 pt-3">
                      <div className="flex items-baseline gap-2">
                        <span className="price-tabular text-base font-semibold text-primary">
                          {formatRupiah(frame.basePrice)}
                        </span>
                        <span className="text-xs text-secondary">Frame saja</span>
                      </div>

                      <a
                        href={detailHref}
                        className="inline-flex items-center gap-1 text-xs font-medium text-accent-primary transition-colors hover:text-accent-hover"
                      >
                        <span>Hitung Lensa</span>
                        <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-10 rounded-md border border-border-subtle bg-surface/70 px-6 py-12 text-center">
            <p className="text-base font-medium text-primary">
              Belum ada frame dengan kombinasi filter tersebut di etalase online.
            </p>
            <p className="mt-1.5 text-sm text-secondary">
              Coba tampilkan semua bentuk atau kunjungi gerai {storeConfig.cityArea} untuk puluhan
              model tambahan.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveShape('all');
                setActiveFaceShape(null);
              }}
              className="mt-5 inline-flex min-h-[42px] cursor-pointer items-center justify-center rounded-md bg-accent-primary px-5 py-2 text-sm font-medium text-canvas transition-colors hover:bg-accent-hover"
            >
              Tampilkan Semua Frame
            </button>
          </div>
        )}

        {/* Store Teaser Banner */}
        <div className="mt-14 rounded-md border border-border-subtle bg-surface p-7 md:mt-16 md:p-10">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div className="max-w-2xl space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.12em] text-accent-warm uppercase">
                <Store className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
                <span>Lebih Banyak Pilihan di Gerai Fisik</span>
              </div>
              <h3 className="font-serif text-[22px] font-normal leading-snug text-primary md:text-[26px]">
                Tersedia puluhan koleksi frame multi-brand tambahan di gerai {storeConfig.cityArea}.
              </h3>
              <p className="text-sm leading-relaxed text-secondary md:text-[15px]">
                Katalog online kami sengaja dibatasi agar mudah dibandingkan. Datang langsung untuk
                mencoba lebih banyak ukuran sempit hingga lebar, sekaligus periksa mata gratis
                bersama optometris kami.
              </p>
            </div>

            <button
              type="button"
              onClick={handleOpenBooking}
              className="inline-flex min-h-[46px] shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md bg-accent-primary px-6 py-3 text-sm font-medium text-canvas transition-colors hover:bg-accent-hover"
            >
              <span>Jadwalkan Kunjungan</span>
              <ArrowRight className="h-4 w-4" strokeWidth={1.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
