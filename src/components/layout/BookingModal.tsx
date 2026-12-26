import {
  useEffect,
  useId,
  useRef,
  useState,
  type MouseEvent,
  type SyntheticEvent,
} from 'react';
import { Calendar, Clock, MapPin, MessageCircle, X } from 'lucide-react';
import { storeBranches, storeConfig } from '../../data/store';
import { buildBookingUrl } from '../../lib/whatsapp';
import type { BookingPurpose, BookingSession } from '../../types/optical';

const SESSION_CHOICES: readonly { value: BookingSession; title: string; hours: string }[] = [
  { value: 'Pagi 09:00-12:00', title: 'Pagi', hours: '09–12' },
  { value: 'Siang 12:00-15:00', title: 'Siang', hours: '12–15' },
  { value: 'Sore 15:00-19:00', title: 'Sore', hours: '15–19' },
];

const PURPOSE_CHOICES: readonly { value: BookingPurpose; shortLabel: string }[] = [
  { value: 'Cek Mata & Cari Frame', shortLabel: 'Cek Mata & Frame' },
  { value: 'Ganti Lensa Frame Lama', shortLabel: 'Ganti Lensa Lama' },
  { value: 'Servis / Stel Kacamata Gratis', shortLabel: 'Servis / Stel Gratis' },
  { value: 'Konsultasi Lensa Progresif / Softlens', shortLabel: 'Progresif / Softlens' },
];

interface OpenBookingEventDetail {
  purpose?: BookingPurpose;
  branchId?: string;
}

