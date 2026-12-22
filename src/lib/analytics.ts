export interface AnalyticsPayload {
  [key: string]: string | number | boolean | undefined;
}

interface AnalyticsEventRecord {
  event: string;
  timestamp: string;
  path: string;
  payload: AnalyticsPayload;
}

type AnalyticsWindow = Window & {
  dataLayer?: Array<Record<string, unknown>>;
  gtag?: (command: string, eventName: string, params?: Record<string, unknown>) => void;
  __optikAstraEvents?: AnalyticsEventRecord[];
};

/**
 * Pelacak konversi ringan tanpa ketergantungan pihak ketiga.
 * Otomatis meneruskan ke dataLayer / GA4 gtag bila tersedia di produksi,
 * serta menyimpan ringkasan sesi pada window.__optikAstraEvents untuk audit QA.
 */
export function trackEvent(eventName: string, payload: AnalyticsPayload = {}): void {
  if (typeof window === 'undefined') return;
  const win = window as AnalyticsWindow;
  const path = window.location.pathname;

  const record: AnalyticsEventRecord = {
    event: eventName,
    timestamp: new Date().toISOString(),
    path,
    payload,
  };

  if (!Array.isArray(win.__optikAstraEvents)) {
    win.__optikAstraEvents = [];
  }
  win.__optikAstraEvents.push(record);
  if (win.__optikAstraEvents.length > 100) {
    win.__optikAstraEvents.shift();
  }

  if (Array.isArray(win.dataLayer)) {
    win.dataLayer.push({
      event: eventName,
      page_path: path,
      ...payload,
    });
  }

  if (typeof win.gtag === 'function') {
    win.gtag('event', eventName, {
      page_path: path,
      ...payload,
    });
  }
}
