export type FrameShape = 'bulat' | 'kotak' | 'aviator' | 'sunglasses';
export type FrameFit = 'narrow' | 'medium' | 'wide';
export type FaceShape = 'bulat' | 'oval' | 'kotak' | 'hati';
export type PriceTier = 'ekonomis' | 'menengah' | 'premium';

export interface StoreBranch {
  id: string;
  name: string;
  shortLabel: string;
  cityArea: string;
  isPrimary?: boolean;
  address: string;
  displayPhone?: string;
  hoursLabel: string;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
  landmarkNote?: string;
}

export interface StoreConfig {
  brandName: string;
  tagline: string;
  whatsappNumber: string;
  displayPhone: string;
  address: string;
  cityArea: string;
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
  name: string;
  hex: string;
  frontImage: string;
  angleImage: string;
  detailImage?: string;
  inStock: boolean;
}

export interface FrameDimensions {
  lensWidthMm: number;
  bridgeMm: number;
  templeMm: number;
  weightGrams: number;
}

export interface FrameProduct {
  id: string;
  slug: string;
  brand: string;
  modelName: string;
  shape: FrameShape;
  badge?: string;
  basePrice: number;
  material: string;
  hingeType: string;
  fit: FrameFit;
  recommendedFaces: FaceShape[];
  shortDescription: string;
  dimensions: FrameDimensions;
  variants: FrameColorVariant[];
  featuredOrder: number;
}

export interface LensPackage {
  id: string;
  name: string;
  shortTag: string;
  addonPrice: number;
  summary: string;
  idealFor: string;
  features: string[];
  prescriptionLimit?: string;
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
  serviceTag: string;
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

export type ContactLensCategory = 'harian' | 'bulanan' | 'warna' | 'cairan';

export interface ContactLensProduct {
  id: string;
  brand: string;
  name: string;
  category: ContactLensCategory;
  durationLabel: string;
  packContent: string;
  waterContent: string;
  price: number;
  powerRange: string;
  summary: string;
  highlights: string[];
  image: string;
  badge?: string;
}

export interface OpticalGuideArticle {
  slug: string;
  category: string;
  publishedDate: string;
  readTimeMinutes: number;
  title: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  sections: {
    heading: string;
    paragraphs: string[];
    bullets?: string[];
  }[];
  relatedCtaLabel: string;
  relatedCtaHref: string;
}

export type BookingSession =
  | 'Pagi 09:00-12:00'
  | 'Siang 12:00-15:00'
  | 'Sore 15:00-19:00';

export type BookingPurpose =
  | 'Cek Mata & Cari Frame'
  | 'Ganti Lensa Frame Lama'
  | 'Servis / Stel Kacamata Gratis'
  | 'Konsultasi Lensa Progresif / Softlens';

export interface BookingRequest {
  customerName: string;
  branchName?: string;
  preferredDate: string;
  session: BookingSession;
  purpose: BookingPurpose;
  notes?: string;
}

export interface ProductOrderParams {
  frame: FrameProduct;
  variant: FrameColorVariant;
  lensPackage: LensPackage;
  prescriptionNote?: string;
}

export interface TryInStoreParams {
  frame: FrameProduct;
  variant: FrameColorVariant;
  lensPackage?: LensPackage;
}
