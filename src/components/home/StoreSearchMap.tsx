import { useState } from 'react';
import { storeBranches, storeConfig } from '../../data/store';

interface MapPinCoord {
  id: string;
  x: number;
  y: number;
  labelX: number;
  labelY: number;
  anchor: 'start' | 'middle' | 'end';
  zone: string;
}

const BRANCH_COORDS: readonly MapPinCoord[] = [
  {
    id: 'poris-indah',
    x: 140,
    y: 138,
    labelX: 140,
    labelY: 112,
    anchor: 'middle',
    zone: 'Tangerang Barat',
  },
  {
    id: 'pondok-petir',
    x: 245,
    y: 256,
    labelX: 245,
    labelY: 294,
    anchor: 'middle',
    zone: 'Depok Selatan',
  },
  {
    id: 'pgc-cililitan',
    x: 378,
    y: 162,
    labelX: 378,
    labelY: 136,
    anchor: 'middle',
    zone: 'Jakarta Timur',
  },
];

export default function StoreSearchMap() {
  const [selectedId, setSelectedId] = useState<string>(storeBranches[0]?.id ?? 'poris-indah');
  const activeBranch = storeBranches.find((b) => b.id === selectedId) ?? storeBranches[0];

  return (
    <section
      id="shops"
      aria-labelledby="store-search-heading"
      className="w-full border-y border-border-subtle bg-surface py-14 md:py-20"
    >
      <div className="mx-auto grid max-w-[1080px] grid-cols-1 items-center gap-8 px-4 md:grid-cols-12 md:px-6">
        {/* Left: Bespoke Interactive Jabodetabek 3-Branch Architectural Corridor Diagram */}
        <div className="md:col-span-6">
          <div className="border border-border-subtle bg-pure p-5 sm:p-6">
            <div className="flex items-center justify-between border-b border-border-subtle pb-3">
              <div>
                <p className="spec-index">PETA JARINGAN GERAI</p>
                <p className="mt-0.5 text-[13px] font-semibold text-primary">
                  Jabodetabek · {storeBranches.length} Cabang Aktif
                </p>
              </div>
              <span className="price-tabular bg-slate-tint px-2.5 py-1 text-[11px] font-bold text-accent-primary">
                10.00 – 21.00
              </span>
            </div>

            <div className="mt-4 overflow-hidden bg-surface">
              <svg
                viewBox="0 0 500 330"
                role="img"
                aria-label="Peta interaktif 3 cabang Optik Astra di Poris Indah Tangerang, Pondok Petir Depok, dan PGC Cililitan Jakarta Timur"
                className="h-auto w-full"
              >
                {/* Clean Architectural Coordinate Grid */}
                <g stroke="#E4E2DC" strokeWidth="1">
                  <line x1="0" y1="80" x2="500" y2="80" />
                  <line x1="0" y1="165" x2="500" y2="165" />
                  <line x1="0" y1="250" x2="500" y2="250" />
                  <line x1="125" y1="0" x2="125" y2="330" />
                  <line x1="250" y1="0" x2="250" y2="330" />
                  <line x1="375" y1="0" x2="375" y2="330" />
                </g>

                {/* Subtle Jabodetabek Ring & Transit Corridors */}
                <path
                  d="M40 120 Q160 95 270 122 T465 148"
                  fill="none"
                  stroke="#D3D0C8"
                  strokeWidth="2"
                  strokeDasharray="4 4"
                />
                <path
                  d="M140 138 L245 256 L378 162 Z"
                  fill="#1B3B33"
                  fillOpacity="0.06"
                  stroke="#1B3B33"
                  strokeOpacity="0.35"
                  strokeWidth="1.5"
                />

                {/* Compass / Region Micro-Labels */}
                <text x="18" y="28" fill="#87857E" fontSize="10" fontWeight="600" letterSpacing="1.4">
                  TANGERANG — JAKARTA — DEPOK
                </text>

                {/* Interactive Branch Pins */}
                {BRANCH_COORDS.map((pin) => {
                  const branch = storeBranches.find((b) => b.id === pin.id);
                  if (!branch) return null;
                  const isSelected = branch.id === activeBranch?.id;
                  return (
                    <g
                      key={pin.id}
                      onClick={() => setSelectedId(branch.id)}
                      className="cursor-pointer"
                    >
                      {isSelected && (
                        <circle
                          cx={pin.x}
                          cy={pin.y}
                          r="20"
                          fill="#1B3B33"
                          fillOpacity="0.14"
                        />
                      )}
                      <circle
                        cx={pin.x}
                        cy={pin.y}
                        r={isSelected ? '9' : '6.5'}
                        fill={isSelected ? '#1B3B33' : '#FFFFFF'}
                        stroke="#1B3B33"
                        strokeWidth="2.5"
                      />
                      <text
                        x={pin.labelX}
                        y={pin.labelY}
                        textAnchor={pin.anchor}
                        fill={isSelected ? '#1B3B33' : '#5A5955'}
                        fontSize={isSelected ? '13' : '11.5'}
                        fontWeight={isSelected ? '700' : '600'}
                      >
                        {branch.shortLabel}
                      </text>
                      <text
                        x={pin.labelX}
                        y={pin.labelY + 14}
                        textAnchor={pin.anchor}
                        fill="#87857E"
                        fontSize="10"
                      >
                        {branch.cityArea}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            <p className="mt-3 text-[11.5px] text-muted">
              Ketuk salah satu titik cabang di peta untuk melihat alamat dan rute langsung.
            </p>
          </div>
        </div>

        {/* Right: Elevated White Branch Finder Card */}
        <div className="border border-border-subtle bg-pure p-6 shadow-[0_10px_32px_rgba(20,20,19,0.05)] md:col-span-6 md:p-9">
          <p className="spec-index">06 / LOKASI GERAI</p>
          <h2 id="store-search-heading" className="ow-section-title mt-2 text-[24px] md:text-[30px]">
            Kunjungi Gerai Terdekat
          </h2>
          <p className="mt-2.5 text-[13px] leading-relaxed text-secondary">
            Periksa mata gratis, coba frame langsung, dan nikmati servis cuci ultrasonik seumur
            hidup di {storeBranches.length} cabang {storeConfig.brandName}.
          </p>

          {/* Branch Switcher */}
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
                    className={`min-h-[38px] cursor-pointer rounded-[2px] border px-3.5 text-[12px] font-semibold transition-colors ${
                      active
                        ? 'border-accent-primary bg-accent-primary text-white'
                        : 'border-border-subtle bg-pure text-secondary hover:border-accent-primary hover:text-primary'
                    }`}
                  >
                    {branch.shortLabel}
                  </button>
                );
              })}
            </div>

            {activeBranch && (
              <div className="mt-3.5 flex flex-col gap-3 border border-border-subtle bg-surface p-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="text-[13.5px] font-bold text-primary">
                    {activeBranch.shortLabel} · {activeBranch.cityArea}
                  </p>
                  <p className="mt-1 line-clamp-2 text-[12px] leading-relaxed text-secondary">
                    {activeBranch.address}
                  </p>
                  <p className="price-tabular mt-1.5 text-[11.5px] font-semibold text-accent-primary">
                    {activeBranch.hoursLabel}
                    {activeBranch.displayPhone ? ` · ${activeBranch.displayPhone}` : ''}
                  </p>
                </div>

                <a
                  href={`/lokasi?cabang=${activeBranch.id}`}
                  className="inline-flex h-[42px] shrink-0 items-center justify-center rounded-[2px] bg-accent-primary px-5 text-[12px] font-semibold text-white transition-colors hover:bg-accent-hover"
                >
                  Lihat Rute
                </a>
              </div>
            )}
          </div>

          <div className="mt-5">
            <a href="/lokasi" className="ow-btn-rect !max-w-none">
              Lihat Semua {storeBranches.length} Lokasi Cabang →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
