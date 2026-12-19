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
    name: 'Bike Pack + 1 Sticker',
    badge: 'Bike / Scooter',
    price: '₹249',
    period: '/year',
    description: 'Includes 1 weather-proof physical QR decal for your bike or scooter plus instant digital access.',
    ctaText: 'Get Bike Pack',
    ctaHref: `${appUrl}/upgrade`,
    features: [
      { text: 'Register 1 Two-Wheeler (Bike or Scooter)', status: 'available' },
      { text: '1 weather-proof physical QR sticker delivered free', status: 'available' },
      { text: 'Instant digital QR access while sticker ships', status: 'available' },
      { text: 'Unlimited anonymous alerts & calls for 1 year', status: 'available' },
    ],
  },
  {
    id: 'car',
    name: 'Car Pack + 2 Stickers',
    badge: 'Most Popular',
    price: '₹499',
    period: '/year',
    description: 'Complete front + rear windshield protection for 1 car with 2 waterproof stickers.',
    popular: true,
    ctaText: 'Get Car Pack',
    ctaHref: `${appUrl}/upgrade`,
    features: [
      { text: 'Protect 1 Car (Front + Rear windshield coverage)', status: 'available' },
      { text: '2 weather-proof physical QR stickers delivered free', status: 'available' },
      { text: 'Link both front & back stickers to the same car', status: 'available' },
      { text: 'Unlimited anonymous alerts & calls for 1 year', status: 'available' },
    ],
  },
  {
    id: 'trio',
    name: 'Family Trio + 5 Stickers',
    badge: '2 Cars + 1 Bike',
    price: '₹999',
    period: '/year',
    description: 'Best family value: 2 Cars (4 front/back stickers) + 1 Bike (1 sticker) delivered free.',
    ctaText: 'Get Family Trio',
    ctaHref: `${appUrl}/upgrade`,
    features: [
      { text: 'Protect 2 Cars (4 stickers) + 1 Bike (1 sticker)', status: 'available' },
      { text: '5 weather-proof physical QR stickers delivered free', status: 'available' },
      { text: 'Share vehicle alerts across family Google accounts', status: 'available' },
      { text: 'Unlimited anonymous alerts & calls for 1 year', status: 'available' },
    ],
  },
  {
    id: 'business',
    name: 'Business & Fleet Plan',
    badge: '10+ Vehicles / Bulk',
    price: 'Custom',
    period: ' / bulk quote',
    description: 'Centralized fleet, housing society, dealership, and parking-lot QR packs.',
    ctaText: 'Contact WHO PARK for Business',
    ctaHref: '/contact?subject=Business%20Partnerships',
    features: [
      { text: '10 to 500+ vehicles with bulk QR batches', status: 'available' },
      { text: 'Custom branding for societies, dealers & fleets', status: 'available' },
      { text: 'Centralized alert & call dashboard', status: 'available' },
      { text: 'Dedicated WhatsApp & priority onboarding', status: 'available' },
    ],
  },
];