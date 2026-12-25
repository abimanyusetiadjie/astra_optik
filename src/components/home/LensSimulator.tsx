import { useState } from 'react';
import { LampDesk, Layers, Monitor, SlidersHorizontal, Sun } from 'lucide-react';
import { lensPackages } from '../../data/lenses';
import { formatAddonRupiah } from '../../lib/format';

type SimulatorTab = 'thickness' | 'coating';
type LightingEnvironment = 'indoor' | 'screen' | 'sunlight';

interface EnvironmentOption {
  id: LightingEnvironment;
  label: string;
  description: string;
}

const ENVIRONMENTS: readonly EnvironmentOption[] = [
  {
    id: 'indoor',
    label: 'Dalam Ruangan',
    description:
      'Cahaya lampu kantor atau ruang baca normal — ketiga lensa tetap bening natural tanpa mengganggu tampilan wajah.',
  },
  {
    id: 'screen',
    label: 'Depan Layar Laptop',
    description:
      'Paparan sinar biru berenergi tinggi (400–420 nm) — Blueray & Bluechromic meredam ketegangan mata saat bekerja lama.',
  },
  {
    id: 'sunlight',
    label: 'Bawah Sinar Matahari',
    description:
      'Paparan UV terik di luar ruangan — hanya Bluechromic yang otomatis menggelap meredam silau sekaligus memblokir 100% UV.',
  },
];

interface SimulatedLensCard {
  packageId: string;
  shortTitle: string;
  subtitle: string;
  tintClassByEnv: Record<LightingEnvironment, string>;
  sheenClassByEnv: Record<LightingEnvironment, string>;
  statusByEnv: Record<
    LightingEnvironment,
    {
      badge: string;
      note: string;
      blueFilterLevel: number;
      sunGlareLevel: number;
    }
  >;
}

const SIMULATED_LENSES: readonly SimulatedLensCard[] = [
  {
    packageId: 'crmc-standard',
    shortTitle: 'CRMC Standar',
    subtitle: 'Anti-refleksi dasar + UV 400',
    tintClassByEnv: {
      indoor: 'bg-white/15',
      screen: 'bg-[#9DC3F2]/26',
      sunlight: 'bg-[#FFF5D6]/28',
    },
    sheenClassByEnv: {
      indoor: 'from-white/45 via-transparent to-emerald-100/20',
      screen: 'from-sky-300/45 via-sky-200/15 to-transparent',
      sunlight: 'from-amber-100/60 via-white/30 to-transparent',
    },
    statusByEnv: {
      indoor: {
        badge: 'Bening Jernih',
        note: 'Transmisi cahaya tinggi dan bebas pantulan lampu ringan.',
        blueFilterLevel: 20,
        sunGlareLevel: 20,
      },
      screen: {
        badge: 'Sinar Biru Lolos',
        note: 'Tetap jernih, namun mata lebih cepat lelah saat menatap layar lama.',
        blueFilterLevel: 20,
        sunGlareLevel: 20,
      },
      sunlight: {
        badge: 'Tetap Bening',
        note: 'Melindungi dari UV 400, tetapi silau cahaya terang belum teredam.',
        blueFilterLevel: 20,
        sunGlareLevel: 25,
      },
    },
  },
  {
    packageId: 'blueray',
    shortTitle: 'Blueray / Blue Light',
    subtitle: 'Filter sinar biru 400–420 nm',
    tintClassByEnv: {
      indoor: 'bg-[#FAF3E3]/20',
      screen: 'bg-[#F5E7C6]/35',
      sunlight: 'bg-[#FAF3E3]/24',
    },
    sheenClassByEnv: {
      indoor: 'from-white/45 via-transparent to-sky-200/20',
      screen: 'from-amber-200/30 via-transparent to-sky-300/25',
      sunlight: 'from-amber-100/55 via-white/25 to-transparent',
    },
    statusByEnv: {
      indoor: {
        badge: 'Bening Natural',
        note: 'Nyaman dipakai harian tanpa kesan lensa kekuningan pekat.',
        blueFilterLevel: 92,
        sunGlareLevel: 25,
      },
      screen: {
        badge: 'Filter Biru Aktif',
        note: 'Sinar biru berlebih diredam sehingga layar terasa hangat dan teduh.',
        blueFilterLevel: 94,
        sunGlareLevel: 30,
      },
      sunlight: {
        badge: 'Tetap Bening',
        note: 'Perlindungan UV 400 penuh, namun lensa tidak berubah gelap di luar.',
        blueFilterLevel: 92,
        sunGlareLevel: 30,
      },
    },
  },
  {
    packageId: 'bluechromic',
    shortTitle: 'Bluechromic',
    subtitle: 'Photochromic + Filter Blueray',
    tintClassByEnv: {
      indoor: 'bg-[#FAF3E3]/18',
      screen: 'bg-[#F5E7C6]/35',
      sunlight: 'bg-[#111111]/78',
    },
    sheenClassByEnv: {
      indoor: 'from-white/45 via-transparent to-sky-200/20',
      screen: 'from-amber-200/30 via-transparent to-sky-300/25',
      sunlight: 'from-white/28 via-transparent to-black/30',
    },
    statusByEnv: {
      indoor: {
        badge: 'Bening di Ruangan',
        note: 'Otomatis kembali jernih begitu masuk ke dalam ruangan.',
        blueFilterLevel: 92,
        sunGlareLevel: 88,
      },
      screen: {
        badge: 'Filter Biru Aktif',
        note: 'Tetap bening depan laptop sambil menyaring sinar biru layar.',
        blueFilterLevel: 94,
        sunGlareLevel: 88,
      },
      sunlight: {
        badge: 'Otomatis Gelap',
        note: 'Berubah teduh dalam hitungan detik di bawah UV untuk meredam silau.',
        blueFilterLevel: 94,
        sunGlareLevel: 95,
      },
    },
  },
];

