import { useEffect, useId, useMemo, useState, type MouseEvent } from 'react';
import { Bookmark, Columns2, MessageCircle, Trash2, X } from 'lucide-react';
import { curatedFrames } from '../../data/frames';
import { storeConfig } from '../../data/store';
import { formatDimensions, formatRupiah } from '../../lib/format';
import {
  clearTryOnSlugs,
  getTryOnSlugs,
  MAX_TRY_ON_ITEMS,
  removeTryOnSlug,
} from '../../lib/tryOnStore';
import { buildTryOnListUrl } from '../../lib/whatsapp';
import { trackEvent } from '../../lib/analytics';
import type { FaceShape, FrameFit } from '../../types/optical';

interface TryOnCompareDrawerProps {
  hasMobileStickyBar?: boolean;
}

type DrawerTab = 'list' | 'compare';

const FIT_LABEL: Record<FrameFit, string> = {
  narrow: 'Sempit (Narrow)',
  medium: 'Sedang (Medium)',
  wide: 'Lebar (Wide)',
};

const FACE_LABEL: Record<FaceShape, string> = {
  bulat: 'Bulat',
  oval: 'Oval',
  kotak: 'Kotak',
  hati: 'Hati',
};

export default function TryOnCompareDrawer({
  hasMobileStickyBar = false,
}: TryOnCompareDrawerProps) {
  const [slugs, setSlugs] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<DrawerTab>('list');
  const titleId = useId();

  useEffect(() => {
    setSlugs(getTryOnSlugs());

    const onChanged = (e: Event) => {
      const detail = (e as CustomEvent<{ slugs?: string[] }>).detail;
      setSlugs(Array.isArray(detail?.slugs) ? detail.slugs : getTryOnSlugs());
    };
    const onOpenDrawer = (e: Event) => {
      const tab = (e as CustomEvent<{ tab?: DrawerTab }>).detail?.tab;
      if (tab === 'compare' || tab === 'list') setActiveTab(tab);
      setIsOpen(true);
    };

    window.addEventListener('try-on-list-changed', onChanged);
    window.addEventListener('open-try-on-drawer', onOpenDrawer);
    return () => {
      window.removeEventListener('try-on-list-changed', onChanged);
      window.removeEventListener('open-try-on-drawer', onOpenDrawer);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen]);

  const savedFrames = useMemo(() => {
    return slugs
      .map((s) => curatedFrames.find((f) => f.slug === s))
      .filter((f): f is NonNullable<typeof f> => Boolean(f));
  }, [slugs]);

  if (savedFrames.length === 0 && !isOpen) {
    return null;
  }

  const tryOnWaUrl = buildTryOnListUrl(savedFrames);

  const handleBackdrop = (e: MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) setIsOpen(false);
  };

  return (
    <>
      {/* Subtle Floating Try-On & Compare Pill (Bottom-Left — Only Visible When >= 1 Frame Saved) */}
      {savedFrames.length > 0 && !isOpen && (
        <div
          className={`fixed left-4 z-30 md:left-6 ${
            hasMobileStickyBar
              ? 'bottom-[calc(5.65rem+env(safe-area-inset-bottom))] md:bottom-6'
              : 'bottom-[calc(4.75rem+env(safe-area-inset-bottom))] md:bottom-6'
          }`}
        >
          <button
            type="button"
            onClick={() => {
              setActiveTab(savedFrames.length >= 2 ? 'compare' : 'list');
              setIsOpen(true);
            }}
            aria-label={`Buka daftar coba di gerai (${savedFrames.length} frame tersimpan)`}
            className="inline-flex min-h-[48px] cursor-pointer items-center gap-2 rounded-full border border-primary bg-primary px-4 py-2 text-xs font-medium text-white shadow-[0_8px_22px_rgba(0,0,0,0.22)] transition-transform hover:-translate-y-0.5 sm:px-5"
          >
            <Bookmark className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              Daftar Coba <strong className="price-tabular">({savedFrames.length})</strong>
            </span>
          </button>
        </div>
      )}

      {/* Drawer / Modal */}
      {isOpen && (
        <div
          role="presentation"
          onClick={handleBackdrop}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 sm:items-center sm:p-5"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative max-h-[90dvh] w-full max-w-4xl overflow-y-auto rounded-t-3xl border border-border-subtle bg-pure p-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-primary shadow-2xl sm:rounded-3xl sm:p-8"
          >
            {/* Mobile Bottom-Sheet Drag Pill */}
            <div aria-hidden="true" className="mx-auto mb-3 h-1 w-10 rounded-full bg-border-mid sm:hidden" />
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-border-subtle pb-4">
              <div className="space-y-1">
                <p className="text-[10.5px] font-semibold tracking-[0.16em] text-muted uppercase">
                  RESERVASI COBA DI GERAI · MAKS. {MAX_TRY_ON_ITEMS} FRAME
                </p>
                <h2 id={titleId} className="ow-section-title text-xl sm:text-2xl">
                  Daftar Coba &amp; Bandingkan Frame
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Tutup daftar coba dan bandingkan frame"
                className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border-subtle text-secondary hover:bg-surface hover:text-primary"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Tab Switcher */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
              <div role="tablist" aria-label="Mode tampilan daftar coba" className="flex gap-2">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'list'}
                  onClick={() => setActiveTab('list')}
                  className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                    activeTab === 'list'
                      ? 'border-primary bg-primary text-white'
                      : 'border-border-subtle bg-pure text-secondary hover:border-primary hover:text-primary'
                  }`}
                >
                  <Bookmark className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Daftar Coba ({savedFrames.length})</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'compare'}
                  onClick={() => setActiveTab('compare')}
                  className={`inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                    activeTab === 'compare'
                      ? 'border-primary bg-primary text-white'
                      : 'border-border-subtle bg-pure text-secondary hover:border-primary hover:text-primary'
                  }`}
                >
                  <Columns2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Bandingkan Side-by-Side</span>
                </button>
              </div>

              {savedFrames.length > 0 && (
                <button
                  type="button"
                  onClick={() => {
                    clearTryOnSlugs();
                    setIsOpen(false);
                  }}
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 text-xs text-secondary underline underline-offset-4 hover:text-primary"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Hapus Semua</span>
                </button>
              )}
            </div>

            {savedFrames.length === 0 ? (
              <div className="mt-6 border border-border-subtle bg-surface-alt p-8 text-center">
                <p className="text-sm font-medium text-primary">
                  Belum ada frame yang disimpan ke daftar coba.
                </p>
                <p className="mt-1 text-xs text-secondary">
                  Klik tombol <strong>Simpan Coba</strong> pada katalog atau halaman produk untuk
                  membandingkan ukuran dan mengirim daftarnya ke gerai.
                </p>
              </div>
            ) : activeTab === 'list' ? (
              <div className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {savedFrames.map((frame) => {
                    const preview = frame.variants[0];
                    return (
                      <div
                        key={frame.id}
                        className="flex items-center gap-3.5 rounded-2xl border border-border-subtle bg-pure p-3"
                      >
                        <a
                          href={`/koleksi/${frame.slug}`}
                          className="h-20 w-24 shrink-0 overflow-hidden rounded-xl bg-surface-alt"
                        >
                          <img
                            src={preview?.frontImage ?? ''}
                            alt={`${frame.brand} ${frame.modelName}`}
                            width="240"
                            height="180"
                            loading="lazy"
                            decoding="async"
                            className="h-full w-full object-cover"
                          />
                        </a>

                        <div className="min-w-0 flex-1 space-y-0.5">
                          <p className="text-[10.5px] font-medium tracking-[0.1em] text-muted uppercase">
                            {frame.brand}
                          </p>
                          <a
                            href={`/koleksi/${frame.slug}`}
                            className="block truncate text-sm font-semibold text-primary hover:underline"
                          >
                            {frame.modelName}
                          </a>
                          <p className="price-tabular text-xs font-semibold text-primary">
                            {formatRupiah(frame.basePrice)}
                          </p>
                          <p className="price-tabular text-[11px] text-secondary">
                            {formatDimensions(frame.dimensions)} · {frame.dimensions.weightGrams}g
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeTryOnSlug(frame.slug)}
                          aria-label={`Hapus ${frame.brand} ${frame.modelName} dari daftar coba`}
                          className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-secondary hover:bg-surface hover:text-primary"
                        >
                          <X className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : (
              /* Side-by-Side Technical Comparison Table */
              <div className="mt-6 overflow-x-auto rounded-2xl border border-border-subtle">
                <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-border-subtle bg-surface-alt">
                      <th scope="col" className="w-32 px-4 py-3 font-semibold text-secondary">
                        Spesifikasi
                      </th>
                      {savedFrames.map((frame) => (
                        <th key={frame.id} scope="col" className="px-4 py-3 align-top">
                          <div className="space-y-2">
                            <div className="aspect-[4/3] w-32 overflow-hidden bg-pure">
                              <img
                                src={frame.variants[0]?.frontImage ?? ''}
                                alt={`${frame.brand} ${frame.modelName}`}
                                width="240"
                                height="180"
                                loading="lazy"
                                decoding="async"
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <p className="text-[10px] font-medium tracking-[0.1em] text-muted uppercase">
                              {frame.brand}
                            </p>
                            <a
                              href={`/koleksi/${frame.slug}`}
                              className="block text-sm font-semibold text-primary hover:underline"
                            >
                              {frame.modelName}
                            </a>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-subtle">
                    <tr>
                      <th scope="row" className="bg-surface-alt/50 px-4 py-2.5 font-medium text-secondary">
                        Harga Frame
                      </th>
                      {savedFrames.map((f) => (
                        <td key={f.id} className="price-tabular px-4 py-2.5 font-bold text-primary">
                          {formatRupiah(f.basePrice)}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row" className="bg-surface-alt/50 px-4 py-2.5 font-medium text-secondary">
                        Dimensi (mm)
                      </th>
                      {savedFrames.map((f) => (
                        <td key={f.id} className="price-tabular px-4 py-2.5 text-primary">
                          {formatDimensions(f.dimensions)}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row" className="bg-surface-alt/50 px-4 py-2.5 font-medium text-secondary">
                        Bobot Rangka
                      </th>
                      {savedFrames.map((f) => (
                        <td key={f.id} className="price-tabular px-4 py-2.5 font-semibold text-primary">
                          {f.dimensions.weightGrams} gram
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row" className="bg-surface-alt/50 px-4 py-2.5 font-medium text-secondary">
                        Material
                      </th>
                      {savedFrames.map((f) => (
                        <td key={f.id} className="px-4 py-2.5 text-primary">
                          {f.material}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row" className="bg-surface-alt/50 px-4 py-2.5 font-medium text-secondary">
                        Kategori Fit
                      </th>
                      {savedFrames.map((f) => (
                        <td key={f.id} className="px-4 py-2.5 text-primary">
                          {FIT_LABEL[f.fit]}
                        </td>
                      ))}
                    </tr>
                    <tr>
                      <th scope="row" className="bg-surface-alt/50 px-4 py-2.5 font-medium text-secondary">
                        Wajah Cocok
                      </th>
                      {savedFrames.map((f) => (
                        <td key={f.id} className="px-4 py-2.5 text-primary">
                          {f.recommendedFaces.map((fc) => FACE_LABEL[fc]).join(', ')}
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}

            {/* Footer Action Bar */}
            {savedFrames.length > 0 && (
              <div className="mt-6 flex flex-col items-center justify-between gap-3 border-t border-border-subtle pt-5 sm:flex-row">
                <p className="text-xs text-secondary">
                  Siapkan seluruh frame ini di etalase gerai {storeConfig.brandName} (
                  {storeConfig.cityArea}) sebelum Anda datang.
                </p>

                <a
                  href={tryOnWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    trackEvent('try_on_list_wa_send', { count: savedFrames.length })
                  }
                  className="ow-btn-pill w-full shrink-0 !min-h-[46px] !px-6 !text-xs sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Kirim {savedFrames.length} Frame ke WA untuk Dicoba</span>
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
