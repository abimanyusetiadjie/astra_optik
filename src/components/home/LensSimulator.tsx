import { useState } from 'react';
import { Monitor, Sun, LampDesk } from 'lucide-react';
import { lensPackages } from '../../data/lenses';
import { formatAddonRupiah } from '../../lib/format';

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
      'Cahaya lampu kantor atau ruang baca normal — ketiga lensa tetap bening natural tanpa mengganggu estetika wajah.',
  },
  {
    id: 'screen',
    label: 'Depan Layar Laptop',
    description:
      'Paparan sinar biru berenergi tinggi (400–420 nm) — Blueray & Bluechromic meredam ketegangan mata untuk kerja berjam-jam.',
  },
  {
    id: 'sunlight',
    label: 'Bawah Sinar Matahari',
    description:
      'Paparan sinar UV terik saat berkendara atau berjalan di luar — hanya Bluechromic yang otomatis menggelap meredam silau.',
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
      clarityLevel: number;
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
      screen: 'bg-[#9DC3F2]/24',
      sunlight: 'bg-[#FFF5D6]/26',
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
        clarityLevel: 95,
        blueFilterLevel: 20,
        sunGlareLevel: 20,
      },
      screen: {
        badge: 'Sinar Biru Lolos',
        note: 'Tetap jernih, namun mata lebih cepat lelah saat menatap layar lama.',
        clarityLevel: 90,
        blueFilterLevel: 20,
        sunGlareLevel: 20,
      },
      sunlight: {
        badge: 'Tetap Bening',
        note: 'Melindungi dari UV 400, tetapi silau cahaya terang belum teredam.',
        clarityLevel: 85,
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
      indoor: 'bg-[#FAF3E3]/22',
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
        note: 'Nyaman dipakai harian tanpa kesan lensa terlalu kekuningan.',
        clarityLevel: 95,
        blueFilterLevel: 92,
        sunGlareLevel: 25,
      },
      screen: {
        badge: 'Filter Biru Aktif',
        note: 'Sinar biru berlebih diredam sehingga layar terasa hangat dan teduh.',
        clarityLevel: 96,
        blueFilterLevel: 94,
        sunGlareLevel: 30,
      },
      sunlight: {
        badge: 'Tetap Bening',
        note: 'Perlindungan UV 400 penuh, namun lensa tidak berubah gelap di luar.',
        clarityLevel: 88,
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
      indoor: 'bg-[#FAF3E3]/20',
      screen: 'bg-[#F5E7C6]/35',
      sunlight: 'bg-[#262522]/74',
    },
    sheenClassByEnv: {
      indoor: 'from-white/45 via-transparent to-sky-200/20',
      screen: 'from-amber-200/30 via-transparent to-sky-300/25',
      sunlight: 'from-white/28 via-transparent to-stone-900/25',
    },
    statusByEnv: {
      indoor: {
        badge: 'Bening di Ruangan',
        note: 'Otomatis kembali jernih begitu masuk ke dalam ruangan.',
        clarityLevel: 94,
        blueFilterLevel: 92,
        sunGlareLevel: 88,
      },
      screen: {
        badge: 'Filter Biru Aktif',
        note: 'Tetap bening depan laptop sambil menyaring sinar biru layar.',
        clarityLevel: 95,
        blueFilterLevel: 94,
        sunGlareLevel: 88,
      },
      sunlight: {
        badge: 'Otomatis Gelap',
        note: 'Berubah teduh dalam hitungan detik di bawah UV untuk redam silau.',
        clarityLevel: 92,
        blueFilterLevel: 94,
        sunGlareLevel: 95,
      },
    },
  },
];

function EnvironmentIcon({ env }: { env: LightingEnvironment }) {
  switch (env) {
    case 'indoor':
      return <LampDesk className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />;
    case 'screen':
      return <Monitor className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />;
    case 'sunlight':
      return <Sun className="h-4 w-4 shrink-0" strokeWidth={1.75} aria-hidden="true" />;
  }
}

