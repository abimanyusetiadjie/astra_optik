import type { FrameProduct, FrameShape } from '../types/optical';

export const curatedFrames: FrameProduct[] = [
  {
    id: 'frame-moscot-lemtosh',
    slug: 'moscot-lemtosh-optical',
    brand: 'Moscot',
    modelName: 'Lemtosh Optical',
    shape: 'bulat',
    badge: 'Best Seller',
    basePrice: 1850000,
    material: 'Italian Cellulose Acetate',
    hingeType: '5-Barrel Rivet Hinge',
    fit: 'medium',
    recommendedFaces: ['kotak', 'oval', 'hati'],
    shortDescription:
      'Siluet bulat klasik dengan jembatan lubang kunci ikonik dan rivet berlian yang memberi karakter hangat untuk pemakaian harian maupun formal.',
    dimensions: {
      lensWidthMm: 46,
      bridgeMm: 24,
      templeMm: 145,
      weightGrams: 22,
    },
    variants: [
      {
        id: 'tortoise',
        name: 'Tortoiseshell',
        hex: '#5B3A24',
        frontImage: '/images/frames/moscot-lemtosh-optical-tortoise-front.webp',
        angleImage: '/images/frames/moscot-lemtosh-optical-tortoise-angle.webp',
        detailImage: '/images/frames/moscot-lemtosh-optical-tortoise-detail.webp',
        inStock: true,
      },
      {
        id: 'black',
        name: 'Gloss Black',
        hex: '#1C1B1A',
        frontImage: '/images/frames/moscot-lemtosh-optical-black-front.webp',
        angleImage: '/images/frames/moscot-lemtosh-optical-black-angle.webp',
        detailImage: '/images/frames/moscot-lemtosh-optical-black-detail.webp',
        inStock: true,
      },
      {
        id: 'sage',
        name: 'Sage Crystal',
        hex: '#7E8C7D',
        frontImage: '/images/frames/moscot-lemtosh-optical-sage-front.webp',
        angleImage: '/images/frames/moscot-lemtosh-optical-sage-angle.webp',
        detailImage: '/images/frames/moscot-lemtosh-optical-sage-detail.webp',
        inStock: true,
      },
    ],
    featuredOrder: 3,
  },
  {
    id: 'frame-rayban-clubmaster',
    slug: 'rayban-rx5154-clubmaster',
    brand: 'Ray-Ban',
    modelName: 'Clubmaster Optics RX5154',
    shape: 'kotak',
    badge: 'Ikonik',
    basePrice: 1950000,
    material: 'Acetate & Brushed Metal',
    hingeType: 'Standard 5-Barrel',
    fit: 'medium',
    recommendedFaces: ['bulat', 'oval', 'hati'],
    shortDescription:
      'Desain browline tak lekang waktu yang memadukan garis atas acetate tegas dengan bingkai metal ramping dan nosepad silikon yang dapat disetel.',
    dimensions: {
      lensWidthMm: 51,
      bridgeMm: 21,
      templeMm: 145,
      weightGrams: 21,
    },
    variants: [
      {
        id: 'black-gold',
        name: 'Ebony & Gold',
        hex: '#1E1C1A',
        frontImage: '/images/frames/rayban-rx5154-clubmaster-black-gold-front.webp',
        angleImage: '/images/frames/rayban-rx5154-clubmaster-black-gold-angle.webp',
        detailImage: '/images/frames/rayban-rx5154-clubmaster-black-gold-detail.webp',
        inStock: true,
      },
      {
        id: 'havana-gold',
        name: 'Mock Tortoise & Gold',
        hex: '#63412B',
        frontImage: '/images/frames/rayban-rx5154-clubmaster-havana-gold-front.webp',
        angleImage: '/images/frames/rayban-rx5154-clubmaster-havana-gold-angle.webp',
        detailImage: '/images/frames/rayban-rx5154-clubmaster-havana-gold-detail.webp',
        inStock: true,
      },
      {
        id: 'black-silver',
        name: 'Matte Black & Silver',
        hex: '#3A3A38',
        frontImage: '/images/frames/rayban-rx5154-clubmaster-black-silver-front.webp',
        angleImage: '/images/frames/rayban-rx5154-clubmaster-black-silver-angle.webp',
        detailImage: '/images/frames/rayban-rx5154-clubmaster-black-silver-detail.webp',
        inStock: true,
      },
    ],
    featuredOrder: 5,
  },
  {
    id: 'frame-nb-ultralight',
    slug: 'new-balance-nb09284-ultralight',
    brand: 'New Balance',
    modelName: 'NB09284 Ultra-Light',
    shape: 'kotak',
    badge: 'Ringan 14g',
    basePrice: 890000,
    material: 'Ultem & Elasto-Rubber Temple',
    hingeType: 'Flexible Spring Hinge',
    fit: 'wide',
    recommendedFaces: ['bulat', 'oval'],
    shortDescription:
      'Bingkai persegi ultra-ringan dengan ujung gagang anti-selip yang dirancang khusus untuk kenyamanan seharian di depan layar maupun mobilitas aktif.',
    dimensions: {
      lensWidthMm: 54,
      bridgeMm: 17,
      templeMm: 145,
      weightGrams: 14,
    },
    variants: [
      {
        id: 'deep-navy',
        name: 'Deep Navy',
        hex: '#253449',
        frontImage: '/images/frames/new-balance-nb09284-ultralight-deep-navy-front.webp',
        angleImage: '/images/frames/new-balance-nb09284-ultralight-deep-navy-angle.webp',
        detailImage: '/images/frames/new-balance-nb09284-ultralight-deep-navy-detail.webp',
        inStock: true,
      },
      {
        id: 'matte-charcoal',
        name: 'Matte Charcoal',
        hex: '#2B2D2F',
        frontImage: '/images/frames/new-balance-nb09284-ultralight-matte-charcoal-front.webp',
        angleImage: '/images/frames/new-balance-nb09284-ultralight-matte-charcoal-angle.webp',
        detailImage: '/images/frames/new-balance-nb09284-ultralight-matte-charcoal-detail.webp',
        inStock: true,
      },
      {
        id: 'smoke-grey',
        name: 'Smoke Translucent',
        hex: '#8D9399',
        frontImage: '/images/frames/new-balance-nb09284-ultralight-smoke-grey-front.webp',
        angleImage: '/images/frames/new-balance-nb09284-ultralight-smoke-grey-angle.webp',
        detailImage: '/images/frames/new-balance-nb09284-ultralight-smoke-grey-detail.webp',
        inStock: true,
      },
    ],
    featuredOrder: 6,
  },
  {
    id: 'frame-boss-titanium',
    slug: 'boss-1458-titanium',
    brand: 'BOSS',
    modelName: 'Boss 1458 Beta-Titanium',
    shape: 'aviator',
    badge: 'Titanium',
    basePrice: 2450000,
    material: 'Japanese Beta-Titanium',
    hingeType: 'Integrated Flex Hinge',
    fit: 'wide',
    recommendedFaces: ['kotak', 'oval', 'hati'],
    shortDescription:
      'Siluet navigator double-bridge berbahan beta-titanium Jepang yang hipoalergenik, sangat ringan di batang hidung, dan memancarkan kesan eksekutif modern.',
    dimensions: {
      lensWidthMm: 55,
      bridgeMm: 16,
      templeMm: 145,
      weightGrams: 13,
    },
    variants: [
      {
        id: 'champagne-gold',
        name: 'Champagne Gold',
        hex: '#B79A6B',
        frontImage: '/images/frames/boss-1458-titanium-champagne-gold-front.webp',
        angleImage: '/images/frames/boss-1458-titanium-champagne-gold-angle.webp',
        detailImage: '/images/frames/boss-1458-titanium-champagne-gold-detail.webp',
        inStock: true,
      },
      {
        id: 'satin-gunmetal',
        name: 'Satin Gunmetal',
        hex: '#4F5459',
        frontImage: '/images/frames/boss-1458-titanium-satin-gunmetal-front.webp',
        angleImage: '/images/frames/boss-1458-titanium-satin-gunmetal-angle.webp',
        detailImage: '/images/frames/boss-1458-titanium-satin-gunmetal-detail.webp',
        inStock: true,
      },
    ],
    featuredOrder: 7,
  },
  {
    id: 'frame-levis-heritage',
    slug: 'levis-lv5016-heritage-round',
    brand: "Levi's",
    modelName: 'LV 5016 Heritage Round',
    shape: 'bulat',
    basePrice: 1150000,
    material: 'Stainless Steel & Eco-Acetate Tips',
    hingeType: 'Spring Hinge',
    fit: 'narrow',
    recommendedFaces: ['kotak', 'hati', 'oval'],
    shortDescription:
      'Bingkai bulat ramping dengan profil metal halus yang proporsional untuk wajah sempit hingga sedang, mudah dipadukan dengan berbagai gaya kasual.',
    dimensions: {
      lensWidthMm: 48,
      bridgeMm: 20,
      templeMm: 142,
      weightGrams: 15,
    },
    variants: [
      {
        id: 'antique-bronze',
        name: 'Antique Bronze',
        hex: '#7D5E3F',
        frontImage: '/images/frames/levis-lv5016-heritage-round-antique-bronze-front.webp',
        angleImage: '/images/frames/levis-lv5016-heritage-round-antique-bronze-angle.webp',
        detailImage: '/images/frames/levis-lv5016-heritage-round-antique-bronze-detail.webp',
        inStock: true,
      },
      {
        id: 'matte-black',
        name: 'Matte Black',
        hex: '#222120',
        frontImage: '/images/frames/levis-lv5016-heritage-round-matte-black-front.webp',
        angleImage: '/images/frames/levis-lv5016-heritage-round-matte-black-angle.webp',
        detailImage: '/images/frames/levis-lv5016-heritage-round-matte-black-detail.webp',
        inStock: true,
      },
      {
        id: 'soft-rose-gold',
        name: 'Soft Rose Gold',
        hex: '#C49A87',
        frontImage: '/images/frames/levis-lv5016-heritage-round-soft-rose-gold-front.webp',
        angleImage: '/images/frames/levis-lv5016-heritage-round-soft-rose-gold-angle.webp',
        detailImage: '/images/frames/levis-lv5016-heritage-round-soft-rose-gold-detail.webp',
        inStock: false,
      },
    ],
    featuredOrder: 8,
  },
  {
    id: 'frame-oakley-holbrook',
    slug: 'oakley-oo9102-holbrook-sun',
    brand: 'Oakley',
    modelName: 'Holbrook Polarized OO9102',
    shape: 'sunglasses',
    badge: 'Polarized',
    basePrice: 2150000,
    material: 'O-Matter Lightweight Polymer',
    hingeType: 'Three-Point Fit Hinge',
    fit: 'wide',
    recommendedFaces: ['bulat', 'oval', 'hati'],
    shortDescription:
      'Kacamata hitam berdesain klasik dengan lensa polarized peredam silau jalan raya dan dukungan pemasangan lensa resep minus berwarna di gerai.',
    dimensions: {
      lensWidthMm: 57,
      bridgeMm: 18,
      templeMm: 137,
      weightGrams: 27,
    },
    variants: [
      {
        id: 'matte-black-prizm',
        name: 'Matte Black / Prizm Grey',
        hex: '#1F2022',
        frontImage: '/images/frames/oakley-oo9102-holbrook-sun-matte-black-prizm-front.webp',
        angleImage: '/images/frames/oakley-oo9102-holbrook-sun-matte-black-prizm-angle.webp',
        detailImage: '/images/frames/oakley-oo9102-holbrook-sun-matte-black-prizm-detail.webp',
        inStock: true,
      },
      {
        id: 'matte-tortoise-bronze',
        name: 'Matte Tortoise / Warm Bronze',
        hex: '#5C402A',
        frontImage: '/images/frames/oakley-oo9102-holbrook-sun-matte-tortoise-bronze-front.webp',
        angleImage: '/images/frames/oakley-oo9102-holbrook-sun-matte-tortoise-bronze-angle.webp',
        detailImage: '/images/frames/oakley-oo9102-holbrook-sun-matte-tortoise-bronze-detail.webp',
        inStock: true,
      },
    ],
    featuredOrder: 9,
  },
  {
    id: 'frame-astra-kuro-square',
    slug: 'astra-essentials-kuro-square',
    brand: 'Astra Essentials',
    modelName: 'NM GRY 1032 Everyday Square',
    shape: 'kotak',
    badge: 'Mulai Rp250rb',
    basePrice: 250000,
    material: 'Lightweight TR-90 Acetate Blend',
    hingeType: 'Flexible Spring Hinge',
    fit: 'medium',
    recommendedFaces: ['bulat', 'oval'],
    shortDescription:
      'Bingkai harian favorit yang ringan dengan garis persegi bersih — sudah termasuk lensa standar CRMC gratis (+Rp0) dan siap dipakai kerja maupun kuliah.',
    dimensions: {
      lensWidthMm: 52,
      bridgeMm: 18,
      templeMm: 142,
      weightGrams: 16,
    },
    variants: [
      {
        id: 'jet-black',
        name: 'Matte Jet Black',
        hex: '#1F1F1F',
        frontImage: '/images/frames/new-balance-nb09284-ultralight-matte-charcoal-front.webp',
        angleImage: '/images/frames/new-balance-nb09284-ultralight-matte-charcoal-angle.webp',
        detailImage: '/images/frames/new-balance-nb09284-ultralight-matte-charcoal-detail.webp',
        inStock: true,
      },
      {
        id: 'midnight-navy',
        name: 'Midnight Navy',
        hex: '#223247',
        frontImage: '/images/frames/new-balance-nb09284-ultralight-deep-navy-front.webp',
        angleImage: '/images/frames/new-balance-nb09284-ultralight-deep-navy-angle.webp',
        detailImage: '/images/frames/new-balance-nb09284-ultralight-deep-navy-detail.webp',
        inStock: true,
      },
    ],
    featuredOrder: 1,
  },
  {
    id: 'frame-astra-sora-round',
    slug: 'astra-essentials-sora-round',
    brand: 'Astra Essentials',
    modelName: 'Sora Slim Metal Round',
    shape: 'bulat',
    badge: 'Ringan 13g',
    basePrice: 320000,
    material: 'Stainless Steel & Silicone Nosepad',
    hingeType: 'Precision Screw Hinge',
    fit: 'narrow',
    recommendedFaces: ['kotak', 'hati', 'oval'],
    shortDescription:
      'Bingkai metal bulat super ramping khusus wajah tirus hingga sedang dengan nosepad empuk anti-melorot untuk tampilan bersih sehari-hari.',
    dimensions: {
      lensWidthMm: 47,
      bridgeMm: 20,
      templeMm: 140,
      weightGrams: 13,
    },
    variants: [
      {
        id: 'rose-gold',
        name: 'Soft Rose Gold',
        hex: '#C49A87',
        frontImage: '/images/frames/levis-lv5016-heritage-round-soft-rose-gold-front.webp',
        angleImage: '/images/frames/levis-lv5016-heritage-round-soft-rose-gold-angle.webp',
        detailImage: '/images/frames/levis-lv5016-heritage-round-soft-rose-gold-detail.webp',
        inStock: true,
      },
      {
        id: 'matte-black',
        name: 'Satin Black',
        hex: '#222120',
        frontImage: '/images/frames/levis-lv5016-heritage-round-matte-black-front.webp',
        angleImage: '/images/frames/levis-lv5016-heritage-round-matte-black-angle.webp',
        detailImage: '/images/frames/levis-lv5016-heritage-round-matte-black-detail.webp',
        inStock: true,
      },
    ],
    featuredOrder: 4,
  },
  {
    id: 'frame-astra-air-neo',
    slug: 'astra-air-neo-wellington',
    brand: 'Astra Air',
    modelName: 'Neo Ultem Wellington 12g',
    shape: 'kotak',
    badge: 'Air 12g',
    basePrice: 390000,
    material: 'Ultem Aerospace Resin',
    hingeType: 'Flex Memory Hinge',
    fit: 'medium',
    recommendedFaces: ['bulat', 'oval', 'hati'],
    shortDescription:
      'Seri super ringan 12 gram berbahan Ultem elastis yang tahan tekuk ringan — sangat nyaman untuk pemakaian 10+ jam dan ideal untuk minus menengah.',
    dimensions: {
      lensWidthMm: 51,
      bridgeMm: 18,
      templeMm: 144,
      weightGrams: 12,
    },
    variants: [
      {
        id: 'smoke-crystal',
        name: 'Smoke Translucent',
        hex: '#8D9399',
        frontImage: '/images/frames/new-balance-nb09284-ultralight-smoke-grey-front.webp',
        angleImage: '/images/frames/new-balance-nb09284-ultralight-smoke-grey-angle.webp',
        detailImage: '/images/frames/new-balance-nb09284-ultralight-smoke-grey-detail.webp',
        inStock: true,
      },
      {
        id: 'ebony-black',
        name: 'Matte Ebony',
        hex: '#1E1C1A',
        frontImage: '/images/frames/rayban-rx5154-clubmaster-black-silver-front.webp',
        angleImage: '/images/frames/rayban-rx5154-clubmaster-black-silver-angle.webp',
        detailImage: '/images/frames/rayban-rx5154-clubmaster-black-silver-detail.webp',
        inStock: true,
      },
    ],
    featuredOrder: 2,
  },
  {
    id: 'frame-astra-sun-bali',
    slug: 'astra-sun-bali-wayfarer',
    brand: 'Astra Sun',
    modelName: 'Bali UV400 Polarized',
    shape: 'sunglasses',
    badge: 'Polarized',
    basePrice: 350000,
    material: 'Bio-Acetate & Polarized TAC Lens',
    hingeType: 'Standard 5-Barrel',
    fit: 'medium',
    recommendedFaces: ['bulat', 'oval', 'kotak'],
    shortDescription:
      'Kacamata hitam polarized bernuansa hangat untuk berkendara dan liburan akhir pekan — meredam pantulan aspal sekaligus dapat di-upgrade ke lensa minus berwarna.',
    dimensions: {
      lensWidthMm: 54,
      bridgeMm: 19,
      templeMm: 142,
      weightGrams: 24,
    },
    variants: [
      {
        id: 'warm-tortoise',
        name: 'Warm Tortoise / Bronze',
        hex: '#5C402A',
        frontImage: '/images/frames/oakley-oo9102-holbrook-sun-matte-tortoise-bronze-front.webp',
        angleImage: '/images/frames/oakley-oo9102-holbrook-sun-matte-tortoise-bronze-angle.webp',
        detailImage: '/images/frames/oakley-oo9102-holbrook-sun-matte-tortoise-bronze-detail.webp',
        inStock: true,
      },
      {
        id: 'onyx-grey',
        name: 'Onyx Black / Smoke',
        hex: '#1F2022',
        frontImage: '/images/frames/oakley-oo9102-holbrook-sun-matte-black-prizm-front.webp',
        angleImage: '/images/frames/oakley-oo9102-holbrook-sun-matte-black-prizm-angle.webp',
        detailImage: '/images/frames/oakley-oo9102-holbrook-sun-matte-black-prizm-detail.webp',
        inStock: true,
      },
    ],
    featuredOrder: 10,
  },
  {
    id: 'frame-nike-7090-flex',
    slug: 'nike-7090-flex-active',
    brand: 'Nike',
    modelName: '7090 Flex Active Optics',
    shape: 'kotak',
    badge: 'Aktif 15g',
    basePrice: 1290000,
    material: 'Lightweight Nylon & Rubber Grip',
    hingeType: 'Ventilated Flex Hinge',
    fit: 'wide',
    recommendedFaces: ['bulat', 'oval'],
    shortDescription:
      'Rangka sporty ergonomis dengan bantalan hidung berventilasi dan grip pelipis anti-geser untuk gaya hidup aktif dari kantor hingga perjalanan.',
    dimensions: {
      lensWidthMm: 55,
      bridgeMm: 17,
      templeMm: 145,
      weightGrams: 15,
    },
    variants: [
      {
        id: 'deep-navy',
        name: 'Obsidian Navy',
        hex: '#253449',
        frontImage: '/images/frames/new-balance-nb09284-ultralight-deep-navy-front.webp',
        angleImage: '/images/frames/new-balance-nb09284-ultralight-deep-navy-angle.webp',
        detailImage: '/images/frames/new-balance-nb09284-ultralight-deep-navy-detail.webp',
        inStock: true,
      },
      {
        id: 'matte-charcoal',
        name: 'Anthracite Black',
        hex: '#2B2D2F',
        frontImage: '/images/frames/new-balance-nb09284-ultralight-matte-charcoal-front.webp',
        angleImage: '/images/frames/new-balance-nb09284-ultralight-matte-charcoal-angle.webp',
        detailImage: '/images/frames/new-balance-nb09284-ultralight-matte-charcoal-detail.webp',
        inStock: true,
      },
    ],
    featuredOrder: 11,
  },
  {
    id: 'frame-rayban-aviator-sun',
    slug: 'rayban-rb3025-aviator-sun',
    brand: 'Ray-Ban',
    modelName: 'Aviator Classic Polarized RB3025',
    shape: 'sunglasses',
    badge: 'Ikonik',
    basePrice: 2250000,
    material: 'Brushed Metal & Polarized G-15',
    hingeType: 'Precision Barrel Hinge',
    fit: 'wide',
    recommendedFaces: ['kotak', 'oval', 'hati'],
    shortDescription:
      'Kacamata hitam pilot legendaris dengan bingkai metal ramping dan lensa polarized pelindung UV 400 penuh untuk kenyamanan mengemudi siang hari.',
    dimensions: {
      lensWidthMm: 58,
      bridgeMm: 14,
      templeMm: 135,
      weightGrams: 23,
    },
    variants: [
      {
        id: 'arista-gold',
        name: 'Arista Gold / Green G-15',
        hex: '#B79A6B',
        frontImage: '/images/categories/cat-sunglasses.webp',
        angleImage: '/images/frames/oakley-oo9102-holbrook-sun-matte-tortoise-bronze-angle.webp',
        detailImage: '/images/frames/oakley-oo9102-holbrook-sun-matte-tortoise-bronze-detail.webp',
        inStock: true,
      },
      {
        id: 'gunmetal-grey',
        name: 'Gunmetal / Polarized Grey',
        hex: '#4F5459',
        frontImage: '/images/frames/oakley-oo9102-holbrook-sun-matte-black-prizm-front.webp',
        angleImage: '/images/frames/oakley-oo9102-holbrook-sun-matte-black-prizm-angle.webp',
        detailImage: '/images/frames/oakley-oo9102-holbrook-sun-matte-black-prizm-detail.webp',
        inStock: true,
      },
    ],
    featuredOrder: 12,
  },
  {
    id: 'frame-ea-1129-executive',
    slug: 'emporio-armani-ea1129-slim',
    brand: 'Emporio Armani',
    modelName: 'EA 1129 Executive Titanium',
    shape: 'aviator',
    badge: 'Titanium',
    basePrice: 1790000,
    material: 'Lightweight Titanium Alloy',
    hingeType: 'Integrated Flex Hinge',
    fit: 'medium',
    recommendedFaces: ['kotak', 'oval', 'hati'],
    shortDescription:
      'Profil metal tipis bernuansa eksekutif Italia dengan bobot 14 gram, ideal dipadukan dengan lensa progresif digital maupun Blueray harian.',
    dimensions: {
      lensWidthMm: 53,
      bridgeMm: 17,
      templeMm: 145,
      weightGrams: 14,
    },
    variants: [
      {
        id: 'satin-gunmetal',
        name: 'Brushed Gunmetal',
        hex: '#4F5459',
        frontImage: '/images/frames/boss-1458-titanium-satin-gunmetal-front.webp',
        angleImage: '/images/frames/boss-1458-titanium-satin-gunmetal-angle.webp',
        detailImage: '/images/frames/boss-1458-titanium-satin-gunmetal-detail.webp',
        inStock: true,
      },
      {
        id: 'champagne-gold',
        name: 'Warm Matte Gold',
        hex: '#B79A6B',
        frontImage: '/images/frames/boss-1458-titanium-champagne-gold-front.webp',
        angleImage: '/images/frames/boss-1458-titanium-champagne-gold-angle.webp',
        detailImage: '/images/frames/boss-1458-titanium-champagne-gold-detail.webp',
        inStock: true,
      },
    ],
    featuredOrder: 13,
  },
  {
    id: 'frame-persol-po3007v',
    slug: 'persol-po3007v-classic',
    brand: 'Persol',
    modelName: 'PO3007V Heritage Panto',
    shape: 'bulat',
    badge: 'Handcrafted',
    basePrice: 2650000,
    material: 'Italian Cellulose Acetate',
    hingeType: 'Meflecto Flexible Stem',
    fit: 'medium',
    recommendedFaces: ['kotak', 'oval', 'hati'],
    shortDescription:
      'Siluet panto klasik buatan Italia dengan gagang fleksibel Meflecto yang meredam tekanan di sisi kepala untuk pemakaian jangka panjang.',
    dimensions: {
      lensWidthMm: 50,
      bridgeMm: 19,
      templeMm: 145,
      weightGrams: 23,
    },
    variants: [
      {
        id: 'havana-classic',
        name: 'Classic Havana',
        hex: '#63412B',
        frontImage: '/images/frames/rayban-rx5154-clubmaster-havana-gold-front.webp',
        angleImage: '/images/frames/rayban-rx5154-clubmaster-havana-gold-angle.webp',
        detailImage: '/images/frames/rayban-rx5154-clubmaster-havana-gold-detail.webp',
        inStock: true,
      },
      {
        id: 'gloss-black',
        name: 'Nero Black',
        hex: '#1C1B1A',
        frontImage: '/images/frames/moscot-lemtosh-optical-black-front.webp',
        angleImage: '/images/frames/moscot-lemtosh-optical-black-angle.webp',
        detailImage: '/images/frames/moscot-lemtosh-optical-black-detail.webp',
        inStock: true,
      },
    ],
    featuredOrder: 14,
  },
];

