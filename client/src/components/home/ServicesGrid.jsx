import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { publicAsset } from '../../utils/pathHelpers';

const CORE_SERVICES = [
  {
    slug: 'end-of-lease-cleaning',
    title: 'Bond / End of Lease Cleaning',
    subtitle: '100% Bond-Back Guarantee',
    featured: true,
    shortDescription:
      'Our flagship bond clean following strict REIQ real estate checklists. Every room, oven, rangehood, window track, skirting board, and bathroom scrubbed to pass inspection — backed by our 100% Bond-Back Guarantee.',
    highlights: ['REIQ-approved checklist', 'Oven, rangehood & cupboards', 'Free re-clean guarantee', 'All Brisbane, GC & SC suburbs'],
    icon: '🏠',
    image: publicAsset('/images/BondEnd of lease/cda-bond-07.jpg', 700),
  },
  {
    slug: 'post-construction-cleaning',
    title: 'Post Construction Cleaning',
    subtitle: 'Builder Handover Clean',
    featured: false,
    shortDescription:
      'Specialist builder clean that removes fine silica and plaster dust, paint splatters, silicone smears, adhesives, and trade residue — transforming new builds and renovations into spotless, handover-ready properties.',
    highlights: ['Fine dust & debris removal', 'Paint & sticker removal', 'Streak-free glass & tracks', 'Floors, tiles & grout polish'],
    icon: '🏗️',
    image: publicAsset('/images/Post construction/cda-post-01.jpg', 700),
  },
  {
    slug: 'pre-sale-cleaning',
    title: 'Pre Sale Cleaning',
    subtitle: 'Open Home & Photo Ready',
    featured: false,
    shortDescription:
      'Presentation-ready pre-sale cleaning designed to help your home shine in listing photography and open-home inspections — attracting more buyers and stronger offers across South East Queensland.',
    highlights: ['Listing photography ready', 'Deep kitchen & bath sparkle', 'Windows, tracks & skirting', 'Fast pre-listing turnaround'],
    icon: '🏡',
    image: publicAsset('/images/Presale/cda-presale-01.jpg', 700),
  },
];

const INTERIOR_SERVICES = [
  {
    slug: 'carpet-cleaning',
    title: 'Carpet Cleaning',
    subtitle: 'Interior · Hot Water Extraction',
    shortDescription:
      'Deep steam carpet cleaning removing stubborn stains, dust mites, allergens, and pet odours — ideal standalone or paired with your bond or pre-sale clean.',
    icon: '🧹',
    image: publicAsset('/images/Carpet cleaning/PHOTO-2026-02-09-16-12-53.jpg', 700),
  },
  {
    slug: 'upholstery-cleaning',
    title: 'Upholstery Cleaning',
    subtitle: 'Interior · Sofas, Lounges & Chairs',
    shortDescription:
      'Gentle, deep fabric and leather lounge cleaning that lifts stains, odours, and bacteria from couches, armchairs, dining chairs, and ottomans.',
    icon: '🛋️',
    image: publicAsset('/images/Upholstery/PHOTO-2026-02-09-16-11-51.jpg', 700),
  },
];

