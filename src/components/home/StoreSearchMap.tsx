import { useState } from 'react';
import { storeBranches, storeConfig } from '../../data/store';
import { buildGeneralConsultUrl } from '../../lib/whatsapp';

export default function StoreSearchMap() {
  const [selectedId, setSelectedId] = useState<string>(storeBranches[0]?.id ?? 'poris-indah');
  const activeBranch = storeBranches.find((b) => b.id === selectedId) ?? storeBranches[0];

  return (
    <section
      id="shops"
      aria-labelledby="store-search-heading"
      className="relative w-full overflow-hidden border-y border-border-subtle bg-surface py-12 md:py-20"
    >
      {/* Background Minimalist Vector Map Canvas (Indonesia Highlighted in #BF0000) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden items-center justify-start opacity-90 md:flex"
      >
        <svg
          viewBox="0 0 960 520"
          fill="none"
          className="h-full w-[72%] max-w-[920px] object-contain"
        >
          {/* Subtle Archipelago / Regional Silhouette Backdrop */}
          <path
            d="M70 110 L170 80 L250 100 L310 155 L290 230 L210 245 L120 215 L60 170 Z"
            fill="#E5E5E5"
          />
          <path
            d="M320 95 L480 75 L590 120 L570 215 L455 240 L340 210 Z"
            fill="#E5E5E5"
          />
          <path
            d="M540 330 L670 325 L715 385 L680 450 L565 440 L520 390 Z"
            fill="#E5E5E5"
          />
          {/* Indonesia Highlighted Islands (#BF0000 Reference Accent) */}
          <path
            d="M272 252 L320 296 L334 316 L316 320 L262 270 Z"
            fill="#BF0000"
          />
          <path
            d="M342 325 L432 336 L445 347 L356 341 Z"
            fill="#BF0000"
          />
          <path
            d="M412 276 L466 266 L488 294 L468 320 L418 314 Z"
            fill="#BF0000"
          />
          <path
            d="M500 282 L528 286 L532 318 L508 322 L512 300 Z"
            fill="#BF0000"
          />
          <path
            d="M565 304 L650 318 L665 344 L592 336 Z"
            fill="#BF0000"
          />
          <circle cx="366" cy="332" r="5" fill="#000000" stroke="#FFFFFF" strokeWidth="2" />
        </svg>
      </div>

      <div className="relative z-10 mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-6 px-4 md:grid-cols-12 md:px-6">
        {/* Left Floating Dark #333333 Country & Store Count Badge */}
        <div className="md:col-span-6">
          <div className="inline-flex items-center gap-3.5 bg-ink-dark px-5 py-4 text-white shadow-md">
            <span
              aria-hidden="true"
              className="inline-flex h-7 w-10 shrink-0 flex-col overflow-hidden border border-white/25"
            >
              <span className="h-1/2 w-full bg-[#CE1126]" />
              <span className="h-1/2 w-full bg-pure" />
            </span>
            <div>
              <p className="text-[12px] font-medium text-white/90">Indonesia</p>
              <p className="price-tabular text-[15px] font-bold text-white">
                {storeBranches.length} Toko Jabodetabek
              </p>
            </div>
          </div>
        </div>

        {/* Right Elevated White Floating Store Finder Card */}
        <div className="bg-pure p-6 shadow-[0_10px_36px_rgba(0,0,0,0.08)] md:col-span-6 md:p-10">
          <h2 id="store-search-heading" className="ow-section-title text-[24px] md:text-[30px]">
            Pencarian toko
          </h2>
          <p className="mt-3 text-[13px] leading-relaxed text-secondary">
            {storeConfig.brandName} melayani pemeriksaan mata gratis, pembuatan kacamata, dan servis
            seumur hidup di {storeBranches.length} gerai strategis area Tangerang, Depok, dan Jakarta Timur.
          </p>

          {/* Interactive Branch Selector + Dark #333333 Action Row */}
          <div className="mt-5">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Pilih cabang gerai">
              {storeBranches.map((branch) => {
                const active = branch.id === activeBranch?.id;
                return (
                  <button
                    key={branch.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setSelectedId(branch.id)}
                    className={`min-h-[38px] cursor-pointer border px-3 text-[12px] font-semibold transition-colors ${
                      active
                        ? 'border-ink-dark bg-ink-dark text-white'
                        : 'border-border-subtle bg-pure text-secondary hover:border-primary hover:text-primary'
                    }`}
                  >
                    {branch.shortLabel}
                  </button>
                );
              })}
            </div>

            {activeBranch && (
              <div className="mt-3 flex flex-col gap-3 border border-border-subtle bg-surface p-3.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="text-[13px] font-bold text-primary">
                    {activeBranch.shortLabel} ({activeBranch.cityArea})
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-[11.5px] leading-relaxed text-secondary">
                    {activeBranch.address}
                  </p>
                  <p className="price-tabular mt-1 text-[11px] font-semibold text-primary">
                    {activeBranch.hoursLabel}
                    {activeBranch.displayPhone ? ` · ${activeBranch.displayPhone}` : ''}
                  </p>
                </div>

                <div className="flex shrink-0 flex-col gap-2 sm:items-end">
                  <a
                    href={`/lokasi?cabang=${activeBranch.id}`}
                    className="inline-flex h-[40px] w-full items-center justify-center bg-ink-dark px-5 text-[12px] font-bold text-white transition-colors hover:bg-primary sm:w-auto"
                  >
                    Lihat Detail
                  </a>
                  <div className="flex items-center gap-3 text-[11.5px] font-semibold">
                    <a
                      href={activeBranch.googleMapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-ow-blue hover:underline"
                    >
                      Google Maps ↗
                    </a>
                    <span aria-hidden="true" className="text-border-mid">|</span>
                    <a
                      href={buildGeneralConsultUrl(`kunjungan ke cabang ${activeBranch.shortLabel} (${activeBranch.cityArea})`)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary hover:underline"
                    >
                      Chat WA
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-5">
            <a
              href="/lokasi"
              className="ow-btn-rect !max-w-none"
            >
              Lihat Semua Cabang
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