function getTodayLocalIso(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatIndonesianDate(isoDate: string): string {
  const parts = isoDate.split('-').map((segment) => Number(segment));
  if (parts.length !== 3 || parts.some((n) => Number.isNaN(n))) {
    return isoDate;
  }
  const [year, month, day] = parts;
  const localDate = new Date(year, month - 1, day);
  return new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(localDate);
}

function isBookingPurpose(value: unknown): value is BookingPurpose {
  return (
    typeof value === 'string' && PURPOSE_CHOICES.some((item) => item.value === value)
  );
}

export default function BookingModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [todayIso, setTodayIso] = useState<string>('');
  const [customerName, setCustomerName] = useState('');
  const [branchId, setBranchId] = useState<string>(storeBranches[0]?.id ?? 'poris-indah');
  const [preferredDate, setPreferredDate] = useState<string>('');
  const [session, setSession] = useState<BookingSession>('Pagi 09:00-12:00');
  const [purpose, setPurpose] = useState<BookingPurpose>('Cek Mata & Cari Frame');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const nameInputRef = useRef<HTMLInputElement>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  const titleId = useId();
  const descId = useId();
  const nameInputId = useId();
  const dateInputId = useId();

  useEffect(() => {
    const handleOpenEvent = (event: Event) => {
      const customEvent = event as CustomEvent<OpenBookingEventDetail | undefined>;
      const requestedPurpose = customEvent.detail?.purpose;
      const requestedBranchId = customEvent.detail?.branchId;
      const freshToday = getTodayLocalIso();

      lastFocusedRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;

      setTodayIso(freshToday);
      setPreferredDate((current) => (current && current >= freshToday ? current : freshToday));
      if (isBookingPurpose(requestedPurpose)) {
        setPurpose(requestedPurpose);
      }
      if (requestedBranchId && storeBranches.some((b) => b.id === requestedBranchId)) {
        setBranchId(requestedBranchId);
      }
      setErrorMessage(null);
      setIsOpen(true);
    };

    window.addEventListener('open-booking-modal', handleOpenEvent);
    return () => {
      window.removeEventListener('open-booking-modal', handleOpenEvent);
    };
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      lastFocusedRef.current?.focus();
    };
  }, [isOpen]);

  const handleClose = () => setIsOpen(false);

  const handleBackdropClick = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      handleClose();
    }
  };

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = customerName.trim();

    if (trimmedName.length < 2) {
      setErrorMessage('Mohon masukkan nama lengkap Anda terlebih dahulu.');
      nameInputRef.current?.focus();
      return;
    }

    const effectiveDate = preferredDate && preferredDate >= todayIso ? preferredDate : todayIso;
    const formattedDate = formatIndonesianDate(effectiveDate);

    const activeBranch = storeBranches.find((b) => b.id === branchId) ?? storeBranches[0];
    const waUrl = buildBookingUrl({
      customerName: trimmedName,
      branchName: activeBranch ? `${activeBranch.shortLabel} (${activeBranch.cityArea})` : undefined,
      preferredDate: formattedDate,
      session,
      purpose,
    });

    setErrorMessage(null);
    const popup = window.open(waUrl, '_blank', 'noopener,noreferrer');
    if (!popup) {
      window.location.href = waUrl;
    }
    setIsOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div
      role="presentation"
      onClick={handleBackdropClick}
      className="fixed inset-0 z-[70] flex items-end justify-center bg-black/55 p-0 sm:items-center sm:p-5"
    >
      {/* Native Android & iOS Bottom-Sheet with Sticky Submit Footer (100% Visible at 360x800 & 375x812) */}
      <form
        onSubmit={handleSubmit}
        noValidate
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        className="flex max-h-[88dvh] w-full flex-col overflow-hidden rounded-t-3xl border border-border-subtle bg-pure text-primary shadow-2xl sm:max-w-lg sm:rounded-2xl"
      >
        {/* Fixed Compact Sheet Header */}
        <div className="shrink-0 border-b border-border-subtle px-5 pt-3 pb-3.5 sm:px-7 sm:pt-6 sm:pb-4">
          <div aria-hidden="true" className="mx-auto mb-2.5 h-1 w-10 rounded-full bg-border-mid sm:hidden" />
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="eyebrow-label">RESERVASI GERAI {storeConfig.brandName.toUpperCase()}</p>
              <h2 id={titleId} className="editorial-serif mt-0.5 text-[22px] text-primary sm:text-[26px]">
                Booking Cek Mata Gratis
              </h2>
              <p id={descId} className="mt-0.5 text-xs text-secondary">
                Pilih jadwal agar langsung dilayani optometris tanpa antre.
              </p>
            </div>

            <button
              type="button"
              onClick={handleClose}
              aria-label="Tutup modal booking cek mata"
              className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border-subtle text-secondary transition-colors hover:bg-surface hover:text-primary"
            >
              <X className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Scrollable Compact Form Fields (Fits 100% Inside 360x800 & 375x812 with Sticky Submit Bar) */}
        <div className="flex-1 space-y-3.5 overflow-y-auto px-5 py-3.5 sm:px-7 sm:py-5">
          {/* 3-Column Single-Row Branch Selector (Poris Indah | Pondok Petir | PGC Cililitan) */}
          <fieldset className="space-y-1.5">
            <legend className="eyebrow-label inline-flex items-center gap-1 text-primary">
              <MapPin className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
              <span>Pilih Cabang Gerai</span>
            </legend>
            <div className="grid grid-cols-3 gap-2">
              {storeBranches.map((branch) => {
                const isSelected = branchId === branch.id;
                return (
                  <button
                    key={branch.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setBranchId(branch.id)}
                    className={`flex min-h-[44px] cursor-pointer flex-col items-center justify-center rounded-lg border px-1.5 py-1.5 text-center transition-colors ${
                      isSelected
                        ? 'border-primary bg-primary text-white'
                        : 'border-border-subtle bg-pure text-primary hover:border-primary'
                    }`}
                  >
                    <span className="text-[11.5px] font-semibold leading-tight">{branch.shortLabel}</span>
                    <span
                      className={`text-[10px] leading-tight ${
                        isSelected ? 'text-white/80' : 'text-secondary'
                      }`}
                    >
                      {branch.cityArea}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor={nameInputId} className="eyebrow-label block text-primary">
                Nama Lengkap
              </label>
              <input
                ref={nameInputRef}
                id={nameInputId}
                name="customerName"
                type="text"
                autoComplete="name"
                required
                value={customerName}
                onChange={(event) => {
                  setCustomerName(event.target.value);
                  if (errorMessage) setErrorMessage(null);
                }}
                placeholder="Contoh: Nadia Pramesti"
                className="h-[44px] w-full rounded-lg border border-border-subtle bg-surface px-3.5 text-[16px] text-primary placeholder:text-secondary/65 transition-colors focus:border-primary focus:bg-pure focus:outline-none sm:text-[14px]"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor={dateInputId}
                className="eyebrow-label inline-flex items-center gap-1 text-primary"
              >
                <Calendar className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
                <span>Tanggal Kunjungan</span>
              </label>
              <input
                id={dateInputId}
                name="preferredDate"
                type="date"
                min={todayIso}
                required
                value={preferredDate}
                onChange={(event) => setPreferredDate(event.target.value)}
                className="h-[44px] w-full min-w-0 max-w-full rounded-lg border border-border-subtle bg-surface px-3.5 text-[16px] text-primary transition-colors focus:border-primary focus:bg-pure focus:outline-none sm:text-[14px]"
              />
            </div>
          </div>

          {errorMessage && (
            <p role="alert" className="text-xs font-medium text-accent-warm">
              {errorMessage}
            </p>
          )}

          {/* 3-Column Single-Row Session Selector (Zero Awkward Wrapping on 360px!) */}
          <fieldset className="space-y-2">
            <legend className="eyebrow-label inline-flex items-center gap-1 text-primary">
              <Clock className="h-3.5 w-3.5" strokeWidth={1.8} aria-hidden="true" />
              <span>Pilihan Sesi Jam</span>
            </legend>
            <div className="grid grid-cols-3 gap-2">
              {SESSION_CHOICES.map((opt) => {
                const isSelected = session === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSession(opt.value)}
                    className={`flex min-h-[46px] cursor-pointer flex-col items-center justify-center rounded-lg border px-2 py-1.5 text-center transition-colors ${
                      isSelected
                        ? 'border-primary bg-primary text-white'
                        : 'border-border-subtle bg-pure text-primary hover:border-primary'
                    }`}
                  >
                    <span className="text-xs font-semibold leading-tight">{opt.title}</span>
                    <span
                      className={`price-tabular text-[10.5px] ${
                        isSelected ? 'text-white/80' : 'text-secondary'
                      }`}
                    >
                      {opt.hours}
                    </span>
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Clean 2x2 Equal-Height Purpose Grid */}
          <fieldset className="space-y-2">
            <legend className="eyebrow-label block text-primary">Keperluan Kunjungan</legend>
            <div className="grid grid-cols-2 gap-2">
              {PURPOSE_CHOICES.map((opt) => {
                const isSelected = purpose === opt.value;
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setPurpose(opt.value)}
                    className={`flex min-h-[44px] cursor-pointer items-center justify-center rounded-lg border px-2.5 py-2 text-center text-xs font-medium leading-tight transition-colors ${
                      isSelected
                        ? 'border-primary bg-primary text-white'
                        : 'border-border-subtle bg-pure text-primary hover:border-primary'
                    }`}
                  >
                    {opt.shortLabel}
                  </button>
                );
              })}
            </div>
          </fieldset>
        </div>

        {/* Sticky Always-Visible Bottom Submit Bar (iOS Home Indicator Safe) */}
        <div className="shrink-0 space-y-2 border-t border-border-subtle bg-pure px-5 pt-3 pb-[max(0.9rem,env(safe-area-inset-bottom))] sm:px-7 sm:py-4">
          <button type="submit" className="ow-btn-pill w-full cursor-pointer">
            <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
            <span>Konfirmasi via WhatsApp</span>
          </button>

          <p className="text-center text-[11px] text-secondary">
            Gratis tanpa DP &amp; tanpa kewajiban membeli.
          </p>
        </div>
      </form>
    </div>
  );
}