// ─── Card Component ───────────────────────────────────────────────────────────
const ServiceCard = ({ service, index }) => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.08 });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.1 }}
      className="group relative"
    >
      {service.featured && (
        <div className="absolute -top-3 left-6 z-20 bg-gradient-to-r from-orange-600 to-amber-500 text-white text-xs font-bold px-3.5 py-1 rounded-full shadow-md">
          ⭐ Most Popular · Bond Specialists
        </div>
      )}
      <Link
        to={`/services/${service.slug}`}
        className={`flex flex-col h-full rounded-3xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-400 bg-white border ${
          service.featured ? 'border-orange-300 ring-2 ring-orange-200/70' : 'border-neutral-100'
        }`}
        aria-label={`Learn about ${service.title}`}
      >
        {/* Image */}
        <div className="relative h-56 overflow-hidden">
          <img
            src={service.image}
            alt={service.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            loading="lazy"
            onError={(e) => {
              e.target.parentElement.classList.add('image-fallback');
              e.target.style.display = 'none';
            }}
          />
          <div className="absolute top-4 left-4 w-12 h-12 rounded-2xl bg-white/25 backdrop-blur-sm flex items-center justify-center text-2xl border border-white/30">
            {service.icon}
          </div>
          <div className="absolute top-4 right-4">
            <span className="text-xs font-semibold px-3 py-1 rounded-full bg-black/55 backdrop-blur-sm text-white border border-white/20">
              {service.subtitle}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 p-6">
          <h3 className="text-xl font-bold text-neutral-800 mb-2.5 group-hover:text-orange-600 transition-colors">
            {service.title}
          </h3>
          <p className="text-neutral-500 text-sm leading-relaxed flex-1 mb-5">
            {service.shortDescription}
          </p>

          <ul className="space-y-1.5 mb-5">
            {service.highlights.map((item) => (
              <li key={item} className="flex items-center gap-2 text-xs text-neutral-700 font-medium">
                <span className="w-4 h-4 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center flex-shrink-0 font-bold">✓</span>
                {item}
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-1.5 text-orange-600 text-sm font-bold group-hover:gap-3 transition-all pt-3 border-t border-neutral-100">
            Explore {service.title}
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </div>
        </div>
      </Link>
    </motion.div>
  );
};

// ─── Main ServicesGrid ────────────────────────────────────────────────────────
const ServicesGrid = () => (
  <section className="py-24 bg-background relative overflow-hidden" id="services">
    {/* Background blobs */}
    <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-orange-100/50 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
    <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-50/60 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/3 pointer-events-none" />

    <div className="container-custom relative z-10">
      {/* Section heading */}
      <div className="text-center mb-14">
        <span className="section-label">Our Specialist Services</span>
        <h2 className="section-title mt-2">Bond, Post Construction &amp; Pre Sale Cleaning</h2>
        <p className="section-subtitle mx-auto mt-4">
          We specialise in Bond / End of Lease Cleaning (with a 100% Bond-Back Guarantee),
          Post Construction Cleaning, and Pre Sale Cleaning — plus Interior Carpet &amp; Upholstery Cleaning
          across Brisbane, Gold Coast &amp; Sunshine Coast.
        </p>
      </div>

      {/* 3-Column Specialist Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-7 mb-12">
        {CORE_SERVICES.map((service, i) => (
          <ServiceCard key={service.slug} service={service} index={i} />
        ))}
      </div>

      {/* Interior Services (Carpet & Upholstery) */}
      <div className="mb-12">
        <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-orange-600">Interior Services</span>
            <h3 className="text-2xl font-bold text-neutral-800 mt-1">Carpet &amp; Upholstery Cleaning</h3>
          </div>
          <Link to="/services" className="text-sm font-semibold text-orange-600 hover:text-orange-700">
            View All Services →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {INTERIOR_SERVICES.map((service) => (
            <Link
              key={service.slug}
              to={`/services/${service.slug}`}
              className="group flex flex-col sm:flex-row rounded-3xl overflow-hidden bg-white border border-neutral-100 shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="sm:w-48 h-48 sm:h-auto flex-shrink-0 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="eager"
                />
              </div>
              <div className="p-6 flex flex-col justify-between flex-1">
                <div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-600 mb-1.5">
                    <span>{service.icon}</span> {service.subtitle}
                  </span>
                  <h4 className="text-lg font-bold text-neutral-800 group-hover:text-orange-600 transition-colors mb-2">
                    {service.title}
                  </h4>
                  <p className="text-neutral-500 text-sm leading-relaxed">{service.shortDescription}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-orange-600 text-sm font-bold mt-4 group-hover:gap-3 transition-all">
                  Explore {service.title} →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Bond-Back Guarantee Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-orange-600 to-orange-700 p-6 md:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 mb-10">
        <div className="flex items-start gap-4 text-center md:text-left">
          <div className="hidden sm:flex w-14 h-14 rounded-2xl bg-white/15 border border-white/25 items-center justify-center text-3xl flex-shrink-0">
            🛡️
          </div>
          <div>
            <h3 className="text-xl md:text-2xl font-bold mb-1">
              100% Bond-Back Guarantee
            </h3>
            <p className="text-white/85 text-sm md:text-base max-w-2xl">
              Moving out in Brisbane, Gold Coast, or the Sunshine Coast? If your property manager or real estate agent
              reports a cleaning issue in writing within 7 days of the clean, we return within 3 days and fix it free of charge.
            </p>
          </div>
        </div>
        <Link
          to="/services/end-of-lease-cleaning"
          className="bg-white text-orange-700 font-bold px-6 py-3.5 rounded-2xl hover:bg-orange-50 transition-colors whitespace-nowrap shadow-md"
        >
          View Bond Checklist →
        </Link>
      </div>

      {/* CTA */}
      <div className="text-center mt-8">
        <Link to="/request-quote" className="btn-secondary btn-lg inline-flex">
          Get a Free Quote Today
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </Link>
      </div>
    </div>
  </section>
);

export default ServicesGrid;
