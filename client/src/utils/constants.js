import { publicAsset } from './pathHelpers';

// Brand constants (Cleaning Duck Australia)
export const BRAND = {
  name: 'Cleaning Duck Australia',
  tagline: 'Bond Cleaning Specialists in Brisbane, Logan, Gold Coast & Sunshine Coast | 100% Bond-Back Guarantee',
  description:
    'Trusted cleaning team in Brisbane, Logan, Gold Coast & Sunshine Coast with a 100% Bond-Back Guarantee. Specialists in Bond / End of Lease Cleaning, Post Construction Cleaning, Pre Sale Cleaning, plus Carpet & Upholstery Cleaning.',
  abn: '89 383 045 240',
  phone: { primary: '0430 614 643' },
  phoneHref: { primary: 'tel:0430614643' },
  whatsapp: 'https://wa.me/61430614643',
  email: 'cleaningduckaustralia@gmail.com',
  address: 'Brisbane, Queensland, Australia',
  businessHours: 'Open 7 days: 5:30am – 10:00pm',
  googleReviewsUrl: 'https://search.google.com/local/reviews?placeid=ChIJIyityxQbHwQR55-2nOHlIwE',
  serviceAreas: ['Brisbane', 'Logan', 'Gold Coast', 'Sunshine Coast', 'Ipswich'],
  googleMapsUrl: 'https://www.google.com/maps/search/?api=1&query=Cleaning+Duck+Australia+Brisbane&query_place_id=ChIJIyityxQbHwQR55-2nOHlIwE',
  googleReviewUrl: 'https://search.google.com/local/writereview?placeid=ChIJIyityxQbHwQR55-2nOHlIwE',
  logoUrl: publicAsset('/logo.png', 160),
  social: {
    facebook: 'https://www.facebook.com/profile.php?id=61575881576884#',
    instagram: 'https://www.instagram.com/cleaningduck.au/',
    tiktok: 'https://www.tiktok.com/@cleaningduck.au',
  },
};

// Where every "Get an Instant Estimate" button goes.
export const ESTIMATE_PATH = '/bond-cleaning-prices#estimate';

// Key Queensland suburbs for Local SEO & GEO
export const SUBURB_REGIONS = [
  {
    region: 'Brisbane & Logan',
    shortDesc: 'CBD, inner city, northside, southside, eastern and western suburbs, plus Logan and Ipswich',
    suburbsCount: '180+ suburbs',
    suburbs: [
      'Brisbane CBD', 'New Farm', 'Teneriffe', 'Fortitude Valley', 'West End',
      'South Brisbane', 'Kangaroo Point', 'Paddington', 'Toowong', 'Indooroopilly',
      'Chermside', 'Aspley', 'North Lakes', 'Carindale', 'Mount Gravatt',
      'Sunnybank', 'Annerley', 'Coorparoo', 'Wynnum', 'Logan', 'Springwood', 'Springfield',
    ],
  },
  {
    region: 'Gold Coast',
    shortDesc: 'Coastal high-rises, family homes, new estates & commercial builds from Coomera to Coolangatta',
    suburbsCount: '65+ suburbs',
    suburbs: [
      'Surfers Paradise', 'Broadbeach', 'Southport', 'Main Beach', 'Robina',
      'Varsity Lakes', 'Burleigh Heads', 'Mermaid Beach', 'Palm Beach', 'Coolangatta',
      'Coomera', 'Upper Coomera', 'Helensvale', 'Hope Island', 'Nerang', 'Mudgeeraba',
    ],
  },
  {
    region: 'Sunshine Coast',
    shortDesc: 'Coastal apartments, master-planned estates & renovations from Caloundra to Noosa',
    suburbsCount: '55+ suburbs',
    suburbs: [
      'Maroochydore', 'Mooloolaba', 'Caloundra', 'Aura (Caloundra South)', 'Birtinya',
      'Kawana Waters', 'Buderim', 'Sippy Downs', 'Noosa Heads', 'Noosaville',
      'Coolum Beach', 'Peregian Springs', 'Nambour', 'Bli Bli', 'Currimundi',
    ],
  },
];

