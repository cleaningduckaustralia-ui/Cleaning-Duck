import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import SEOHead from '../components/common/SEOHead';
import { generateBreadcrumbSchema } from '../utils/seoData';
import { BRAND, SUBURB_REGIONS } from '../utils/constants';
import { publicAsset } from '../utils/pathHelpers';

// ─── Core Specialist Services ─────────────────────────────────────────────────
const SPECIALIST_SERVICES = [
  {
    slug: 'end-of-lease-cleaning',
    title: 'Bond / End of Lease Cleaning',
    subtitle: '100% Bond-Back Guarantee',
    featured: true,
    description:
      'Our flagship bond cleaning service designed to pass strict REIQ real estate inspections across Brisbane, Gold Coast & Sunshine Coast. Every room, oven, rangehood, cupboard, window track, and bathroom is deep-cleaned — backed by our 100% Bond-Back Guarantee with free 72-hour re-clean.',
    icon: '🏠',
    image: publicAsset('/images/BondEnd of lease/cda-bond-07.jpg'),
    features: [
      '100% Bond-Back Guarantee',
      'REIQ-approved inspection checklist',
      'Oven, rangehood & cabinetry',
      'Bathrooms, grout & shower screens',
      'Interior windows, tracks & sills',
      'Skirting boards & wall spot clean',
    ],
  },
  {
    slug: 'post-construction-cleaning',
    title: 'Post Construction Cleaning',
    subtitle: 'Builder Handover Clean',
    featured: false,
    description:
      'Complete builder handover cleaning for new builds, extensions, and renovations. We safely remove fine plaster and silica dust, paint splatters, silicone smears, adhesive stickers, and grout haze so the property is spotless and ready for client handover.',
    icon: '🏗️',
    image: publicAsset('/images/Post construction/cda-post-01.jpg'),
    features: [
      'Fine silica & plaster dust removal',
      'Paint splatter & adhesive removal',
      'Window, frame & glass detailing',
      'Tile, timber & grout haze clean',
      'New kitchen & joinery sanitise',
      'Handover-ready final polish',
    ],
  },
  {
    slug: 'pre-sale-cleaning',
    title: 'Pre Sale Cleaning',
    subtitle: 'Open Home & Photo Ready',
    featured: false,
    description:
      'Presentation-ready pre-sale cleaning for homeowners and real estate agents preparing for listing photography, open homes, and buyer inspections across Brisbane, Gold Coast & Sunshine Coast.',
    icon: '🏡',
    image: publicAsset('/images/Presale/cda-presale-01.jpg'),
    features: [
      'Listing photography presentation',
      'Deep kitchen & bathroom sparkle',
      'Windows, glass & tracks clean',
      'Walls, skirting & fans detailed',
      'Optional carpet & lounge steam clean',
      'Fast pre-listing turnaround',
    ],
  },
];

// ─── Interior Services ────────────────────────────────────────────────────────
const INTERIOR_SERVICES = [
  {
    slug: 'carpet-cleaning',
    title: 'Carpet Cleaning',
    subtitle: 'Interior · Steam Extraction',
    featured: false,
    description:
      'Professional hot water extraction carpet cleaning removing deep stains, dirt, dust mites, allergens, and pet odours — leaving carpets fresh, sanitised, and fast-drying.',
    icon: '🧹',
    image: publicAsset('/images/Carpet cleaning/PHOTO-2026-02-09-16-12-53.jpg'),
    features: [
      'Hot water extraction (steam clean)',
      'Stain & high-traffic pre-treatment',
      'Pet odour & urine enzyme treatment',
      'Deodorising & sanitising',
      'Fast 2–4 hour dry time',
      'Safe for wool, nylon & polyester',
    ],
  },
  {
    slug: 'upholstery-cleaning',
    title: 'Upholstery Cleaning',
    subtitle: 'Interior · Sofas & Lounges',
    featured: false,
    description:
      'Restore fabric sofas, leather lounges, armchairs, dining chairs, and ottomans with our gentle deep-clean upholstery service — lifting stains, odours, and allergens safely.',
    icon: '🛋️',
    image: publicAsset('/images/Upholstery/PHOTO-2026-02-09-16-11-51.jpg'),
    features: [
      'Fabric & microfibre deep clean',
      'Leather cleaning & conditioning',
      'Targeted stain pre-treatment',
      'Odour & allergen removal',
      'Safe for kids & pets',
      'Dining chairs, sofas & ottomans',
    ],
  },
];