function SceneBackdrop({ env }: { env: LightingEnvironment }) {
  if (env === 'indoor') {
    return (
      <div className="absolute inset-0 bg-gradient-to-b from-[#F5EFE4] via-[#EFE7D9] to-[#E3D9C8]">
        <div className="absolute top-3 left-5 h-7 w-14 rounded-sm bg-white/55" />
        <div className="absolute right-5 bottom-4 left-5 h-2 rounded-full bg-[#C8BCA9]/60" />
        <div className="absolute right-7 bottom-8 left-7 h-1.5 rounded-full bg-[#C8BCA9]/45" />
      </div>
    );
  }

  if (env === 'screen') {
    return (
      <div className="absolute inset-0 bg-gradient-to-br from-[#DCEBFF] via-[#C6DDFC] to-[#A9C9F8]">
        <div className="absolute inset-x-6 top-5 space-y-2">
          <div className="h-2 w-2/3 rounded-full bg-[#3A6FB5]/35" />
          <div className="h-2 w-full rounded-full bg-[#3A6FB5]/25" />
          <div className="h-2 w-4/5 rounded-full bg-[#3A6FB5]/25" />
        </div>
        <div className="absolute right-5 bottom-4 h-7 w-11 rounded-sm border border-[#3A6FB5]/35 bg-white/40" />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 bg-gradient-to-b from-[#FCE6B0] via-[#F6D38C] to-[#D6C6A8]">
      <div className="absolute top-3 right-5 h-9 w-9 rounded-full bg-[#FFF7DA] shadow-[0_0_24px_8px_rgba(255,244,200,0.9)]" />
      <div className="absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-[#8A7D65]/40 to-transparent" />
    </div>
  );
}

export default function LensSimulator() {
  const [environment, setEnvironment] = useState<LightingEnvironment>('sunlight');
  const activeEnvOption = ENVIRONMENTS.find((item) => item.id === environment) ?? ENVIRONMENTS[0];

  const getAddonPrice = (packageId: string): number => {
    return lensPackages.find((pkg) => pkg.id === packageId)?.addonPrice ?? 0;
  };

  return (
    <div className="mt-12 rounded-md border border-border-subtle bg-pure p-6 md:mt-14 md:p-9">
      <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
        <div className="max-w-xl space-y-1.5">
          <p className="eyebrow-label">Simulasi Lensa Interaktif</p>
          <h3 className="font-serif text-[22px] font-normal leading-snug text-primary md:text-[26px]">
            Bandingkan Reaksi Lensa di Tiga Kondisi Cahaya
          </h3>
          <p className="text-sm leading-relaxed text-secondary">
            {activeEnvOption.description}
          </p>
        </div>

        {/* Toggle Kondisi Lingkungan */}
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
                className={`inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                  isSelected
                    ? 'border-accent-primary bg-accent-primary text-canvas'
                    : 'border-border-subtle bg-canvas text-primary hover:border-accent-primary/45 hover:bg-surface'
                }`}
              >
                <EnvironmentIcon env={option.id} />
                <span>{option.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Perbandingan Visual 3 Lensa */}
      <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
        {SIMULATED_LENSES.map((lens) => {
          const state = lens.statusByEnv[environment];
          const addonPrice = getAddonPrice(lens.packageId);
          const isDarkened = environment === 'sunlight' && lens.packageId === 'bluechromic';

          return (
            <div
              key={lens.packageId}
              className="flex flex-col justify-between rounded-md border border-border-subtle bg-canvas p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h4 className="text-[15px] font-semibold text-primary">{lens.shortTitle}</h4>
                    <p className="text-xs text-secondary">{lens.subtitle}</p>
                  </div>
                  <span className="price-tabular shrink-0 text-xs font-semibold text-accent-primary">
                    {formatAddonRupiah(addonPrice)}
                  </span>
                </div>

                {/* Viewport Lensa Bulat di Atas Adegan Pencahayaan */}
                <div className="relative mt-5 flex h-36 items-center justify-center overflow-hidden rounded-md border border-border-subtle">
                  <SceneBackdrop env={environment} />

                  {/* Siluet Lensa Kacamata dengan Transisi CSS Murni */}
                  <div className="relative z-10 flex items-center justify-center">
                    <div className="relative h-24 w-28 overflow-hidden rounded-[44%_44%_48%_48%] border-[2.5px] border-primary/85 shadow-sm">
                      <div
                        className={`absolute inset-0 transition-colors duration-700 ${lens.tintClassByEnv[environment]}`}
                      />
                      <div
                        className={`absolute inset-0 bg-gradient-to-br transition-opacity duration-700 ${lens.sheenClassByEnv[environment]}`}
                      />
                      <div className="relative z-10 flex h-full items-end justify-center pb-2.5">
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.06em] uppercase transition-colors duration-500 ${
                            isDarkened
                              ? 'bg-canvas/90 text-primary'
                              : 'bg-pure/88 text-primary'
                          }`}
                        >
                          {state.badge}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="mt-4 text-xs leading-relaxed text-secondary">{state.note}</p>
              </div>

              {/* Indikator Ringkas Perlindungan */}
              <dl className="mt-5 space-y-2.5 border-t border-border-subtle/80 pt-4 text-[11px]">
                <div className="space-y-1">
                  <div className="flex justify-between text-secondary">
                    <dt>Filter Sinar Biru</dt>
                    <dd className="price-tabular font-medium text-primary">
                      {state.blueFilterLevel}%
                    </dd>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-surface">
                    <div
                      style={{ width: `${state.blueFilterLevel}%` }}
                      className="h-full rounded-full bg-accent-primary transition-all duration-500"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex justify-between text-secondary">
                    <dt>Redam Silau Matahari</dt>
                    <dd className="price-tabular font-medium text-primary">
                      {state.sunGlareLevel}%
                    </dd>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-surface">
                    <div
                      style={{ width: `${state.sunGlareLevel}%` }}
                      className="h-full rounded-full bg-accent-warm transition-all duration-500"
                    />
                  </div>
                </div>
              </dl>
            </div>
          );
        })}
      </div>
    </div>
  );
}