export const sortedCuratedFrames: FrameProduct[] = [...curatedFrames].sort(
  (a, b) => a.featuredOrder - b.featuredOrder
);

export const opticalEyeglasses: FrameProduct[] = sortedCuratedFrames.filter(
  (frame) => frame.shape !== 'sunglasses'
);

export const sunglassesCollection: FrameProduct[] = sortedCuratedFrames.filter(
  (frame) => frame.shape === 'sunglasses'
);

export function getFrameBySlug(slug: string): FrameProduct | undefined {
  return curatedFrames.find((frame) => frame.slug === slug);
}

export function getFramesByShape(shape: FrameShape): FrameProduct[] {
  return sortedCuratedFrames.filter((frame) => frame.shape === shape);
}

export function getRelatedFrames(currentSlug: string, limit = 3): FrameProduct[] {
  const current = getFrameBySlug(currentSlug);
  const others = sortedCuratedFrames.filter((frame) => frame.slug !== currentSlug);
  if (!current) return others.slice(0, limit);
  const sameShape = others.filter((f) => f.shape === current.shape);
  const differentShape = others.filter((f) => f.shape !== current.shape);
  return [...sameShape, ...differentShape].slice(0, limit);
}

export function getUniqueBrands(): { name: string; count: number; sampleFrame: FrameProduct }[] {
  const map = new Map<string, { name: string; count: number; sampleFrame: FrameProduct }>();
  for (const frame of sortedCuratedFrames) {
    const existing = map.get(frame.brand);
    if (existing) {
      existing.count += 1;
    } else {
      map.set(frame.brand, { name: frame.brand, count: 1, sampleFrame: frame });
    }
  }
  return Array.from(map.values());
}