// ─── Service Card ─────────────────────────────────────────────────────────────
const ServiceCard = ({ service, index }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.07 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      className="group relative"
    >
      {service.featured && (
        <div className="absolute -top-3 left-6 z-20 bg-gradient-to-r from-orange-600 to-amber-500 text-white text-xs font-bold px-3.5 py-1 rounded-full shadow-md">
          ⭐ Flagship Service · Bond Cleaners
        </div>
      )}
      <Link
        to={`/services/${service.slug}`}
        className={`flex flex-col h-full rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-400 bg-white border ${
          service.featured ? 'border-orange-300 ring-2 ring-orange-200/70' : 'border-neutral-100'
        }`}
      >
        {/* Image */}
        <div className="relative h-56 overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
            onError={(e) => { e.target.style.display = 'none'; }}
          />
          <div className="absolute top-4 left-4 w-12 h-12 rounded-2xl bg-white/25 backdrop-blur-sm border border-white/30 flex items-center justify-center text-2xl">
            {service.icon}
          </div>
          <span className="absolute top-4 right-4 text-xs font-semibold px-3 py-1 rounded-full bg-black/55 backdrop-blur-sm text-white border border-white/20">
            {service.subtitle}
          </span>
        </div>

        {/* Body */}
        <div className="flex flex-col flex-1 p-6">
          <h2 className="text-xl font-bold text-neutral-800 mb-2.5 group-hover:text-orange-600 transition-colors">
            {service.title}
          </h2>
          <p className="text-neutral-500 text-sm leading-relaxed mb-5 flex-1">
            {service.description}
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 mb-5">
            {service.features.map((f) => (
              <li key={f} className="flex items-center gap-1.5 text-xs text-neutral-600">
                <span className="w-4 h-4 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 text-xs font-bold">✓</span>
                {f}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2 text-orange-600 font-bold text-sm group-hover:gap-4 transition-all mt-auto pt-3 border-t border-neutral-100">
            View Checklist &amp; Details
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

// ─── Page ─────────────────────────────────────────────────────────────────────
const ServicesPage = () => {
  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
  ]);

  return (
    <>
      <SEOHead
        title="Bond Cleaning, Post Construction, Pre Sale & Interior Services | Brisbane, Gold Coast & Sunshine Coast"
        description="Cleaning Duck Australia specialises in Bond / End of Lease Cleaning (100% Bond-Back Guarantee), Post Construction Cleaning, Pre Sale Cleaning, plus Interior Carpet & Upholstery Cleaning across Brisbane, Gold Coast & Sunshine Coast."
        keywords={[
          'bond cleaner Brisbane',
          'bond cleaning Brisbane',
          'end of lease cleaning Gold Coast',
          'bond cleaning Sunshine Coast',
          '100% bond back guarantee',
          'post construction cleaning Brisbane',
          'pre sale cleaning Brisbane',
          'carpet cleaning Brisbane',
          'upholstery cleaning Brisbane',
        ]}
        canonical="/services"
        structuredData={[breadcrumb]}
      />

      {/* Page Hero */}
      <div className="page-hero">
        <div className="container-custom relative z-10 text-center text-white">
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex justify-center mb-4">
            <img src={BRAND.logoUrl} alt="Cleaning Duck Australia" className="w-16 h-16 rounded-full object-cover ring-4 ring-orange-400/60" />
          </motion.div>
          <motion.span initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 px-4 py-1.5 mb-4 rounded-full bg-orange-500/20 border border-orange-400/40 text-orange-200 text-xs font-semibold">
            🛡️ 100% Bond-Back Guarantee
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold mb-4">
            Our Specialist Cleaning Services
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-white/80 text-lg max-w-2xl mx-auto">
            Dedicated to <strong>Bond / End of Lease Cleaning</strong>,{' '}
            <strong>Post Construction Cleaning</strong>, and{' '}
            <strong>Pre Sale Cleaning</strong> — plus Interior <strong>Carpet &amp; Upholstery Cleaning</strong> across Brisbane, Gold Coast &amp; Sunshine Coast.
          </motion.p>
          <nav aria-label="Breadcrumb" className="mt-4">
            <ol className="flex items-center justify-center gap-2 text-sm text-white/50">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li className="text-white/30">/</li>
              <li className="text-white/80">Services</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Services content */}
      <section className="section bg-neutral-50">
        <div className="container-custom">
          <div className="mb-8">
            <span className="section-label">Core Specialist Services</span>
            <h2 className="text-2xl md:text-3xl font-bold text-neutral-800 mt-1">
              Bond, Post Construction &amp; Pre Sale Cleaning
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
            {SPECIALIST_SERVICES.map((s, i) => (
              <ServiceCard key={s.slug} service={s} index={i} />
            ))}
          </div>

          {/* Interior Services */}
          <div className="mb-16">
            <div className="mb-8">
              <span className="section-label">Interior Services</span>
              <h2 className="text-2xl md:text-3xl font-bold text-neutral-800 mt-1">
                Carpet &amp; Upholstery Cleaning
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {INTERIOR_SERVICES.map((s, i) => (
                <ServiceCard key={s.slug} service={s} index={i} />
              ))}
            </div>
          </div>

          {/* Bond-Back Guarantee Callout */}
          <div className="rounded-3xl bg-gradient-to-r from-orange-600 to-orange-700 p-8 md:p-10 text-white shadow-xl mb-16 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-wider bg-white/20 px-3 py-1 rounded-full mb-3">
                Bond Cleaners
              </span>
              <h2 className="text-2xl md:text-3xl font-bold mb-2">
                Our 100% Bond-Back Guarantee
              </h2>
              <p className="text-white/85 max-w-2xl text-sm md:text-base leading-relaxed">
                We follow REIQ-compliant real estate checklists on every bond clean. If your property
                manager or agent identifies any cleaning item within 72 hours of your inspection,
                we return and re-clean it free of charge until your bond is cleared.
              </p>
            </div>
            <Link to="/request-quote" className="bg-white text-orange-700 font-bold px-8 py-4 rounded-2xl hover:bg-orange-50 transition-colors whitespace-nowrap shadow-lg">
              Book Guaranteed Bond Clean
            </Link>
          </div>

          {/* Suburbs We Cover */}
          <div className="bg-white rounded-3xl p-8 md:p-10 border border-neutral-100 shadow-sm mb-12">
            <div className="text-center mb-8">
              <span className="section-label">📍 South East Queensland Coverage</span>
              <h2 className="text-2xl md:text-3xl font-bold text-neutral-800 mt-2">
                Suburbs We Service Across Brisbane, Gold Coast &amp; Sunshine Coast
              </h2>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {SUBURB_REGIONS.map((region) => (
                <div key={region.region} className="p-5 rounded-2xl bg-orange-50/60 border border-orange-100">
                  <h3 className="font-bold text-neutral-800 text-base mb-1">{region.region}</h3>
                  <p className="text-xs text-neutral-500 mb-3">{region.shortDesc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {region.suburbs.map((suburb) => (
                      <span key={suburb} className="text-xs px-2.5 py-1 rounded-full bg-white text-neutral-700 border border-orange-100">
                        {suburb}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <div className="text-center mt-4">
            <Link to="/request-quote" className="btn-primary btn-lg inline-flex">
              Get a Free Quote Today
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default ServicesPage;
