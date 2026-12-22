export type FrameShape = 'bulat' | 'kotak' | 'aviator' | 'sunglasses';
export type FrameFit = 'narrow' | 'medium' | 'wide';
export type FaceShape = 'bulat' | 'oval' | 'kotak' | 'hati';

export interface StoreConfig {
  brandName: string;
  tagline: string;
  whatsappNumber: string; // Format internasional tanpa '+', misal '6281234567890'
  displayPhone: string;
  address: string;
  cityArea: string; // Untuk SEO lokal, misal 'Tangerang'
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  openingHours: {
    days: string;
    hours: string;
  }[];
  instagramHandle?: string;
}

export interface FrameColorVariant {
  id: string;
  name: string; // Misal: "Tortoiseshell", "Matte Black", "Champagne Gold"
  hex: string; // Kode warna swatch: "#4A3525"
  frontImage: string; // Path: "/images/frames/rayban-clubmaster-black-front.webp"
  angleImage: string; // Path: "/images/frames/rayban-clubmaster-black-angle.webp"
  detailImage?: string; // Opsional foto engsel / detail logo
  inStock: boolean;
}

export interface FrameDimensions {
  lensWidthMm: number; // Misal: 51
  bridgeMm: number; // Misal: 21
  templeMm: number; // Misal: 145
  weightGrams: number; // Misal: 18
}

export interface FrameProduct {
  id: string;
  slug: string; // Unik, URL-friendly: "rayban-rx5154-clubmaster"
  brand: string; // Multi-brand: "Ray-Ban", "Oakley", "Levi's", "New Balance"
  modelName: string; // "Clubmaster Optics"
  shape: FrameShape;
  badge?: string; // Maksimal 1 badge pendek: "Best Seller" | "Titanium" | "Ringan 14g"
  basePrice: number; // Harga frame saja dalam Rupiah (integer), misal 1450000
  material: string; // Misal: "Italian Acetate & Metal"
  hingeType: string; // Misal: "Spring Hinge" | "Standard 5-Barrel"
  fit: FrameFit;
  recommendedFaces: FaceShape[];
  shortDescription: string; // 1-2 kalimat editorial elegan
  dimensions: FrameDimensions;
  variants: FrameColorVariant[];
  featuredOrder: number; // Urutan tampil di homepage (1-9)
}

export interface LensPackage {
  id: string;
  name: string; // Misal: "Lensa Blueray / Blue Light"
  shortTag: string; // Misal: "Paling Populer"
  addonPrice: number; // 0 untuk "Frame Saja", 150000 untuk Standar, dst.
  summary: string; // Deskripsi 1 baris untuk Radio Card PDP
  idealFor: string; // Target pemakai: "Pekerja layar & mahasiswa"
  features: string[]; // 3-4 poin keunggulan untuk halaman /lensa-dan-layanan
  prescriptionLimit?: string; // Misal: "Spheris s/d -6.00, Silinder s/d -2.00"
  isDefault?: boolean;
}

export interface BrandPartner {
  name: string;
  category: 'frame' | 'lens';
  logoSvgPath: string;
}

export interface Testimonial {
  id: string;
  customerName: string;
  rating: 5 | 4;
  serviceTag: string; // Misal: "Frame + Lensa Photochromic"
  quote: string;
  source: 'Google Maps' | 'Pelanggan Gerai';
}

export interface FaceShapeGuideItem {
  shape: FaceShape;
  label: string;
  characteristic: string;
  recommendedFrameShapes: FrameShape[];
  recommendedLabels: string[];
  stylingTip: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: 'lensa' | 'resep' | 'layanan' | 'garansi';
}

export type BookingSession =
  | 'Pagi 09:00-12:00'
  | 'Siang 12:00-15:00'
  | 'Sore 15:00-19:00';

export type BookingPurpose =
  | 'Cek Mata & Cari Frame'
  | 'Ganti Lensa Frame Lama'
  | 'Servis / Stel Kacamata Gratis';

export interface BookingRequest {
  customerName: string;
  preferredDate: string;
  session: BookingSession;
  purpose: BookingPurpose;
  notes?: string;
}

export interface ProductOrderParams {
  frame: FrameProduct;
  variant: FrameColorVariant;
  lensPackage: LensPackage;
}

export interface TryInStoreParams {
  frame: FrameProduct;
  variant: FrameColorVariant;
  lensPackage?: LensPackage;
}
