import { Helmet } from 'react-helmet-async';
import { localBusinessSchema, websiteSchema } from '../../utils/seoData';
import { originalAsset } from '../../utils/pathHelpers';

const SITE_NAME = 'Cleaning Duck Australia';
const BASE_URL = 'https://cleaningduckaustralia.com.au';
const DEFAULT_OG_IMAGE = `${BASE_URL}/images/BondEnd%20of%20lease/IMG_3067.jpg`;
const DEFAULT_DESC =
  'Trusted cleaning team in Brisbane, Logan, Gold Coast & Sunshine Coast with a 100% Bond-Back Guarantee. Specialists in Bond / End of Lease Cleaning, Post Construction Cleaning, Pre Sale Cleaning, plus Carpet & Upholstery Cleaning. Call 0430 614 643.';

const buildTitle = (rawTitle) => {
  if (!rawTitle) {
    return 'Bond Cleaning Brisbane, Logan & Gold Coast | Cleaning Duck';
  }
  if (rawTitle.includes(SITE_NAME)) return rawTitle;
  // Google cuts titles off at roughly 60 characters, so only add the name when it fits.
  const full = `${rawTitle} | ${SITE_NAME}`;
  return full.length <= 65 ? full : rawTitle;
};

const SEOHead = ({
  title,
  description,
  keywords = [],
  ogImage: ogImageProp,
  canonical,
  noIndex = false,
  structuredData = [],
  type = 'website',
  speakableSelectors = [],
  publishedTime,
  modifiedTime,
  author,
}) => {
  const fullTitle = buildTitle(title);
  const ogImage = originalAsset(ogImageProp);
  const metaDesc = description || DEFAULT_DESC;
  const ogImg = ogImage
    ? (ogImage.startsWith('http') ? ogImage : `${BASE_URL}${ogImage.startsWith('/') ? '' : '/'}${ogImage}`)
    : DEFAULT_OG_IMAGE;
  const canonicalUrl = canonical
    ? `${BASE_URL}${canonical}`
    : '';

  const allSchemas = [localBusinessSchema, websiteSchema, ...structuredData];

  if (speakableSelectors.length > 0) {
    allSchemas.push({
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      speakable: {
        '@type': 'SpeakableSpecification',
        cssSelector: speakableSelectors,
      },
      url: canonicalUrl,
    });
  }

  return (
    <Helmet>
      {/* ── Primary Meta ──────────────────────────────────────────────────── */}
      <title>{fullTitle}</title>
      <meta name="description" content={metaDesc} />
      {keywords.length > 0 && <meta name="keywords" content={keywords.join(', ')} />}
      <meta name="author" content={author || SITE_NAME} />
      <meta
        name="robots"
        content={
          noIndex
            ? 'noindex,nofollow'
            : 'index,follow,max-snippet:-1,max-image-preview:large,max-video-preview:-1'
        }
      />
      {canonicalUrl && <link rel="canonical" href={canonicalUrl} />}

      {/* ── Open Graph ────────────────────────────────────────────────────── */}
      <meta property="og:type" content={publishedTime ? 'article' : type} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={metaDesc} />
      <meta property="og:image" content={ogImg} />
      <meta property="og:image:alt" content={title || SITE_NAME} />
      {canonicalUrl && <meta property="og:url" content={canonicalUrl} />}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:locale" content="en_AU" />

      {publishedTime && <meta property="article:published_time" content={publishedTime} />}
      {modifiedTime && <meta property="article:modified_time" content={modifiedTime} />}
      {author && <meta property="article:author" content={author} />}

      {/* ── Twitter Card ──────────────────────────────────────────────────── */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:site" content="@cleaningduckau" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={metaDesc} />
      <meta name="twitter:image" content={ogImg} />
      <meta name="twitter:image:alt" content={title || SITE_NAME} />

      {/* ── Geo Meta (Local SEO — Brisbane, Logan, Gold Coast & Sunshine Coast) ─── */}
      <meta name="geo.region" content="AU-QLD" />
      <meta name="geo.placename" content="Brisbane, Logan, Gold Coast, Sunshine Coast, Queensland, Australia" />
      <meta name="geo.position" content="-27.4705;153.0260" />
      <meta name="ICBM" content="-27.4705, 153.0260" />

      {/* ── AI / GEO SEO Hints ────────────────────────────────────────────── */}
      <meta name="language" content="English" />
      <meta name="content-language" content="en-AU" />
      <meta name="revisit-after" content="7 days" />

      {/* Business info for AI crawlers */}
      <meta name="business:contact_data:phone_number" content="+61430614643" />
      <meta name="business:contact_data:locality" content="Brisbane, Logan, Gold Coast, Sunshine Coast" />
      <meta name="business:contact_data:region" content="QLD" />
      <meta name="business:contact_data:country_name" content="Australia" />

      {/* ── Structured Data ───────────────────────────────────────────────── */}
      {allSchemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  );
};

export default SEOHead;