function EnvironmentIcon({ env }: { env: LightingEnvironment }) {
  switch (env) {
    case 'indoor':
      return <LampDesk className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />;
    case 'screen':
      return <Monitor className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />;
    case 'sunlight':
      return <Sun className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />;
  }
}

function SceneBackdrop({ env }: { env: LightingEnvironment }) {
  if (env === 'indoor') {
    return (
      <div className="absolute inset-0 bg-gradient-to-b from-[#F4F4F4] via-[#ECECEC] to-[#E2E2E2]">
        <div className="absolute top-3 left-5 h-7 w-14 bg-white/80" />
        <div className="absolute right-5 bottom-4 left-5 h-2 rounded-full bg-neutral-400/35" />
        <div className="absolute right-7 bottom-8 left-7 h-1.5 rounded-full bg-neutral-400/25" />
      </div>
    );
  }

  if (env === 'screen') {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-[#DCEBFF] via-[#C6DDFC] to-[#A9C9F8]">
        <div className="absolute inset-x-6 top-5 space-y-2">
          <div className="h-2 w-2/3 rounded-full bg-[#1E40AF]/35" />
          <div className="h-2 w-full rounded-full bg-[#1E40AF]/25" />
          <div className="h-2 w-4/5 rounded-full bg-[#1E40AF]/25" />
        </div>
        <div className="absolute right-5 bottom-4 h-7 w-11 border border-[#1E40AF]/35 bg-white/40" />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 bg-gradient-to-b from-[#FDE8B2] via-[#F6D38C] to-[#D6C6A8]">
      <div className="absolute top-3 right-5 h-9 w-9 rounded-full bg-[#FFF7DA] shadow-[0_0_24px_8px_rgba(255,244,200,0.9)]" />
      <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-neutral-700/30 to-transparent" />
    </div>
  );
}

function LensCrossSectionSvg({ edgeMm, accent }: { edgeMm: number; accent: boolean }) {
  // Visual scaling: center thickness stays ~14px; edge thickness scales clearly with edgeMm
  const edgeHalfPx = Math.min(48, Math.max(12, Math.round(edgeMm * 5.6)));
  const centerHalfPx = 9;
  const topLeftY = 60 - edgeHalfPx;
  const botLeftY = 60 + edgeHalfPx;
  const topRightY = 60 - edgeHalfPx;
  const botRightY = 60 + edgeHalfPx;

  return (
    <svg
      viewBox="0 0 260 120"
      fill="none"
      role="img"
      aria-label={`Penampang ketebalan tepi lensa ${edgeMm.toFixed(1)} milimeter`}
      className="mx-auto h-28 w-full max-w-[260px]"
    >
      {/* Frame rim thickness guide (typical 3.5mm acetate rim) */}
      <rect x="28" y="42" width="12" height="36" fill="#E5E5E5" />
      <rect x="220" y="42" width="12" height="36" fill="#E5E5E5" />

      {/* Dynamic concave minus lens cross-section */}
      <path
        d={`M40 ${topLeftY} Q130 ${60 - centerHalfPx} 220 ${topRightY} L220 ${botRightY} Q130 ${60 + centerHalfPx} 40 ${botLeftY} Z`}
        fill={accent ? '#111111' : '#737373'}
        fillOpacity={accent ? '0.14' : '0.16'}
        stroke={accent ? '#111111' : '#525252'}
        strokeWidth="2"
      />

      {/* Edge measurement bracket on right */}
      <line x1="238" y1={topRightY} x2="238" y2={botRightY} stroke={accent ? '#000000' : '#666666'} strokeWidth="1.5" />
      <line x1="233" y1={topRightY} x2="243" y2={topRightY} stroke={accent ? '#000000' : '#666666'} strokeWidth="1.5" />
      <line x1="233" y1={botRightY} x2="243" y2={botRightY} stroke={accent ? '#000000' : '#666666'} strokeWidth="1.5" />
    </svg>
  );
}

export default function LensSimulator() {
  const [activeTab, setActiveTab] = useState<SimulatorTab>('thickness');
  const [diopterAbs, setDiopterAbs] = useState<number>(5.0);
  const [environment, setEnvironment] = useState<LightingEnvironment>('sunlight');

  const activeEnvOption = ENVIRONMENTS.find((item) => item.id === environment) ?? ENVIRONMENTS[0];

  const getAddonPrice = (packageId: string): number => {
    return lensPackages.find((pkg) => pkg.id === packageId)?.addonPrice ?? 0;
  };

  // Realistic edge thickness model for ~52mm optical lens (1.56 vs 1.67 aspheric)
  const stdEdgeMm = +(1.8 + diopterAbs * 0.72).toFixed(1);
  const hiEdgeMm = +(1.5 + diopterAbs * 0.46).toFixed(1);
  const thinnerPercent = Math.round(((stdEdgeMm - hiEdgeMm) / stdEdgeMm) * 100);

  const prescriptionAdvice =
    diopterAbs <= 3.0
      ? 'Pada minus ringan ini, Lensa Standar CRMC atau Blueray (indeks 1.56) sudah sangat rapi, tipis, dan paling hemat.'
      : diopterAbs <= 5.0
        ? 'Di kisaran minus sedang ini, High-Index 1.67 mulai terasa jauh lebih ringan di pangkal hidung dan tepi lensa tampak lebih bersih.'
        : 'Sangat direkomendasikan memakai High-Index 1.67 Aspheric agar tepi lensa tidak menonjol keluar bingkai dan mata tidak tampak mengecil.';

  return (
    <div className="mt-10 rounded-3xl border border-border-subtle bg-pure p-6 shadow-[0_4px_18px_rgba(0,0,0,0.03)] md:mt-12 md:p-9">
      {/* Top Interactive Mode Switcher (2-Tab OWNDAYS Lens Lab) */}
      <div className="flex flex-col justify-between gap-5 border-b border-border-subtle pb-6 lg:flex-row lg:items-end">
        <div className="max-w-xl space-y-1.5">
          <p className="eyebrow-label">INTERACTIVE LENS LAB</p>
          <h3 className="ow-section-title text-xl leading-snug md:text-2xl">
            Simulasi Ketipisan Minus &amp; Reaksi Cahaya
          </h3>
          <p className="text-sm leading-relaxed text-secondary">
            Geser ukuran minus Anda atau uji lapisan lensa sebelum berkunjung ke gerai.
          </p>
        </div>

        <div role="tablist" aria-label="Pilih mode simulasi lensa" className="flex flex-wrap gap-2">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'thickness'}
            onClick={() => setActiveTab('thickness')}
            className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
              activeTab === 'thickness'
                ? 'border-primary bg-primary text-white'
                : 'border-border-subtle bg-pure text-primary hover:border-primary'
            }`}
          >
            <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            <span>1. Slider Ketipisan Minus</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'coating'}
            onClick={() => setActiveTab('coating')}
            className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
              activeTab === 'coating'
                ? 'border-primary bg-primary text-white'
                : 'border-border-subtle bg-pure text-primary hover:border-primary'
            }`}
          >
            <Layers className="h-3.5 w-3.5" strokeWidth={2} aria-hidden="true" />
            <span>2. Simulasi Lapisan Cahaya</span>
          </button>
        </div>
      </div>

      {/* ========== TAB 1: SLIDER KETIPISAN MINUS (OWNDAYS SIGNATURE) ========== */}
      {activeTab === 'thickness' && (
        <div className="mt-7 space-y-7">
          {/* Interactive Range Slider Control */}
          <div className="rounded-2xl border border-border-subtle bg-surface p-5 sm:p-6">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <label htmlFor="minus-slider" className="text-xs font-bold tracking-[0.1em] text-primary uppercase">
                Geser Ukuran Minus Anda (Spheris)
              </label>
              <span className="price-tabular bg-primary px-3 py-1 text-base font-extrabold text-white">
                -{diopterAbs.toFixed(2)} D
              </span>
            </div>

            <div className="mt-4">
              <input
                id="minus-slider"
                type="range"
                min={1}
                max={8}
                step={0.5}
                value={diopterAbs}
                onChange={(e) => setDiopterAbs(Number(e.target.value))}
                aria-label="Ukuran minus mata dari -1.00 sampai -8.00"
                className="owndays-range w-full"
              />
              <div className="price-tabular mt-2 flex justify-between text-[11px] font-semibold text-secondary">
                <span>-1.00</span>
                <span>-3.00</span>
                <span>-5.00</span>
                <span>-6.50</span>
                <span>-8.00</span>
              </div>
            </div>
          </div>

          {/* Visual Cross-Section Comparison */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-border-subtle bg-pure p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.12em] text-secondary uppercase">
                    INDEKS 1.56 STANDAR
                  </p>
                  <h4 className="mt-0.5 text-base font-bold text-primary">
                    Lensa CRMC / Blueray Standar
                  </h4>
                </div>
                <span className="price-tabular shrink-0 whitespace-nowrap bg-surface px-2.5 py-1 text-xs font-semibold text-primary">
                  Tepi ±{stdEdgeMm.toFixed(1)} mm
                </span>
              </div>

              <div className="my-4">
                <LensCrossSectionSvg edgeMm={stdEdgeMm} accent={false} />
              </div>

              <p className="text-xs leading-relaxed text-secondary">
                Tepi lensa relatif lebih tebal pada minus tinggi; paling ideal untuk minus ringan
                hingga -3.50 D.
              </p>
            </div>

            <div className="rounded-2xl border-[1.5px] border-primary bg-surface/55 p-6">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-[10px] font-bold tracking-[0.12em] text-primary uppercase">
                    INDEKS 1.67 ASPHERIC · {thinnerPercent}% LEBIH TIPIS
                  </p>
                  <h4 className="mt-0.5 text-base font-bold text-primary">
                    Lensa Tipis High-Index 1.67
                  </h4>
                </div>
                <span className="price-tabular shrink-0 whitespace-nowrap bg-primary px-2.5 py-1 text-xs font-semibold text-white">
                  Tepi ±{hiEdgeMm.toFixed(1)} mm
                </span>
              </div>

              <div className="my-4">
                <LensCrossSectionSvg edgeMm={hiEdgeMm} accent={true} />
              </div>

              <p className="text-xs leading-relaxed text-primary">
                Hingga <strong>{thinnerPercent}% lebih ramping &amp; ringan</strong> di batang
                hidung, sudah termasuk lapisan Blueray &amp; Anti-Reflective premium (
                <span className="price-tabular font-bold">
                  {formatAddonRupiah(getAddonPrice('high-index-167'))}
                </span>
                ).
              </p>
            </div>
          </div>

          {/* Honest Optometrist Recommendation Strip */}
          <div className="flex flex-col items-start justify-between gap-4 border-l-[3px] border-primary bg-surface px-5 py-4 sm:flex-row sm:items-center">
            <p className="text-xs leading-relaxed text-primary sm:text-sm">
              <strong className="font-bold">Rekomendasi Optometris ({`-${diopterAbs.toFixed(2)} D`}):</strong>{' '}
              {prescriptionAdvice}
            </p>
          </div>
        </div>
      )}

      {/* ========== TAB 2: SIMULASI REAKSI CAHAYA ========== */}
      {activeTab === 'coating' && (
        <div className="mt-7 space-y-7">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <p className="max-w-xl text-sm leading-relaxed text-secondary">
              {activeEnvOption.description}
            </p>

            <div
              role="tablist"
              aria-label="Pilih kondisi pencahayaan simulasi lensa"
              className="flex flex-wrap gap-2"
            >
              {ENVIRONMENTS.map((option) => {
                const isSelected = environment === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setEnvironment(option.id)}
                    className={`inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors ${
                      isSelected
                        ? 'border-accent-primary bg-accent-primary text-white'
                        : 'border-border-subtle bg-pure text-primary hover:border-primary hover:bg-surface'
                    }`}
                  >
                    <EnvironmentIcon env={option.id} />
                    <span>{option.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {SIMULATED_LENSES.map((lens) => {
              const state = lens.statusByEnv[environment];
              const addonPrice = getAddonPrice(lens.packageId);

              return (
                <div
                  key={lens.packageId}
                  className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-surface/65 p-5"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="text-[15px] font-bold text-primary">{lens.shortTitle}</h4>
                        <p className="text-xs text-secondary">{lens.subtitle}</p>
                      </div>
                      <span className="price-tabular shrink-0 text-xs font-extrabold text-primary">
                        {formatAddonRupiah(addonPrice)}
                      </span>
                    </div>

                    <div className="relative mt-5 flex h-36 items-center justify-center overflow-hidden border border-border-subtle">
                      <SceneBackdrop env={environment} />

                      <div className="relative z-10 flex items-center justify-center">
                        <div className="relative h-24 w-28 overflow-hidden rounded-[44%_44%_48%_48%] border-[2.5px] border-primary shadow-sm">
                          <div
                            className={`absolute inset-0 transition-colors duration-700 ${lens.tintClassByEnv[environment]}`}
                          />
                          <div
                            className={`absolute inset-0 bg-gradient-to-br transition-opacity duration-700 ${lens.sheenClassByEnv[environment]}`}
                          />
                          <div className="relative z-10 flex h-full items-center justify-center px-1">
                            <span className="whitespace-nowrap rounded-full bg-pure/95 px-2.5 py-0.5 text-[9.5px] font-semibold tracking-[0.04em] text-primary uppercase">
                              {state.badge}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <p className="mt-4 text-xs leading-relaxed text-secondary">{state.note}</p>
                  </div>

                  <dl className="mt-5 space-y-2.5 border-t border-border-subtle pt-4 text-[11px]">
                    <div className="space-y-1">
                      <div className="flex justify-between text-secondary">
                        <dt>Filter Sinar Biru</dt>
                        <dd className="price-tabular font-bold text-primary">
                          {state.blueFilterLevel}%
                        </dd>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-border-subtle">
                        <div
                          style={{ width: `${state.blueFilterLevel}%` }}
                          className="h-full rounded-full bg-primary transition-all duration-500"
                        />
                      </div>
                    </div>

                    <div className="space-y-1">
                      <div className="flex justify-between text-secondary">
                        <dt>Redam Silau Matahari</dt>
                        <dd className="price-tabular font-bold text-primary">
                          {state.sunGlareLevel}%
                        </dd>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-border-subtle">
                        <div
                          style={{ width: `${state.sunGlareLevel}%` }}
                          className="h-full rounded-full bg-secondary transition-all duration-500"
                        />
                      </div>
                    </div>
                  </dl>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
