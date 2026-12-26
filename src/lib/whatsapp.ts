import { storeConfig } from '../data/store';
import type {
  BookingRequest,
  ContactLensProduct,
  FrameProduct,
  LensPackage,
  ProductOrderParams,
  TryInStoreParams,
} from '../types/optical';
import { formatRupiah } from './format';

function buildWhatsAppUrl(message: string): string {
  const normalizedPhone = storeConfig.whatsappNumber.replace(/\D/g, '');
  return `https://wa.me/${normalizedPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Tautan WhatsApp untuk memesan atau menanyakan stok & resep frame pilihan.
 */
export function buildProductOrderUrl({
  frame,
  variant,
  lensPackage,
  prescriptionNote,
}: ProductOrderParams): string {
  const estimatedTotal = frame.basePrice + lensPackage.addonPrice;
  const rxSuffix = prescriptionNote ? ` (${prescriptionNote})` : '';
  const message =
    `Halo ${storeConfig.brandName}, saya tertarik dengan frame ${frame.brand} ${frame.modelName} ` +
    `(Warna: ${variant.name}) dengan pilihan ${lensPackage.name}${rxSuffix} — Estimasi ${formatRupiah(estimatedTotal)}. ` +
    `Apakah stoknya tersedia?`;

  return buildWhatsAppUrl(message);
}

/**
 * Tautan WhatsApp untuk reservasi mencoba frame tertentu langsung di gerai.
 */
export function buildTryInStoreUrl({
  frame,
  variant,
  lensPackage,
}: TryInStoreParams): string {
  const lensLine = lensPackage
    ? ` serta berkonsultasi mengenai ${lensPackage.name}`
    : '';
  const message =
    `Halo ${storeConfig.brandName}, saya ingin menjadwalkan kunjungan ke gerai untuk mencoba langsung ` +
    `frame ${frame.brand} ${frame.modelName} (Warna: ${variant.name})${lensLine}. ` +
    `Apakah unitnya tersedia di etalase hari ini?`;

  return buildWhatsAppUrl(message);
}

/**
 * Tautan WhatsApp untuk mengirim beberapa frame favorit dari Daftar Coba di Gerai (Saved Try-On List).
 */
export function buildTryOnListUrl(frames: FrameProduct[]): string {
  const listLines = frames.map(
    (frame, idx) =>
      `${idx + 1}. ${frame.brand} ${frame.modelName} (${formatRupiah(frame.basePrice)})`
  );
  const message = [
    `Halo ${storeConfig.brandName}, saya ingin mencoba daftar frame berikut saat berkunjung ke gerai ${storeConfig.cityArea}:`,
    ...listLines,
    'Apakah seluruh model tersebut tersedia di etalase untuk dicoba sekaligus cek mata gratis?',
  ].join('\n');

  return buildWhatsAppUrl(message);
}

/**
 * Tautan WhatsApp untuk reservasi jadwal pemeriksaan mata / layanan gerai dari Booking Modal.
 */
export function buildBookingUrl({
  customerName,
  branchName,
  preferredDate,
  session,
  purpose,
  notes,
}: BookingRequest): string {
  const cleanName = customerName.trim() || 'Pelanggan';
  const cleanDate = preferredDate.trim() || 'Menyesuaikan jadwal tersedia';
  const cleanBranch = branchName?.trim();
  const lines = [
    `Halo ${storeConfig.brandName}, saya ingin reservasi kunjungan${cleanBranch ? ` di cabang ${cleanBranch}` : ` di gerai ${storeConfig.cityArea}`}:`,
    `- Nama: ${cleanName}`,
    ...(cleanBranch ? [`- Cabang Tujuan: ${cleanBranch}`] : []),
    `- Hari/Tanggal: ${cleanDate}`,
    `- Sesi Jam: ${session}`,
    `- Keperluan: ${purpose}`,
  ];

  const cleanNotes = notes?.trim();
  if (cleanNotes) {
    lines.push(`- Catatan: ${cleanNotes}`);
  }

  lines.push('Mohon konfirmasi ketersediaan jadwalnya. Terima kasih.');
  return buildWhatsAppUrl(lines.join('\n'));
}

/**
 * Tautan WhatsApp untuk layanan ganti lensa menggunakan frame lama pelanggan.
 */
export function buildLensReplaceUrl(lensPackage?: LensPackage): string {
  if (lensPackage && lensPackage.addonPrice > 0) {
    const message =
      `Halo ${storeConfig.brandName}, saya ingin mengganti lensa menggunakan frame kacamata lama saya ` +
      `dengan pilihan ${lensPackage.name} (mulai ${formatRupiah(lensPackage.addonPrice)}). ` +
      `Bagaimana prosedurnya dan apakah bisa cek mata sekalian di gerai?`;
    return buildWhatsAppUrl(message);
  }

  const message =
    `Halo ${storeConfig.brandName}, saya ingin berkonsultasi mengenai layanan ganti lensa ` +
    `menggunakan frame kacamata lama saya. Bisa dibantu informasi estimasi biaya dan waktu pengerjaannya?`;

  return buildWhatsAppUrl(message);
}

/**
 * Tautan WhatsApp untuk memesan atau konsultasi Softlens / Lensa Kontak.
 */
export function buildContactLensOrderUrl(item?: ContactLensProduct): string {
  if (item) {
    const message =
      `Halo ${storeConfig.brandName}, saya ingin menanyakan ketersediaan ukuran untuk ` +
      `${item.brand} ${item.name} (${item.packContent}, ${formatRupiah(item.price)}). Apakah stok tersedia di gerai ${storeConfig.cityArea}?`;
    return buildWhatsAppUrl(message);
  }

  const message =
    `Halo ${storeConfig.brandName}, saya ingin berkonsultasi pilihan softlens / lensa kontak ` +
    `yang nyaman sesuai ukuran mata saya di gerai ${storeConfig.cityArea}.`;

  return buildWhatsAppUrl(message);
}

/**
 * Tautan WhatsApp untuk konsultasi kirim foto resep atau klaim reimburse asuransi/kantor.
 */
export function buildPrescriptionConsultUrl(summary?: string): string {
  const detail = summary?.trim()
    ? ` Perkiraan ukuran saya: ${summary.trim()}.`
    : '';
  const message =
    `Halo ${storeConfig.brandName}, saya ingin mengirimkan foto resep mata untuk konsultasi pilihan lensa ` +
    `dan estimasi harga.${detail} Apakah bisa dibantu optometris?`;

  return buildWhatsAppUrl(message);
}

/**
 * Tautan WhatsApp untuk reservasi layanan Home / Office Try-On di area layanan gerai.
 */
export function buildHomeTryOnUrl(mode: 'home' | 'corporate' = 'home'): string {
  const serviceLabel =
    mode === 'corporate' ? 'Office / Corporate Try-On' : 'Home Try-On';
  const message =
    `Halo ${storeConfig.brandName}, saya tertarik menanyakan ketersediaan jadwal layanan ${serviceLabel} ` +
    `dan cek mata untuk area ${storeConfig.cityArea}. Bagaimana syarat dan jadwal yang tersedia?`;

  return buildWhatsAppUrl(message);
}

/**
 * Tautan WhatsApp untuk konsultasi umum dari Hero atau seksi lokasi.
 */
export function buildGeneralConsultUrl(topic?: string): string {
  const cleanTopic = topic?.trim();
  const message = cleanTopic
    ? `Halo ${storeConfig.brandName}, saya ingin berkonsultasi mengenai ${cleanTopic}. Apakah bisa dibantu?`
    : `Halo ${storeConfig.brandName}, saya ingin berkonsultasi seputar pilihan frame, paket lensa, dan jadwal cek mata di gerai ${storeConfig.cityArea}.`;

  return buildWhatsAppUrl(message);
}
