import type { FrameDimensions } from '../types/optical';

const idrFormatter = new Intl.NumberFormat('id-ID', {
  style: 'currency',
  currency: 'IDR',
  minimumFractionDigits: 0,
  maximumFractionDigits: 0,
});

/**
 * Memformat angka ke format Rupiah bersih tanpa ",00" dan tanpa spasi ekstra.
 * Contoh: 450000 -> "Rp450.000", 0 -> "Rp0", -150000 -> "-Rp150.000".
 */
export function formatRupiah(amount: number): string {
  const safeAmount = Number.isFinite(amount) ? Math.round(amount) : 0;
  const formatted = idrFormatter.format(Math.abs(safeAmount)).replace(/Rp\s+/u, 'Rp');
  return safeAmount < 0 ? `-${formatted}` : formatted;
}

/**
 * Memformat biaya tambahan paket lensa untuk label kartu radio.
 * Contoh: 0 -> "+Rp0", 150000 -> "+Rp150.000".
 */
export function formatAddonRupiah(addonPrice: number): string {
  const safeAddon = Number.isFinite(addonPrice) ? Math.max(0, Math.round(addonPrice)) : 0;
  return `+${formatRupiah(safeAddon)}`;
}

/**
 * Memformat dimensi frame standar optik (Lebar Lensa □ Bridge — Panjang Gagang).
 * Contoh: "51 □ 21 — 145 mm".
 */
export function formatDimensions(dimensions: FrameDimensions): string {
  return `${dimensions.lensWidthMm} □ ${dimensions.bridgeMm} — ${dimensions.templeMm} mm`;
}
