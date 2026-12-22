import { useId, useMemo, useState } from 'react';
import { Check, MessageCircle, Store } from 'lucide-react';
import { storeConfig } from '../../data/store';
import { formatAddonRupiah, formatRupiah } from '../../lib/format';
import { buildProductOrderUrl, buildTryInStoreUrl } from '../../lib/whatsapp';
import type { FrameProduct, LensPackage } from '../../types/optical';

interface ProductWorkspaceProps {
  frame: FrameProduct;
  lenses: LensPackage[];
}

type GalleryViewId = 'front' | 'angle' | 'detail';

interface GalleryItem {
  id: GalleryViewId;
  label: string;
  src: string;
  alt: string;
}

export default function ProductWorkspace({ frame, lenses }: ProductWorkspaceProps) {
  const initialVariant = frame.variants.find((v) => v.inStock) ?? frame.variants[0];
  const initialLens = lenses.find((pkg) => pkg.isDefault) ?? lenses[0];

  const [selectedVariantId, setSelectedVariantId] = useState<string>(initialVariant?.id ?? '');
  const [selectedView, setSelectedView] = useState<GalleryViewId>('front');
  const [selectedLensId, setSelectedLensId] = useState<string>(initialLens?.id ?? '');

  const lensGroupName = useId();

  const activeVariant = useMemo(() => {
    return (
      frame.variants.find((variant) => variant.id === selectedVariantId) ?? frame.variants[0]
    );
  }, [frame.variants, selectedVariantId]);

  const activeLens = useMemo(() => {
    return lenses.find((pkg) => pkg.id === selectedLensId) ?? lenses[0];
  }, [lenses, selectedLensId]);

  const galleryItems: GalleryItem[] = useMemo(() => {
    if (!activeVariant) return [];
    const items: GalleryItem[] = [
      {
        id: 'front',
        label: 'Depan',
        src: activeVariant.frontImage,
        alt: `${frame.brand} ${frame.modelName} warna ${activeVariant.name} tampak depan`,
      },
      {
        id: 'angle',
        label: 'Serong 3/4',
        src: activeVariant.angleImage,
        alt: `${frame.brand} ${frame.modelName} warna ${activeVariant.name} sudut serong tiga perempat`,
      },
    ];

    if (activeVariant.detailImage) {
      items.push({
        id: 'detail',
        label: 'Detail',
        src: activeVariant.detailImage,
        alt: `${frame.brand} ${frame.modelName} warna ${activeVariant.name} detail engsel`,
      });
    }

    return items;
  }, [activeVariant, frame.brand, frame.modelName]);

  const activeGalleryItem =
    galleryItems.find((item) => item.id === selectedView) ?? galleryItems[0];

  if (!activeVariant || !activeLens || !activeGalleryItem) {
    return null;
  }

  const estimatedTotal = frame.basePrice + activeLens.addonPrice;

  const orderUrl = buildProductOrderUrl({
    frame,
    variant: activeVariant,
    lensPackage: activeLens,
  });

  const tryInStoreUrl = buildTryInStoreUrl({
    frame,
    variant: activeVariant,
    lensPackage: activeLens,
  });

  return (
    <>
      <section className="bg-canvas pt-8 pb-14 md:pt-12 md:pb-20">
        <div className="mx-auto max-w-6xl px-5 md:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* ========== KOLOM KIRI: GALERI PRODUK (6 KOLOM) ========== */}
            <div className="space-y-4 lg:sticky lg:top-28 lg:col-span-6">
              {/* Foto Utama Rasio 4:3 */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-surface p-8 sm:p-12">
                {frame.badge && (
                  <span className="absolute top-4 left-4 z-10 rounded-sm bg-canvas/92 px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-primary uppercase">
                    {frame.badge}
                  </span>
                )}

                <img
                  key={`${activeVariant.id}-${activeGalleryItem.id}`}
                  src={activeGalleryItem.src}
                  alt={activeGalleryItem.alt}
                  width="800"
                  height="600"
                  decoding="async"
                  className="h-full w-full object-contain"
                />

                <span className="absolute right-4 bottom-3 rounded-sm bg-canvas/85 px-2.5 py-1 text-[11px] font-medium text-secondary">
                  {activeGalleryItem.label} · {activeVariant.name}
                </span>
              </div>

              {/* Thumbnail Sudut (Depan, Serong 3/4, Detail) */}
              <div
                role="tablist"
                aria-label="Sudut foto produk"
                className="grid grid-cols-3 gap-3"
              >
                {galleryItems.map((item) => {
                  const isActive = item.id === activeGalleryItem.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedView(item.id)}
                      className={`group flex cursor-pointer flex-col items-center gap-1.5 rounded-md border bg-surface p-2.5 transition-colors sm:p-3 ${
                        isActive
                          ? 'border-accent-primary ring-1 ring-accent-primary'
                          : 'border-border-subtle hover:border-accent-primary/45'
                      }`}
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden">
                        <img
                          src={item.src}
                          alt={item.alt}
                          width="240"
                          height="180"
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <span
                        className={`text-[11px] font-medium ${
                          isActive ? 'text-accent-primary' : 'text-secondary group-hover:text-primary'
                        }`}
                      >
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ========== KOLOM KANAN: INFO, SWATCH & LIVE LENS ESTIMATOR (6 KOLOM) ========== */}
            <div className="space-y-8 lg:col-span-6">
              {/* Breadcrumb Ringkas */}
              <nav aria-label="Breadcrumb" className="text-xs text-secondary">
                <ol className="flex flex-wrap items-center gap-2">
                  <li>
                    <a href="/" className="transition-colors hover:text-primary">
                      Beranda
                    </a>
                  </li>
                  <li aria-hidden="true" className="text-border-subtle">/</li>
                  <li>
                    <a href="/#koleksi" className="transition-colors hover:text-primary">
                      Koleksi
                    </a>
                  </li>
                  <li aria-hidden="true" className="text-border-subtle">/</li>
                  <li aria-current="page" className="font-medium text-primary">
                    {frame.brand}
                  </li>
                </ol>
              </nav>

              {/* Header Produk */}
              <div className="space-y-3 border-b border-border-subtle pb-6">
                <p className="eyebrow-label">{frame.brand}</p>
                <h1 className="font-serif text-[30px] leading-[1.15] tracking-[-0.02em] text-primary sm:text-[38px]">
                  {frame.modelName}
                </h1>
                <p className="text-[15px] leading-[1.65] text-secondary">
                  {frame.shortDescription}
                </p>
                <div className="flex items-baseline gap-2 pt-1">
                  <span className="price-tabular text-xl font-semibold text-primary">
                    {formatRupiah(frame.basePrice)}
                  </span>
                  <span className="text-xs text-secondary">Harga frame saja</span>
                </div>
              </div>

              {/* Pemilih Varian Warna */}
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm text-secondary">
                    Warna:{' '}
                    <strong className="font-semibold text-primary">{activeVariant.name}</strong>
                  </p>

                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                      activeVariant.inStock
                        ? 'bg-surface text-accent-primary'
                        : 'bg-surface text-accent-warm'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        activeVariant.inStock ? 'bg-accent-primary' : 'bg-accent-warm'
                      }`}
                    />
                    <span>
                      {activeVariant.inStock
                        ? 'Tersedia di Gerai'
                        : 'Stok Terbatas · Cek via WA'}
                    </span>
                  </span>
                </div>

                <div
                  role="group"
                  aria-label={`Pilihan warna ${frame.brand} ${frame.modelName}`}
                  className="flex flex-wrap items-center gap-2"
                >
                  {frame.variants.map((variant) => {
                    const isSelected = variant.id === activeVariant.id;
                    return (
                      <button
                        key={variant.id}
                        type="button"
                        onClick={() => {
                          setSelectedVariantId(variant.id);
                          if (selectedView === 'detail' && !variant.detailImage) {
                            setSelectedView('front');
                          }
                        }}
                        aria-label={`Pilih warna ${variant.name}`}
                        aria-pressed={isSelected}
                        className={`inline-flex min-h-[42px] cursor-pointer items-center gap-2.5 rounded-full border px-3.5 py-2 text-xs font-medium transition-colors ${
                          isSelected
                            ? 'border-accent-primary bg-pure text-primary ring-1 ring-accent-primary'
                            : 'border-border-subtle bg-canvas text-secondary hover:border-accent-primary/45 hover:text-primary'
                        }`}
                      >
                        <span
                          style={{ backgroundColor: variant.hex }}
                          className="h-4 w-4 shrink-0 rounded-full border border-primary/20"
                        />
                        <span>{variant.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Live Lens Price Estimator (Gaya OWNDAYS) */}
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h2 className="font-sans text-base font-semibold text-primary">
                      Pilih Paket Lensa
                    </h2>
                    <p className="text-xs text-secondary">
                      Harga total otomatis menyesuaikan pilihan lensa Anda.
                    </p>
                  </div>
                  <a
                    href="/lensa-dan-layanan"
                    className="text-xs font-medium text-accent-primary underline decoration-accent-warm/60 underline-offset-4 hover:text-accent-hover"
                  >
                    Panduan Lensa →
                  </a>
                </div>

                <div role="radiogroup" aria-label="Pilihan paket lensa" className="space-y-2.5">
                  {lenses.map((pkg) => {
                    const isSelected = pkg.id === activeLens.id;
                    return (
                      <label
                        key={pkg.id}
                        className={`flex min-h-[56px] cursor-pointer items-start justify-between gap-4 rounded-md border p-4 transition-colors ${
                          isSelected
                            ? 'border-[1.5px] border-accent-primary bg-surface/50'
                            : 'border-border-subtle bg-pure hover:border-accent-primary/45'
                        }`}
                      >
                        <input
                          type="radio"
                          name={lensGroupName}
                          value={pkg.id}
                          checked={isSelected}
                          onChange={() => setSelectedLensId(pkg.id)}
                          className="sr-only"
                        />

                        <div className="flex min-w-0 items-start gap-3">
                          <span
                            aria-hidden="true"
                            className={`mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition-colors ${
                              isSelected
                                ? 'border-accent-primary bg-accent-primary text-canvas'
                                : 'border-border-subtle bg-canvas'
                            }`}
                          >
                            {isSelected && <Check className="h-3 w-3" strokeWidth={2.5} />}
                          </span>

                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-semibold text-primary">{pkg.name}</span>
                              <span className="rounded-sm bg-surface px-2 py-0.5 text-[10px] font-semibold tracking-[0.06em] text-accent-warm uppercase">
                                {pkg.shortTag}
                              </span>
                            </div>
                            <p className="text-xs leading-relaxed text-secondary">{pkg.summary}</p>
                            {isSelected && pkg.prescriptionLimit && (
                              <p className="pt-0.5 text-[11px] font-medium text-accent-primary">
                                Jangkauan resep standar: {pkg.prescriptionLimit}
                              </p>
                            )}
                          </div>
                        </div>

                        <span className="price-tabular shrink-0 text-sm font-semibold text-primary">
                          {formatAddonRupiah(pkg.addonPrice)}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Blok Ringkasan Harga Real-Time */}
              <div className="space-y-4 rounded-md border border-border-subtle bg-surface/75 p-5 sm:p-6">
                <dl className="space-y-2.5 text-sm">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-secondary">
                      Harga Frame ({frame.brand} {frame.modelName})
                    </dt>
                    <dd className="price-tabular font-medium text-primary">
                      {formatRupiah(frame.basePrice)}
                    </dd>
                  </div>

                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-secondary">Paket Lensa ({activeLens.name})</dt>
                    <dd className="price-tabular font-medium text-primary">
                      {formatAddonRupiah(activeLens.addonPrice)}
                    </dd>
                  </div>

                  <div className="flex items-baseline justify-between gap-4 border-t border-border-subtle pt-3">
                    <dt className="text-base font-semibold text-primary">Estimasi Total</dt>
                    <dd className="price-tabular text-2xl font-semibold text-accent-primary">
                      {formatRupiah(estimatedTotal)}
                    </dd>
                  </div>
                </dl>

                {/* 2 Tombol Aksi Konversi WhatsApp */}
                <div className="space-y-2.5 pt-2">
                  <a
                    href={orderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-md bg-accent-primary px-6 py-3 text-sm font-medium text-canvas transition-colors hover:bg-accent-hover"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                    <span>Pesan / Tanya Resep via WhatsApp</span>
                  </a>

                  <a
                    href={tryInStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md border border-border-subtle bg-pure px-6 py-3 text-sm font-medium text-primary transition-colors hover:bg-surface"
                  >
                    <Store className="h-4 w-4 shrink-0 text-accent-warm" strokeWidth={1.75} aria-hidden="true" />
                    <span>Coba Langsung di Toko (Reservasi)</span>
                  </a>
                </div>

                <p className="text-center text-xs leading-relaxed text-secondary">
                  Pemeriksaan mata presisi gratis &amp; garansi adaptasi resep 14 hari di gerai{' '}
                  {storeConfig.cityArea}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inovasi Mobile UX: Sticky Bottom Bar (khusus layar mobile < md) */}
      <div
        role="region"
        aria-label="Ringkasan harga dan aksi cepat WhatsApp"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-border-subtle bg-pure px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(30,28,26,0.06)] md:hidden"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-medium text-secondary">Estimasi Total</p>
            <p className="price-tabular truncate text-base font-semibold text-primary">
              {formatRupiah(estimatedTotal)}
            </p>
            <p className="truncate text-[11px] text-secondary">
              {activeVariant.name} · {activeLens.name}
            </p>
          </div>

          <a
            href={orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-md bg-accent-primary px-4 py-2.5 text-xs font-medium text-canvas transition-colors hover:bg-accent-hover"
          >
            <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
            <span>Tanya via WA</span>
          </a>
        </div>
      </div>
    </>
  );
}
