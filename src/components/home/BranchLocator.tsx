import { useEffect, useState } from 'react';
import { Check, Clock, Copy, Navigation, Phone } from 'lucide-react';
import { storeBranches, storeConfig } from '../../data/store';
import type { StoreBranch } from '../../types/optical';

interface BranchLocatorProps {
  showDirectoryGrid?: boolean;
}

function getIsStoreOpenWib(): boolean {
  const nowUtc = new Date();
  const wib = new Date(nowUtc.getTime() + 7 * 60 * 60 * 1000);
  const mins = wib.getUTCHours() * 60 + wib.getUTCMinutes();
  return mins >= 10 * 60 && mins < 21 * 60;
}

export default function BranchLocator({ showDirectoryGrid = false }: BranchLocatorProps) {
  const [selectedId, setSelectedId] = useState<string>(storeBranches[0]?.id ?? 'poris-indah');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isOpenWib, setIsOpenWib] = useState<boolean>(true);

  useEffect(() => {
    setIsOpenWib(getIsStoreOpenWib());
    const params = new URLSearchParams(window.location.search);
    const cabangParam = params.get('cabang');
    if (cabangParam && storeBranches.some((b) => b.id === cabangParam)) {
      setSelectedId(cabangParam);
    }
  }, []);

  const activeBranch: StoreBranch =
    storeBranches.find((b) => b.id === selectedId) ?? storeBranches[0];

  if (!activeBranch) return null;

  const handleCopyAddress = async (branch: StoreBranch) => {
    try {
      await navigator.clipboard.writeText(branch.address);
      setCopiedId(branch.id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Row */}
      <div className="flex flex-col justify-between gap-2 md:flex-row md:items-end">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center gap-2.5">
            <p className="eyebrow-label">
              {storeBranches.length} CABANG {storeConfig.brandName.toUpperCase()}
            </p>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-primary">
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  isOpenWib ? 'bg-emerald-600' : 'bg-neutral-400'
                }`}
              />
              <span>{isOpenWib ? 'Buka Sekarang (WIB)' : 'Buka 10.00 WIB'}</span>
            </span>
          </div>
          <h2 id="shops-heading" className="editorial-serif text-[28px] text-primary sm:text-[36px]">
            Kunjungi Gerai Terdekat.
          </h2>
        </div>

        <p className="text-xs text-secondary">
          Cek mata presisi gratis &amp; servis kacamata di seluruh cabang kami.
        </p>
      </div>

      {/* Equal-Width 3-Column Branch Tabs (ALL 3 Branches 100% Visible on 360px Mobile — Zero Clipping!) */}
      <div
        role="tablist"
        aria-label="Pilih cabang Optik Astra"
        className="grid grid-cols-3 border-b border-border-mid"
      >
        {storeBranches.map((branch) => {
          const isSelected = branch.id === activeBranch.id;
          return (
            <button
              key={branch.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelectedId(branch.id)}
              className={`flex min-h-[52px] cursor-pointer flex-col items-center justify-center border-b-2 px-2 py-2.5 text-center transition-colors sm:flex-row sm:gap-1.5 ${
                isSelected
                  ? 'border-primary font-semibold text-primary'
                  : 'border-transparent font-normal text-secondary hover:text-primary'
              }`}
            >
              <span className="text-[12px] leading-tight sm:text-[13px]">{branch.shortLabel}</span>
              <span className="text-[10px] text-muted sm:text-[11.5px]">{branch.cityArea}</span>
            </button>
          );
        })}
      </div>

      {/* Clean Architectural 2-Column Split (Sharp 1px Hairline Border, Zero Bubbly Boxes) */}
      <div className="grid grid-cols-1 border border-border-subtle bg-pure lg:grid-cols-12">
        {/* Map Column */}
        <div className="relative h-[220px] w-full bg-surface-mid sm:h-[270px] lg:col-span-6 lg:h-auto lg:min-h-[360px]">
          <iframe
            key={activeBranch.id}
            src={activeBranch.googleMapsEmbedUrl}
            title={`Peta lokasi ${activeBranch.name}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            className="h-full w-full border-0"
          />
        </div>

        {/* Details Column */}
        <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-6 lg:p-10">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border-subtle pb-3.5">
              <h3 className="text-[18px] font-medium text-primary sm:text-[21px]">
                {activeBranch.name}
              </h3>
              {activeBranch.isPrimary && (
                <span className="eyebrow-label text-primary">Cabang Utama</span>
              )}
            </div>

            <div className="flex items-start justify-between gap-3">
              <address className="not-italic text-[13.5px] leading-relaxed text-primary">
                {activeBranch.address}
              </address>
              <button
                type="button"
                onClick={() => handleCopyAddress(activeBranch)}
                aria-label={`Salin alamat ${activeBranch.name}`}
                className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1 border border-border-subtle px-3 text-[11px] font-medium text-primary transition-colors hover:border-primary"
              >
                {copiedId === activeBranch.id ? (
                  <>
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3 w-3" aria-hidden="true" />
                    <span>Salin</span>
                  </>
                )}
              </button>
            </div>

            {activeBranch.landmarkNote && (
              <p className="text-xs text-secondary">{activeBranch.landmarkNote}</p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-4 text-xs">
              <div className="flex items-center gap-2 text-primary">
                <Clock className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
                <span className="price-tabular">{activeBranch.hoursLabel}</span>
              </div>

              {activeBranch.displayPhone && (
                <a
                  href={`tel:${activeBranch.displayPhone.replace(/[^0-9+]/g, '')}`}
                  className="price-tabular inline-flex min-h-[40px] items-center gap-1.5 font-semibold text-primary hover:underline"
                >
                  <Phone className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
                  <span>{activeBranch.displayPhone}</span>
                </a>
              )}
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
            <button
              type="button"
              onClick={() =>
                window.dispatchEvent(
                  new CustomEvent('open-booking-modal', {
                    detail: { branchId: activeBranch.id },
                  })
                )
              }
              className="ow-btn-pill flex-1 cursor-pointer"
            >
              <span>Booking di {activeBranch.shortLabel}</span>
            </button>

            <a
              href={activeBranch.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ow-btn-pill-outline w-full sm:w-auto"
            >
              <Navigation className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Buka Maps</span>
            </a>
          </div>
        </div>
      </div>

      {/* Optional Full Directory Grid on /lokasi */}
      {showDirectoryGrid && (
        <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-3">
          {storeBranches.map((branch) => {
            const isSelected = branch.id === activeBranch.id;
            return (
              <button
                key={branch.id}
                type="button"
                onClick={() => setSelectedId(branch.id)}
                className={`cursor-pointer border p-5 text-left transition-colors ${
                  isSelected
                    ? 'border-primary bg-pure'
                    : 'border-border-subtle bg-pure hover:border-primary/60'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="eyebrow-label">{branch.cityArea}</span>
                  {branch.isPrimary && (
                    <span className="text-[10px] font-semibold text-primary uppercase">Utama</span>
                  )}
                </div>
                <p className="mt-1.5 text-sm font-medium text-primary">{branch.name}</p>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-secondary">
                  {branch.address}
                </p>
                <p className="price-tabular mt-3 text-xs font-medium text-primary">
                  {branch.displayPhone ?? branch.hoursLabel}
                </p>
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
