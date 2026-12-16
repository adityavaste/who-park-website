// src/lib/config.ts
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://whopark.in';
const appUrl = process.env.NEXT_PUBLIC_APP_URL || 'https://app.whopark.in';

export const siteConfig = {
  name: 'WHO PARK',
  tagline: 'Park Smart. Stay Connected.',
  altTagline: 'One Scan. Instant Connection.',
  description:
    'Smart QR-code-based vehicle communication and parking assistance platform. Resolve blocked cars, open windows, and headlights left ON without sharing personal phone numbers.',
  siteUrl,
  appUrl,
  links: {
    login: `${appUrl}/login`,
    register: `${appUrl}/login`,
    dashboard: `${appUrl}/dashboard`,
    playStore:
      process.env.NEXT_PUBLIC_PLAY_STORE_URL || appUrl,
    stickerOrder:
      process.env.NEXT_PUBLIC_STICKER_ORDER_URL ||
      '/contact?subject=Order%20Windshield%20QR%20Sticker%20(COD)',
  },
  media: {
    youtubeDemoId: process.env.NEXT_PUBLIC_YOUTUBE_DEMO_ID || '',
  },
  highlights: {
    activeTags: process.env.NEXT_PUBLIC_ACTIVE_TAGS_LABEL || 'FREE',
    rating: process.env.NEXT_PUBLIC_RATING_LABEL || '5.0 ★',
  },
  contact: {
    email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || 'whoparkindia@gmail.com',
    phone: process.env.NEXT_PUBLIC_SUPPORT_PHONE || '',
    location: process.env.NEXT_PUBLIC_OFFICE_LOCATION || 'Pune, India',
  },
};

export interface PricingTier {
  id: string;
  name: string;
  badge?: string;
  price: string;
  period: string;
  description: string;
  popular?: boolean;
  ctaText: string;
  ctaHref: string;
  features: {
    text: string;
    status: 'available' | 'planned';
  }[];
}

export const pricingPlans: PricingTier[] = [
  {
    id: 'essential',
    name: 'Essential (Digital)',
    badge: 'Digital Starter',
    price: '₹199',
    period: '/year',
    description: 'Full digital QR protection for 1 car or bike for 1 full year.',
    ctaText: 'Start Essential',
    ctaHref: `${appUrl}/upgrade`,
    features: [
      { text: 'Register 1 vehicle (Car or Bike)', status: 'available' },
      { text: 'Instant printable QR windshield sticker', status: 'available' },
      { text: 'Unlimited anonymous push alerts & WebRTC calls', status: 'available' },
      { text: 'Valid for 365 days', status: 'available' },
    ],
  },
  {
    id: 'solo',
    name: 'Solo + 1 Sticker',
    badge: '1 Sticker Delivered',
    price: '₹249',
    period: '/year',
    description: 'Includes 1 weather-proof physical QR decal shipped free plus digital access.',
    ctaText: 'Get Solo + Sticker',
    ctaHref: `${appUrl}/upgrade`,
    features: [
      { text: 'Register 1 vehicle (Car or Bike)', status: 'available' },
      { text: '1 weather-proof physical QR sticker delivered free', status: 'available' },
      { text: 'Instant digital QR access while sticker ships', status: 'available' },
      { text: 'Unlimited anonymous alerts & calls for 1 year', status: 'available' },
    ],
  },
  {
    id: 'trio',
    name: 'Family Trio + 3 Stickers',
    badge: 'Most Popular',
    price: '₹399',
    period: '/year',
    description: 'Best value for households with multiple cars and two-wheelers.',
    popular: true,
    ctaText: 'Get Family Trio',
    ctaHref: `${appUrl}/upgrade`,
    features: [
      { text: 'Register up to 3 vehicles (Cars & Bikes)', status: 'available' },
      { text: '3 weather-proof physical QR stickers delivered free', status: 'available' },
      { text: 'Instant self-print QRs for all 3 vehicles', status: 'available' },
      { text: 'Unlimited anonymous alerts & calls for 1 year', status: 'available' },
    ],
  },
  {
    id: 'business',
    name: 'Business Fleet',
    badge: '10 Vehicles',
    price: '₹999',
    period: '/year',
    description: 'Centralized vehicle management for offices, societies, and commercial fleets.',
    ctaText: 'Get Business Fleet',
    ctaHref: `${appUrl}/upgrade`,
    features: [
      { text: 'Register up to 10 fleet or society vehicles', status: 'available' },
      { text: 'Self-print QR stickers for all 10 vehicles', status: 'available' },
      { text: 'Centralized alert & call dashboard', status: 'available' },
      { text: 'Valid for 365 days', status: 'available' },
    ],
  },
];