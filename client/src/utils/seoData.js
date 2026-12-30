import { BRAND, SUBURB_REGIONS } from './constants';
import { originalAsset } from './pathHelpers';

const absoluteImage = (url) => {
  const src = originalAsset(url);
  return src?.startsWith('/') ? `https://cleaningduckaustralia.com.au${src}` : src;
};

const allSuburbs = SUBURB_REGIONS.flatMap((r) => r.suburbs);

// ─── LocalBusiness Schema (AI SEO / GEO — enables Google AI answers & ChatGPT/Perplexity citations) ─
export const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': ['LocalBusiness', 'ProfessionalService'],
  '@id': 'https://cleaningduckaustralia.com.au/#business',
  name: 'Cleaning Duck Australia',
  alternateName: ['Cleaning Duck'],
  slogan: '100% Bond-Back Guarantee — Brisbane, Logan, Gold Coast & Sunshine Coast',
  description:
    'Cleaning Duck Australia is a trusted cleaning company across Brisbane, Logan, Gold Coast & Sunshine Coast offering a 100% Bond-Back Guarantee, Post Construction Cleaning, Pre Sale Cleaning, plus Carpet & Upholstery Cleaning.',
  url: 'https://cleaningduckaustralia.com.au',
  image: 'https://cleaningduckaustralia.com.au/images/BondEnd%20of%20lease/cda-bond-07.jpg',
  telephone: '+61430614643',
  email: 'cleaningduckaustralia@gmail.com',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Brisbane',
    addressRegion: 'QLD',
    addressCountry: 'AU',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: -27.4705,
    longitude: 153.0260,
  },
  areaServed: [
    { '@type': 'City', name: 'Brisbane' },
    { '@type': 'City', name: 'Logan' },
    { '@type': 'City', name: 'Gold Coast' },
    { '@type': 'City', name: 'Sunshine Coast' },
    { '@type': 'City', name: 'Ipswich' },
    ...allSuburbs.map((s) => ({ '@type': 'Place', name: `${s}, QLD, Australia` })),
  ],
  knowsAbout: [
    'Bond Cleaning',
    'End of Lease Cleaning',
    'Bond-Back Guarantee',
    'REIQ Exit Cleaning Checklist',
    'Post Construction Cleaning',
    'Pre Sale Cleaning',
    'Carpet Cleaning',
    'Upholstery Cleaning',
  ],
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'], opens: '05:30', closes: '22:00' },
  ],
  priceRange: '$$',
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5',
    reviewCount: '22',
    bestRating: '5',
    worstRating: '1',
  },
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Bond, Post Construction, Pre Sale & Interior Cleaning Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Bond / End of Lease Cleaning (100% Bond-Back Guarantee)',
          url: 'https://cleaningduckaustralia.com.au/services/end-of-lease-cleaning',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Post Construction Cleaning',
          url: 'https://cleaningduckaustralia.com.au/services/post-construction-cleaning',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Pre Sale Cleaning',
          url: 'https://cleaningduckaustralia.com.au/services/pre-sale-cleaning',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Carpet Cleaning',
          url: 'https://cleaningduckaustralia.com.au/services/carpet-cleaning',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Upholstery Cleaning',
          url: 'https://cleaningduckaustralia.com.au/services/upholstery-cleaning',
        },
      },
    ],
  },
  sameAs: [
    BRAND.social.facebook,
    BRAND.social.instagram,
    BRAND.social.tiktok,
  ],
  foundingDate: '2024',
  taxID: '89383045240',
  identifier: { '@type': 'PropertyValue', name: 'ABN', value: '89 383 045 240' },
};

// ─── Generate Service Schema ──────────────────────────────────────────────────
export const generateServiceSchema = (service) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: service.title,
  description: service.shortDescription,
  provider: { '@type': 'LocalBusiness', name: 'Cleaning Duck Australia', '@id': 'https://cleaningduckaustralia.com.au/#business' },
  areaServed: (service.serviceAreas || BRAND.serviceAreas).map((area) => ({ '@type': 'City', name: area })),
  ...(service.pricing?.from && {
    offers: {
      '@type': 'Offer',
      priceCurrency: 'AUD',
      description: service.pricing.displayText,
      seller: { '@type': 'LocalBusiness', name: 'Cleaning Duck Australia' },
    },
  }),
  url: `https://cleaningduckaustralia.com.au/services/${service.slug}`,
});

// ─── Generate FAQ Schema ──────────────────────────────────────────────────────
export const generateFAQSchema = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer },
  })),
});