export const STATS = [
  { value: 745, suffix: '+', label: 'Bond & Builder Cleans' },
  { value: 100, suffix: '%', label: 'Bond-Back Guarantee' },
  { value: 300, suffix: '+', label: 'Queensland Suburbs Covered' },
  { value: 5,   suffix: '★', label: 'Google Rating' },
];

export const SERVICE_SLUGS = [
  'end-of-lease-cleaning',
  'post-construction-cleaning',
  'pre-sale-cleaning',
  'carpet-cleaning',
  'upholstery-cleaning',
];

export const NAV_LINKS = [
  { label: 'Home', href: '/' },
  {
    label: 'Services',
    href: '/services',
    grouped: true,
    groups: [
      {
        heading: 'Core Specialist Services',
        icon: '✨',
        items: [
          {
            label: 'Bond / End of Lease Cleaning',
            href: '/services/end-of-lease-cleaning',
            badge: '100% Bond-Back Guarantee',
            icon: '🏠',
          },
          {
            label: 'Post Construction Cleaning',
            href: '/services/post-construction-cleaning',
            badge: 'Builder Handover Clean',
            icon: '🏗️',
          },
          {
            label: 'Pre Sale Cleaning',
            href: '/services/pre-sale-cleaning',
            badge: 'Open Home & Photo Ready',
            icon: '🏡',
          },
        ],
      },
      {
        heading: 'Interior Services',
        icon: '🛋️',
        items: [
          {
            label: 'Carpet Cleaning',
            href: '/services/carpet-cleaning',
            badge: 'Steam & Stain Removal',
            icon: '🧹',
          },
          {
            label: 'Upholstery Cleaning',
            href: '/services/upholstery-cleaning',
            badge: 'Sofas, Lounges & Chairs',
            icon: '🛋️',
          },
        ],
      },
    ],
    children: [
      {
        label: 'Bond / End of Lease Cleaning',
        href: '/services/end-of-lease-cleaning',
        badge: '100% Bond-Back Guarantee',
        icon: '🏠',
      },
      {
        label: 'Post Construction Cleaning',
        href: '/services/post-construction-cleaning',
        badge: 'Builder Handover Clean',
        icon: '🏗️',
      },
      {
        label: 'Pre Sale Cleaning',
        href: '/services/pre-sale-cleaning',
        badge: 'Open Home & Photo Ready',
        icon: '🏡',
      },
      {
        label: 'Carpet Cleaning',
        href: '/services/carpet-cleaning',
        badge: 'Interior Service',
        icon: '🧹',
      },
      {
        label: 'Upholstery Cleaning',
        href: '/services/upholstery-cleaning',
        badge: 'Interior Service',
        icon: '🛋️',
      },
    ],
  },
  { label: 'Prices', href: '/bond-cleaning-prices' },
  { label: 'Checklist', href: '/checklist' },
  { label: 'About Us', href: '/about' },
  { label: 'Gallery',  href: '/gallery' },
  { label: 'Blog',     href: '/blog' },
  { label: 'Contact',  href: '/contact' },
];

export const PROPERTY_TYPES = [
  { value: 'house',      label: 'House' },
  { value: 'apartment',  label: 'Apartment / Unit' },
  { value: 'townhouse',  label: 'Townhouse' },
  { value: 'commercial', label: 'Commercial / Build Site' },
  { value: 'other',      label: 'Other' },
];

export const SERVICE_OPTIONS = [
  'Bond / End of Lease Cleaning (100% Bond-Back Guarantee)',
  'Post Construction Cleaning (Builder Clean)',
  'Pre Sale Cleaning',
  'Carpet Cleaning (Interior)',
  'Upholstery Cleaning (Interior)',
  'Bond Cleaning + Carpet Steam Clean Package',
];

export const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';
