import { useId, useMemo, useState } from 'react';
import { Check, MessageCircle, Store } from 'lucide-react';
import { storeConfig } from '../../data/store';
import { formatAddonRupiah, formatDimensions, formatRupiah } from '../../lib/format';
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
  isModelShot: boolean;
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
        label: 'Foto Studio',
        src: activeVariant.frontImage,
        alt: `${frame.brand} ${frame.modelName} warna ${activeVariant.name} foto studio`,
        isModelShot: false,
      },
      {
        id: 'angle',
        label: 'Dipakai Model',
        src: activeVariant.angleImage,
        alt: `${frame.brand} ${frame.modelName} warna ${activeVariant.name} dipakai model`,
        isModelShot: true,
      },
    ];

    if (activeVariant.detailImage) {
      items.push({
        id: 'detail',
        label: 'Detail',
        src: activeVariant.detailImage,
        alt: `${frame.brand} ${frame.modelName} warna ${activeVariant.name} detail frame`,
        isModelShot: false,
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
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
            {/* ========== KOLOM KIRI: GALERI PRODUK (6 KOLOM) ========== */}
            <div className="space-y-3.5 lg:sticky lg:top-24 lg:col-span-6">
              <div className="relative aspect-[4/3] overflow-hidden bg-surface">
                {frame.badge && (
                  <span className="absolute top-4 left-4 z-10 bg-primary px-2.5 py-1 text-[10px] font-bold tracking-[0.12em] text-white uppercase">
                    {frame.badge}
                  </span>
                )}

                <img
                  key={`${activeVariant.id}-${activeGalleryItem.id}`}
                  src={activeGalleryItem.src}
                  alt={activeGalleryItem.alt}
                  width="900"
                  height="675"
                  loading="lazy"
                  decoding="async"
                  className={`h-full w-full object-cover ${
                    activeGalleryItem.isModelShot ? 'object-top' : 'object-center'
                  }`}
                />

                <span className="absolute right-4 bottom-3 bg-pure/92 px-2.5 py-1 text-[11px] font-bold text-primary">
                  {activeGalleryItem.label} · {activeVariant.name}
                </span>
              </div>

              {/* Thumbnail Sudut (Foto Studio, Dipakai Model, Detail) */}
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
                      className={`group flex cursor-pointer flex-col overflow-hidden border bg-pure transition-colors ${
                        isActive
                          ? 'border-primary ring-1 ring-primary'
                          : 'border-border-subtle hover:border-primary/50'
                      }`}
                    >
                      <div className="aspect-[4/3] w-full overflow-hidden bg-surface">
                        <img
                          src={item.src}
                          alt={item.alt}
                          width="300"
                          height="225"
                          loading="lazy"
                          decoding="async"
                          className={`h-full w-full object-cover ${
                            item.isModelShot ? 'object-top' : 'object-center'
                          }`}
                        />
                      </div>
                      <span
                        className={`py-2 text-center text-[11px] font-bold tracking-[0.04em] uppercase ${
                          isActive ? 'text-primary' : 'text-secondary group-hover:text-primary'
                        }`}
                      >
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* ========== KOLOM KANAN: OWNDAYS STEP-BY-STEP CONFIGURATOR (6 KOLOM) ========== */}
            <div className="space-y-8 lg:col-span-6">
              {/* Breadcrumb */}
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
                  <li aria-current="page" className="font-bold text-primary">
                    {frame.brand}
                  </li>
                </ol>
              </nav>

              {/* Header Produk & Quick Spec Tag */}
              <div className="space-y-3 border-b border-border-subtle pb-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="eyebrow-label">{frame.brand}</p>
                  <span className="price-tabular bg-surface px-2.5 py-1 text-[11px] font-semibold text-primary">
                    {formatDimensions(frame.dimensions)} · {frame.dimensions.weightGrams}g
                  </span>
                </div>

                <h1 className="ow-section-title text-[26px] leading-[1.18] sm:text-[34px]">
                  {frame.modelName}
                </h1>
                <p className="text-[15px] leading-relaxed text-secondary">
                  {frame.shortDescription}
                </p>

                {/* Craftsmanship Material & Fit Spec Badges */}
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <span className="rounded-md bg-slate-tint px-3 py-1 text-[11.5px] font-medium text-slate-ink">
                    {frame.material}
                  </span>
                  <span className="rounded-md bg-slate-tint px-3 py-1 text-[11.5px] font-medium text-slate-ink">
                    {frame.hingeType}
                  </span>
                  <span className="rounded-md bg-slate-tint px-3 py-1 text-[11.5px] font-medium text-slate-ink">
                    Garansi Adaptasi 14 Hari
                  </span>
                </div>

                <div className="flex flex-wrap items-baseline justify-between gap-2 pt-1">
                  <div className="flex items-baseline gap-2">
                    <span className="price-tabular text-2xl font-extrabold text-primary">
                      {formatRupiah(frame.basePrice)}
                    </span>
                    <span className="text-xs text-secondary">Harga frame saja</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => window.dispatchEvent(new CustomEvent('open-style-finder'))}
                    className="inline-flex min-h-[36px] cursor-pointer items-center text-xs font-medium text-primary underline decoration-primary/40 underline-offset-4 hover:decoration-primary"
                  >
                    Cek kecocokan bentuk wajah ›
                  </button>
                </div>
              </div>

              {/* STEP 01: Pemilih Varian Warna */}
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="bg-primary px-2 py-0.5 text-[10px] font-bold tracking-[0.1em] text-white uppercase">
                      STEP 01
                    </span>
                    <p className="text-sm font-bold text-primary">
                      Pilih Warna: <span className="font-semibold text-secondary">{activeVariant.name}</span>
                    </p>
                  </div>

                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
                      activeVariant.inStock
                        ? 'bg-emerald-50 text-emerald-800'
                        : 'bg-surface text-accent-warm'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-1.5 rounded-full ${
                        activeVariant.inStock ? 'bg-emerald-600' : 'bg-accent-warm'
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
                        className={`inline-flex min-h-[42px] cursor-pointer items-center gap-2.5 rounded-full border px-3.5 py-2 text-xs font-semibold transition-colors ${
                          isSelected
                            ? 'border-primary bg-pure text-primary ring-1 ring-primary'
                            : 'border-border-subtle bg-surface/60 text-secondary hover:border-primary hover:text-primary'
                        }`}
                      >
                        <span
                          style={{ backgroundColor: variant.hex }}
                          className="h-4 w-4 shrink-0 rounded-full border border-black/20"
                        />
                        <span>{variant.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* STEP 02: OWNDAYS Live Lens Price Estimator */}
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="bg-primary px-2 py-0.5 text-[10px] font-bold tracking-[0.1em] text-white uppercase">
                        STEP 02
                      </span>
                      <h2 className="font-sans text-sm font-bold text-primary uppercase tracking-[0.04em]">
                        Pilih Paket Lensa
                      </h2>
                    </div>
                    <p className="text-xs text-secondary">
                      Estimasi total otomatis diperbarui secara real-time sesuai lensa pilihan Anda.
                    </p>
                  </div>

                  <a
                    href="/lensa-dan-layanan"
                    className="text-xs font-bold text-primary underline decoration-primary/35 underline-offset-4 hover:decoration-primary"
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
                        className={`flex min-h-[56px] cursor-pointer items-start justify-between gap-4 border p-4 transition-colors ${
                          isSelected
                            ? 'border-[1.5px] border-primary bg-surface/80'
                            : 'border-border-subtle bg-pure hover:border-primary/50'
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
                                ? 'border-primary bg-primary text-white'
                                : 'border-border-subtle bg-pure'
                            }`}
                          >
                            {isSelected && <Check className="h-3 w-3" strokeWidth={2.6} />}
                          </span>

                          <div className="space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-bold text-primary">{pkg.name}</span>
                              <span className="bg-surface px-2 py-0.5 text-[10px] font-bold tracking-[0.06em] text-secondary uppercase">
                                {pkg.shortTag}
                              </span>
                            </div>
                            <p className="text-xs leading-relaxed text-secondary">{pkg.summary}</p>
                            {isSelected && pkg.prescriptionLimit && (
                              <p className="pt-0.5 text-[11px] font-bold text-primary">
                                Jangkauan resep standar: {pkg.prescriptionLimit}
                              </p>
                            )}
                          </div>
                        </div>

                        <span className="price-tabular shrink-0 text-sm font-extrabold text-primary">
                          {formatAddonRupiah(pkg.addonPrice)}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>

              {/* Blok Ringkasan Simple Pricing Real-Time */}
              <div className="space-y-4 border border-primary bg-surface p-5 sm:p-6">
                <dl className="space-y-2.5 text-sm">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-secondary">
                      Harga Frame ({frame.brand} {frame.modelName})
                    </dt>
                    <dd className="price-tabular font-semibold text-primary">
                      {formatRupiah(frame.basePrice)}
                    </dd>
                  </div>

                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-secondary">Paket Lensa ({activeLens.name})</dt>
                    <dd className="price-tabular font-semibold text-primary">
                      {formatAddonRupiah(activeLens.addonPrice)}
                    </dd>
                  </div>

                  <div className="flex items-baseline justify-between gap-4 border-t border-border-subtle pt-3">
                    <dt className="text-base font-extrabold text-primary uppercase tracking-[0.04em]">
                      Estimasi Total
                    </dt>
                    <dd className="price-tabular text-2xl font-extrabold text-primary">
                      {formatRupiah(estimatedTotal)}
                    </dd>
                  </div>
                </dl>

                {/* 2 Tombol Aksi Konversi WhatsApp (OWNDAYS Pill Buttons) */}
                <div className="space-y-2.5 pt-2">
                  <a
                    href={orderUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ow-btn-pill w-full !min-h-[50px]"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
                    <span>Pesan / Tanya Resep via WhatsApp</span>
                  </a>

                  <a
                    href={tryInStoreUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ow-btn-pill-outline w-full !min-h-[48px]"
                  >
                    <Store className="h-4 w-4 shrink-0" strokeWidth={1.7} aria-hidden="true" />
                    <span>Coba Langsung di Toko (Reservasi)</span>
                  </a>
                </div>

                <p className="text-center text-xs leading-relaxed text-secondary">
                  Gratis periksa mata presisi &amp; garansi adaptasi resep 14 hari di gerai{' '}
                  {storeConfig.cityArea}.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Sticky Bottom Bar (< md) */}
      <div
        role="region"
        aria-label="Ringkasan harga dan aksi cepat WhatsApp"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-border-subtle bg-pure px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-[0_-4px_16px_rgba(0,0,0,0.08)] md:hidden"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[10px] font-bold tracking-[0.1em] text-secondary uppercase">
              Estimasi Total
            </p>
            <p className="price-tabular truncate text-base font-extrabold text-primary">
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
            className="ow-btn-pill !min-h-[44px] shrink-0 whitespace-nowrap !px-4 !py-2 !text-xs"
          >
            <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
            <span>Tanya via WA</span>
          </a>
        </div>
      </div>
    </>
  );
}