// ─── Generate Review Schema ───────────────────────────────────────────────────
export const generateReviewSchema = (testimonials) => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': 'https://cleaningduckaustralia.com.au/#business',
  name: 'Cleaning Duck Australia',
  review: testimonials.map((t) => ({
    '@type': 'Review',
    author: { '@type': 'Person', name: t.name },
    reviewRating: { '@type': 'Rating', ratingValue: t.rating, bestRating: '5' },
    reviewBody: t.review,
  })),
});

// ─── BreadcrumbList Schema ────────────────────────────────────────────────────
export const generateBreadcrumbSchema = (crumbs) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((crumb, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: crumb.name,
    item: `https://cleaningduckaustralia.com.au${crumb.path}`,
  })),
});

// ─── Speakable Schema (AI Search — Google AI Overviews / Voice / Copilot) ────
export const generateSpeakableSchema = (selectors = []) => ({
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  speakable: {
    '@type': 'SpeakableSpecification',
    cssSelector: selectors.length > 0 ? selectors : ['.hero-headline', '.service-description', '.faq-question'],
  },
  url: 'https://cleaningduckaustralia.com.au/',
});

// ─── WebSite Schema ───────────────────────────────────────────────────────────
export const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  url: 'https://cleaningduckaustralia.com.au',
  name: 'Cleaning Duck Australia',
  description:
    'Bond cleaning in Brisbane, Logan, Gold Coast & Sunshine Coast with 100% Bond-Back Guarantee, Post Construction Cleaning, Pre Sale Cleaning, Carpet & Upholstery Cleaning.',
  inLanguage: 'en-AU',
};

// ─── HowTo Schema (for service pages) ────────────────────────────────────────
export const generateHowToSchema = (title, steps) => ({
  '@context': 'https://schema.org',
  '@type': 'HowTo',
  name: title,
  step: steps.map((step, i) => ({
    '@type': 'HowToStep',
    position: i + 1,
    name: step.name,
    text: step.text,
  })),
});

// ─── BlogPosting Schema (for blog article pages — enables Rich Results & GEO) ─
export const generateBlogPostingSchema = (blog, imageUrl) => ({
  '@context': 'https://schema.org',
  '@type': 'BlogPosting',
  headline: blog.title,
  description: blog.excerpt || blog.title,
  image: absoluteImage(imageUrl) || 'https://cleaningduckaustralia.com.au/images/BondEnd%20of%20lease/IMG_3067.jpg',
  datePublished: blog.createdAt || new Date().toISOString(),
  dateModified: blog.updatedAt || blog.createdAt || new Date().toISOString(),
  author: {
    '@type': 'Organization',
    name: 'Cleaning Duck Australia',
    url: 'https://cleaningduckaustralia.com.au',
  },
  publisher: {
    '@type': 'Organization',
    name: 'Cleaning Duck Australia',
    url: 'https://cleaningduckaustralia.com.au',
    logo: {
      '@type': 'ImageObject',
      url: 'https://cleaningduckaustralia.com.au/logo.png',
    },
  },
  mainEntityOfPage: {
    '@type': 'WebPage',
    '@id': `https://cleaningduckaustralia.com.au/blog/${blog.slug}`,
  },
  about: [
    { '@type': 'Thing', name: 'Bond Cleaning' },
    { '@type': 'Thing', name: 'Post Construction Cleaning' },
    { '@type': 'Thing', name: 'Pre Sale Cleaning' },
  ],
  spatialCoverage: [
    { '@type': 'City', name: 'Brisbane, QLD' },
    { '@type': 'City', name: 'Logan, QLD' },
    { '@type': 'City', name: 'Gold Coast, QLD' },
    { '@type': 'City', name: 'Sunshine Coast, QLD' },
  ],
  keywords: (blog.tags || []).join(', '),
  articleSection: blog.category || 'Bond, Post Construction & Pre Sale Cleaning Guides',
  inLanguage: 'en-AU',
});

// ─── Service Page Schema (rich result for individual service pages) ────────────
export const generateDetailedServiceSchema = (service) => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: service.title,
  serviceType: service.title,
  description: service.shortDescription || service.longDescription,
  provider: {
    '@type': 'LocalBusiness',
    name: 'Cleaning Duck Australia',
    '@id': 'https://cleaningduckaustralia.com.au/#business',
    telephone: '+61430614643',
    url: 'https://cleaningduckaustralia.com.au',
  },
  areaServed: [
    { '@type': 'City', name: 'Brisbane' },
    { '@type': 'City', name: 'Logan' },
    { '@type': 'City', name: 'Gold Coast' },
    { '@type': 'City', name: 'Sunshine Coast' },
    { '@type': 'City', name: 'Ipswich' },
  ],
  url: `https://cleaningduckaustralia.com.au/services/${service.slug}`,
  image: absoluteImage(service.image),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: `${service.title} Checklist`,
    itemListElement: (service.features || []).map((f) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name: f },
    })),
  },
});
