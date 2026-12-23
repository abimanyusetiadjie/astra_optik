import type { StoreBranch, StoreConfig } from '../types/optical';

export const storeConfig: StoreConfig = {
  brandName: 'Optik Astra',
  tagline: 'Kacamata Multi-Brand & Lensa Standar CRMC Gratis — Cabang Poris Indah & Jabodetabek',
  whatsappNumber: '6281234567890',
  displayPhone: '(021) 55744243',
  address:
    'Ruko Poris Indah Blok A1, Cipondoh Indah, Kec. Cipondoh, Kota Tangerang, Banten 15148',
  cityArea: 'Tangerang',
  googleMapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Optik+Astra+Poris+Indah+Blok+A1+Cipondoh+Tangerang',
  googleMapsEmbedUrl:
    'https://www.google.com/maps?q=Optik+Astra+Poris+Indah+Blok+A1+Cipondoh+Tangerang&hl=id&z=17&output=embed',
  coordinates: {
    lat: -6.1748,
    lng: 106.6873,
  },
  openingHours: [
    {
      days: 'Senin – Minggu (Setiap Hari)',
      hours: '10.00 – 21.00 WIB',
    },
  ],
};

export const storeBranches: StoreBranch[] = [
  {
    id: 'poris-indah',
    name: 'Optik Astra — Poris Indah',
    shortLabel: 'Poris Indah',
    cityArea: 'Tangerang',
    isPrimary: true,
    address:
      'Ruko Poris Indah Blok A1, RT.001/RW.006, Cipondoh Indah, Kec. Cipondoh, Kota Tangerang, Banten 15148',
    displayPhone: '(021) 55744243',
    hoursLabel: 'Senin – Minggu · 10.00 – 21.00 WIB',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Optik+Astra+Poris+Indah+Blok+A1+Cipondoh+Tangerang',
    googleMapsEmbedUrl:
      'https://www.google.com/maps?q=Optik+Astra+Poris+Indah+Blok+A1+Cipondoh+Tangerang&hl=id&z=17&output=embed',
    landmarkNote: 'Dekat gerbang perumahan Poris Indah & perbatasan Kalideres.',
  },
  {
    id: 'pondok-petir',
    name: 'Optik Astra — Pondok Petir',
    shortLabel: 'Pondok Petir',
    cityArea: 'Depok',
    address:
      'Jl. Raya Pd. Petir No. 05, Pondok Petir, Kec. Bojongsari, Kota Depok, Jawa Barat 16517',
    displayPhone: '0812-9383-3434',
    hoursLabel: 'Senin – Minggu · 10.00 – 21.00 WIB',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Optik+Astra+Depok+Jl+Raya+Pondok+Petir+No+5',
    googleMapsEmbedUrl:
      'https://www.google.com/maps?q=Optik+Astra+Depok+Jl+Raya+Pondok+Petir+No+5&hl=id&z=16&output=embed',
    landmarkNote: 'Akses strategis jalur Pamulang – Bojongsari Depok.',
  },
  {
    id: 'pgc-cililitan',
    name: 'Optik Astra — PGC Cililitan',
    shortLabel: 'PGC Cililitan',
    cityArea: 'Jakarta Timur',
    address:
      'Pusat Grosir Cililitan (PGC), Lt. Ground, Zona Kuning No. 122 & 126, Kramat Jati, Jakarta Timur 13640',
    hoursLabel: 'Senin – Minggu · 10.00 – 21.00 WIB',
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Optik+Astra+Pusat+Grosir+Cililitan+PGC+Jakarta+Timur',
    googleMapsEmbedUrl:
      'https://www.google.com/maps?q=Pusat+Grosir+Cililitan+Jakarta+Timur&hl=id&z=17&output=embed',
    landmarkNote: 'Lantai Ground Zona Kuning No. 122 & 126.',
  },
];
