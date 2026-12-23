import { useEffect, useState } from 'react';
import { Check, Clock, Copy, MapPin, Navigation, Phone } from 'lucide-react';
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
    <div className="space-y-5">
      {/* Section Header + Compact Interactive Branch Tabs */}
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <p className="eyebrow-label">
              {storeBranches.length} CABANG {storeConfig.brandName.toUpperCase()}
            </p>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-surface px-2.5 py-0.5 text-[11px] font-medium text-primary">
              <span
                aria-hidden="true"
                className={`h-1.5 w-1.5 rounded-full ${
                  isOpenWib ? 'bg-emerald-600' : 'bg-neutral-400'
                }`}
              />
              <span>{isOpenWib ? 'Buka Sekarang (WIB)' : 'Buka 10.00 WIB'}</span>
            </span>
          </div>
          <h2 id="shops-heading" className="ow-section-title text-[22px] sm:text-[28px]">
            Kunjungi Gerai Terdekat
          </h2>
        </div>

        {/* Branch Selector Pills */}
        <div
          role="tablist"
          aria-label="Pilih cabang Optik Astra"
          className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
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
                className={`inline-flex min-h-[42px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                  isSelected
                    ? 'border-primary bg-primary text-white shadow-xs'
                    : 'border-border-subtle bg-pure text-secondary hover:border-primary hover:text-primary'
                }`}
              >
                <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>{branch.shortLabel}</span>
                <span
                  className={`text-[10.5px] ${isSelected ? 'text-white/75' : 'text-muted'}`}
                >
                  · {branch.cityArea}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Unified Location Card */}
      <div className="overflow-hidden rounded-[26px] border border-border-subtle bg-surface">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Interactive Map Column */}
          <div className="relative h-[215px] w-full bg-surface-mid sm:h-[260px] lg:col-span-6 lg:h-auto lg:min-h-[360px]">
            <iframe
              key={activeBranch.id}
              src={activeBranch.googleMapsEmbedUrl}
              title={`Peta lokasi ${activeBranch.name}`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full w-full border-0"
            />
          </div>

          {/* Active Branch Details */}
          <div className="flex flex-col justify-between p-5 sm:p-8 lg:col-span-6 lg:p-10">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="text-[18px] font-semibold text-primary sm:text-[22px]">
                  {activeBranch.name}
                </h3>
                {activeBranch.isPrimary && (
                  <span className="rounded-full bg-pure px-3 py-1 text-[10.5px] font-semibold text-primary">
                    Cabang Utama
                  </span>
                )}
              </div>

              <div className="space-y-3 rounded-2xl bg-pure p-4 sm:p-5">
                <div className="flex items-start justify-between gap-3">
                  <address className="not-italic text-[13px] leading-relaxed font-medium text-primary sm:text-[13.5px]">
                    {activeBranch.address}
                  </address>
                  <button
                    type="button"
                    onClick={() => handleCopyAddress(activeBranch)}
                    aria-label={`Salin alamat ${activeBranch.name}`}
                    className="inline-flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1 rounded-full bg-surface px-3 py-1 text-[11px] font-semibold text-primary transition-colors hover:bg-surface-mid"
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
                  <p className="text-[11.5px] text-secondary">{activeBranch.landmarkNote}</p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border-subtle pt-3 text-xs">
                  <div className="flex items-center gap-2 text-primary">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
                    <span className="price-tabular font-medium">{activeBranch.hoursLabel}</span>
                  </div>

                  {activeBranch.displayPhone && (
                    <a
                      href={`tel:${activeBranch.displayPhone.replace(/[^0-9+]/g, '')}`}
                      className="price-tabular inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
                    >
                      <Phone className="h-3.5 w-3.5 shrink-0 text-muted" aria-hidden="true" />
                      <span>{activeBranch.displayPhone}</span>
                    </a>
                  )}
                </div>
              </div>
            </div>

            {/* Clean Action Row */}
            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-booking-modal'))}
                className="ow-btn-pill flex-1 cursor-pointer"
              >
                <span>Booking Cek Mata Gratis ›</span>
              </button>

              <div className="grid grid-cols-2 gap-2.5 sm:flex">
                <a
                  href={activeBranch.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="ow-btn-pill-outline w-full !px-4 !text-xs sm:w-auto sm:!px-5 sm:!text-[13px]"
                >
                  <Navigation className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>Maps</span>
                </a>

                {activeBranch.displayPhone ? (
                  <a
                    href={`tel:${activeBranch.displayPhone.replace(/[^0-9+]/g, '')}`}
                    className="ow-btn-pill-outline w-full !px-4 !text-xs sm:hidden"
                  >
                    <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Telepon</span>
                  </a>
                ) : (
                  <a
                    href="/lokasi"
                    className="ow-btn-pill-outline w-full !px-4 !text-xs sm:hidden"
                  >
                    <span>Detail</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Optional Full Directory Cards on /lokasi Page */}
      {showDirectoryGrid && (
        <div className="grid grid-cols-1 gap-3.5 pt-2 sm:grid-cols-3">
          {storeBranches.map((branch) => {
            const isSelected = branch.id === activeBranch.id;
            return (
              <button
                key={branch.id}
                type="button"
                onClick={() => setSelectedId(branch.id)}
                className={`cursor-pointer rounded-2xl border p-4 text-left transition-all ${
                  isSelected
                    ? 'border-primary bg-pure ring-1 ring-primary'
                    : 'border-border-subtle bg-pure hover:border-primary/50'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10.5px] font-semibold tracking-[0.08em] text-muted uppercase">
                    {branch.cityArea}
                  </span>
                  {branch.isPrimary && (
                    <span className="rounded-full bg-surface px-2 py-0.5 text-[10px] font-semibold text-primary">
                      Utama
                    </span>
                  )}
                </div>
                <p className="mt-1 text-sm font-semibold text-primary">{branch.name}</p>
                <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-secondary">
                  {branch.address}
                </p>
                <p className="price-tabular mt-2.5 text-[11.5px] font-medium text-primary">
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
