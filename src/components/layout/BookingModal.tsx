import {
  useEffect,
  useId,
  useRef,
  useState,
  type MouseEvent,
  type SyntheticEvent,
} from 'react';
import { Calendar, Clock, MessageCircle, X } from 'lucide-react';
import { storeConfig } from '../../data/store';
import { buildBookingUrl } from '../../lib/whatsapp';
import type { BookingPurpose, BookingSession } from '../../types/optical';

const SESSION_OPTIONS: readonly BookingSession[] = [
  'Pagi 09:00-12:00',
  'Siang 12:00-15:00',
  'Sore 15:00-19:00',
];

const PURPOSE_OPTIONS: readonly BookingPurpose[] = [
  'Cek Mata & Cari Frame',
  'Ganti Lensa Frame Lama',
  'Servis / Stel Kacamata Gratis',
  'Konsultasi Lensa Progresif / Softlens',
];

interface OpenBookingEventDetail {
  purpose?: BookingPurpose;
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
    typeof value === 'string' &&
    (PURPOSE_OPTIONS as readonly string[]).includes(value)
  );
}

export default function BookingModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [todayIso, setTodayIso] = useState<string>('');
  const [customerName, setCustomerName] = useState('');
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
      const freshToday = getTodayLocalIso();

      lastFocusedRef.current =
        document.activeElement instanceof HTMLElement ? document.activeElement : null;

      setTodayIso(freshToday);
      setPreferredDate((current) => (current && current >= freshToday ? current : freshToday));
      if (isBookingPurpose(requestedPurpose)) {
        setPurpose(requestedPurpose);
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

    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 30);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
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

    const waUrl = buildBookingUrl({
      customerName: trimmedName,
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
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 p-0 sm:items-center sm:p-5"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        className="relative max-h-[90dvh] w-full overflow-y-auto rounded-t-3xl border border-border-subtle bg-pure p-6 pb-[max(1.5rem,env(safe-area-inset-bottom))] text-primary shadow-2xl sm:max-w-lg sm:rounded-3xl sm:p-8"
      >
        <div aria-hidden="true" className="mx-auto mb-3 h-1 w-10 rounded-full bg-border-mid sm:hidden" />
        <div className="flex items-start justify-between gap-4 border-b border-border-subtle pb-5">
          <div className="space-y-1">
            <p className="eyebrow-label">Reservasi Gerai {storeConfig.cityArea}</p>
            <h2
              id={titleId}
              className="font-sans text-2xl font-bold tracking-[-0.02em] text-primary"
            >
              Booking Cek Mata Gratis
            </h2>
            <p id={descId} className="text-sm text-secondary">
              Pilih hari &amp; sesi kunjungan di {storeConfig.brandName} agar langsung dilayani
              optometris tanpa antre.
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Tutup modal booking cek mata"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border-subtle text-secondary transition-colors hover:bg-surface hover:text-primary"
          >
            <X className="h-5 w-5" strokeWidth={1.9} aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          <div className="space-y-2">
            <label htmlFor={nameInputId} className="block text-xs font-bold tracking-[0.06em] text-primary uppercase">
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
              className="min-h-[46px] w-full rounded-xl border border-border-subtle bg-surface px-3.5 py-2.5 text-[16px] text-primary placeholder:text-secondary/65 transition-colors focus:border-accent-primary focus:bg-pure focus:outline-none sm:text-[15px]"
            />
            {errorMessage && (
              <p role="alert" className="text-xs font-medium text-accent-warm">
                {errorMessage}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <label
              htmlFor={dateInputId}
              className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.06em] text-primary uppercase"
            >
              <Calendar className="h-4 w-4 text-primary" strokeWidth={1.8} aria-hidden="true" />
              <span>Pilihan Tanggal Kunjungan</span>
            </label>
            <input
              id={dateInputId}
              name="preferredDate"
              type="date"
              min={todayIso}
              required
              value={preferredDate}
              onChange={(event) => setPreferredDate(event.target.value)}
              className="min-h-[46px] w-full min-w-0 max-w-full rounded-xl border border-border-subtle bg-surface px-3.5 py-2.5 text-[16px] text-primary transition-colors focus:border-accent-primary focus:bg-pure focus:outline-none sm:text-[15px]"
            />
          </div>

          <fieldset className="space-y-2.5">
            <legend className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.06em] text-primary uppercase">
              <Clock className="h-4 w-4 text-primary" strokeWidth={1.8} aria-hidden="true" />
              <span>Pilihan Sesi Jam</span>
            </legend>
            <div className="flex flex-wrap gap-2">
              {SESSION_OPTIONS.map((option) => {
                const isSelected = session === option;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setSession(option)}
                    className={`min-h-[42px] cursor-pointer rounded-full border px-4 py-2 text-xs font-semibold transition-colors sm:text-sm ${
                      isSelected
                        ? 'border-accent-primary bg-accent-primary text-white'
                        : 'border-border-subtle bg-pure text-primary hover:border-accent-primary hover:bg-surface'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <fieldset className="space-y-2.5">
            <legend className="block text-xs font-bold tracking-[0.06em] text-primary uppercase">
              Keperluan Kunjungan
            </legend>
            <div className="flex flex-wrap gap-2">
              {PURPOSE_OPTIONS.map((option) => {
                const isSelected = purpose === option;
                return (
                  <button
                    key={option}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => setPurpose(option)}
                    className={`min-h-[42px] cursor-pointer rounded-full border px-4 py-2 text-left text-xs font-semibold transition-colors sm:text-sm ${
                      isSelected
                        ? 'border-accent-primary bg-accent-primary text-white'
                        : 'border-border-subtle bg-pure text-primary hover:border-accent-primary hover:bg-surface'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="space-y-3 border-t border-border-subtle pt-5">
            <button
              type="submit"
              className="ow-btn-pill w-full cursor-pointer"
            >
              <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
              <span>Konfirmasi Jadwal via WhatsApp</span>
            </button>

            <p className="text-center text-xs leading-relaxed text-secondary">
              Gratis tanpa DP dan tanpa kewajiban membeli · Gerai {storeConfig.cityArea}.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
