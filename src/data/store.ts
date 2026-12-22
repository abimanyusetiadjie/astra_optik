import type { StoreConfig } from '../types/optical';

export const storeConfig: StoreConfig = {
  brandName: 'Optik Lensa Karya',
  tagline: 'Butik Optik Lokal Multi-Brand — Pemeriksaan Presisi, Harga Lensa Transparan',
  whatsappNumber: '6281234567890',
  displayPhone: '0812-3456-7890',
  address:
    'Ruko Boulevard Gading Serpong Blok BA-2 No. 18, Kelapa Dua, Tangerang, Banten 15810',
  cityArea: 'Tangerang',
  googleMapsUrl: 'https://maps.google.com/?q=-6.2415,106.6290',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=-6.2415,106.6290&hl=id&z=16&output=embed',
  coordinates: {
    lat: -6.2415,
    lng: 106.629,
  },
  openingHours: [
    {
      days: 'Senin – Sabtu',
      hours: '09.30 – 20.30 WIB',
    },
    {
      days: 'Minggu & Hari Libur',
      hours: '10.00 – 19.00 WIB',
    },
  ],
  instagramHandle: '@optiklensakarya',
};
