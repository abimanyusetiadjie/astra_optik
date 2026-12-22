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

  const handleClose = () => {
    setIsOpen(false);
  };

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

  if (!isOpen) {
    return null;
  }

  return (
    <div
      role="presentation"
      onClick={handleBackdropClick}
      className="fixed inset-0 z-50 flex items-end justify-center bg-primary/45 p-0 sm:items-center sm:p-5"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        className="relative max-h-[92dvh] w-full overflow-y-auto rounded-t-lg border border-border-subtle bg-pure p-6 text-primary sm:max-w-lg sm:rounded-md sm:p-8"
      >
        {/* Header Modal */}
        <div className="flex items-start justify-between gap-4 border-b border-border-subtle pb-5">
          <div className="space-y-1">
            <p className="eyebrow-label">Reservasi Gerai {storeConfig.cityArea}</p>
            <h2
              id={titleId}
              className="font-serif text-[26px] leading-[1.2] text-primary sm:text-[30px]"
            >
              Booking Cek Mata
            </h2>
            <p id={descId} className="text-sm text-secondary">
              Jadwalkan kunjungan ke {storeConfig.brandName} tanpa antre. Pemeriksaan mata gratis.
            </p>
          </div>

          <button
            type="button"
            onClick={handleClose}
            aria-label="Tutup modal booking cek mata"
            className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-md border border-border-subtle text-secondary transition-colors hover:bg-surface hover:text-primary"
          >
            <X className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        {/* Form Ringkas Ramah HP */}
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
          {/* Nama Lengkap */}
          <div className="space-y-2">
            <label htmlFor={nameInputId} className="block text-sm font-medium text-primary">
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
              className="min-h-[44px] w-full rounded-md border border-border-subtle bg-canvas px-3.5 py-2.5 text-[15px] text-primary placeholder:text-secondary/65 transition-colors focus:border-accent-primary focus:bg-pure focus:outline-none"
            />
            {errorMessage && (
              <p role="alert" className="text-xs font-medium text-accent-warm">
                {errorMessage}
              </p>
            )}
          </div>

          {/* Pilihan Tanggal */}
          <div className="space-y-2">
            <label
              htmlFor={dateInputId}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-primary"
            >
              <Calendar className="h-4 w-4 text-accent-warm" strokeWidth={1.75} aria-hidden="true" />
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
              className="min-h-[44px] w-full min-w-0 max-w-full rounded-md border border-border-subtle bg-canvas px-3.5 py-2.5 text-[15px] text-primary transition-colors focus:border-accent-primary focus:bg-pure focus:outline-none"
            />
          </div>

          {/* Pill Pilihan Sesi */}
          <fieldset className="space-y-2.5">
            <legend className="inline-flex items-center gap-1.5 text-sm font-medium text-primary">
              <Clock className="h-4 w-4 text-accent-warm" strokeWidth={1.75} aria-hidden="true" />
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
                    className={`min-h-[42px] cursor-pointer rounded-full border px-4 py-2 text-xs font-medium transition-colors sm:text-sm ${
                      isSelected
                        ? 'border-accent-primary bg-accent-primary text-canvas'
                        : 'border-border-subtle bg-canvas text-primary hover:border-accent-primary/50 hover:bg-surface'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Pill Keperluan */}
          <fieldset className="space-y-2.5">
            <legend className="block text-sm font-medium text-primary">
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
                    className={`min-h-[42px] cursor-pointer rounded-full border px-4 py-2 text-left text-xs font-medium transition-colors sm:text-sm ${
                      isSelected
                        ? 'border-accent-primary bg-accent-primary text-canvas'
                        : 'border-border-subtle bg-canvas text-primary hover:border-accent-primary/50 hover:bg-surface'
                    }`}
                  >
                    {option}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Submit CTA WhatsApp */}
          <div className="space-y-3 border-t border-border-subtle pt-5">
            <button
              type="submit"
              className="inline-flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-md bg-accent-primary px-5 py-3 text-sm font-medium text-canvas transition-colors hover:bg-accent-hover"
            >
              <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.8} aria-hidden="true" />
              <span>Konfirmasi Jadwal via WhatsApp</span>
            </button>

            <p className="text-center text-xs leading-relaxed text-secondary">
              Tanpa DP dan tanpa kewajiban membeli. Tim {storeConfig.brandName} akan mengonfirmasi
              slot kunjungan Anda lewat WhatsApp.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
