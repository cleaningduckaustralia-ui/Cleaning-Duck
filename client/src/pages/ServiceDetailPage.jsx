import { useEffect, useState } from 'react';
import { useParams, Link, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import SEOHead from '../components/common/SEOHead';
import QuoteFormSection from '../components/home/QuoteFormSection';
import api from '../services/api';
import { generateServiceSchema, generateBreadcrumbSchema, generateFAQSchema, generateDetailedServiceSchema } from '../utils/seoData';
import { BRAND } from '../utils/constants';
import { publicAsset } from '../utils/pathHelpers';
import galleryImages from '../data/galleryImages.json';

const isVideo = (src) => {
  if (!src) return false;
  const lower = src.toLowerCase();
  return lower.endsWith('.mp4') || lower.endsWith('.mov') || lower.endsWith('.webm');
};

// ─── Static fallback service data (core specialist & interior services) ──────
const STATIC_SERVICES = {
  'end-of-lease-cleaning': {
    title: 'Bond / End of Lease Cleaning',
    slug: 'end-of-lease-cleaning',
    shortDescription: 'Bond cleaning across Brisbane, Gold Coast & Sunshine Coast — backed by our 100% Bond-Back Guarantee and REIQ checklist.',
    longDescription: '<p>Cleaning Duck Australia is recognised across Brisbane, Gold Coast, and the Sunshine Coast as a dedicated Bond Cleaner. Our end-of-lease cleaning follows strict REIQ real estate inspection checklists so you receive your full bond refund stress-free.</p><p>Every clean is backed by our 100% Bond-Back Guarantee with a free 72-hour re-clean warranty if your property manager raises any item.</p>',
    features: [
      '100% Bond-Back Guarantee (free 72hr re-clean)',
      'Kitchen — oven, stovetop, rangehood, cupboards inside & out',
      'Bathrooms & toilets scrubbed, descaled & sanitised',
      'Interior windows, tracks, flyscreens & sills',
      'Skirting boards, light switches, fans & power points',
      'Wall spot cleaning & cobweb removal',
      'All rooms vacuumed & mopped top to bottom',
    ],
    benefits: ['100% Bond-Back Guarantee', 'REIQ-approved checklist', 'Same-week availability', 'Fully insured team'],
    image: publicAsset('/images/BondEnd of lease/cda-bond-07.jpg'),
    galleryCategories: ['BondEnd of lease'],
    faq: [
      { question: 'Do you offer a 100% Bond-Back Guarantee?', answer: 'Yes! If your property manager or landlord finds any cleaning issue within 72 hours of inspection, we return and re-clean it free of charge.' },
      { question: 'How long does a bond clean take?', answer: 'A standard 3-bedroom house takes approximately 4–7 hours depending on size and condition.' },
      { question: 'Do I need to be present during the clean?', answer: 'No, simply arrange key access or a lockbox code and we will lock up when finished.' },
    ],
  },
  'post-construction-cleaning': {
    title: 'Post Construction Cleaning',
    slug: 'post-construction-cleaning',
    shortDescription: 'Specialist builder clean removing fine dust, paint splatters, adhesives, and grout haze — leaving new builds handover-ready.',
    longDescription: '<p>After construction or renovation finishes, fine silica dust, paint flecks, silicone smears, and adhesive residue settle everywhere. Our post-construction cleaning team delivers a spotless, scratch-free handover finish across Brisbane, Gold Coast, and the Sunshine Coast.</p>',
    features: [
      'Fine silica & plaster dust removal',
      'Non-scratch paint splatter & sticker removal',
      'Window, frame & glass detailing',
      'Floor scrub & grout haze removal',
      'Bathroom & new joinery sanitisation',
      'Final handover sparkle polish',
    ],
    benefits: ['Handover-ready finish', 'Builder standard compliance', 'Safe on new stone & tapware', 'Fast turnaround'],
    image: publicAsset('/images/Post construction/cda-post-01.jpg'),
    galleryCategories: ['Post construction'],
    faq: [
      { question: 'How long does post-construction cleaning take?', answer: 'Depending on the build size, a typical 3-bedroom new build takes 4–8 hours.' },
    ],
  },
  'pre-sale-cleaning': {
    title: 'Pre Sale Cleaning',
    slug: 'pre-sale-cleaning',
    shortDescription: 'Presentation-ready pre-sale cleaning for listing photography, open homes, and faster sales across Brisbane, Gold Coast & Sunshine Coast.',
    longDescription: '<p>First impressions sell homes. Our pre-sale cleaning service prepares every room, kitchen, bathroom, window, and floor to showroom standard ahead of photography shoots and buyer inspections across Brisbane, Gold Coast, and the Sunshine Coast.</p>',
    features: [
      'Full interior presentation deep clean',
      'Kitchen, oven, rangehood & stone benchtops',
      'Bathrooms, mirrors & shower screens detailed',
      'Interior windows, tracks & sliding doors',
      'Skirting boards, fans & wall spot cleaning',
      'Optional carpet & upholstery steam clean add-on',
    ],
    benefits: ['Photo-ready presentation', 'Stronger buyer impressions', 'Flexible pre-listing scheduling', 'Fully insured team'],
    image: publicAsset('/images/Presale/cda-presale-01.jpg'),
    galleryCategories: ['Presale'],
    faq: [
      { question: 'When should Pre Sale Cleaning be booked?', answer: 'Book 1–2 days before your listing photography shoot or first open home for maximum impact.' },
    ],
  },
  'carpet-cleaning': {
    title: 'Carpet Cleaning',
    slug: 'carpet-cleaning',
    shortDescription: 'Professional steam carpet cleaning removing deep stains, allergens, and pet odours — leaving carpets fresh and sanitised.',
    longDescription: '<p>Our hot water extraction method penetrates deep into carpet fibres, loosening and removing dirt, bacteria, allergens, and stains that regular vacuuming cannot reach. Safe for wool, nylon, and polyester carpets — ideal standalone or paired with your bond or pre-sale clean.</p>',
    features: [
      'Hot water extraction (steam cleaning)',
      'Pre-treatment of stains and high-traffic areas',
      'Pet odour & urine enzyme treatment',
      'Deodorising & sanitising',
      'Fast dry time (2–4 hours)',
      'Eco-friendly, family-safe solutions',
    ],
    benefits: ['Removes deep stains & bacteria', 'Allergy-friendly process', 'Bond inspection compliant', 'Extends carpet life'],
    image: publicAsset('/images/Carpet cleaning/PHOTO-2026-02-09-16-12-53.jpg'),
    pricing: { from: 'Starts from $33', displayText: 'Starts from $33' },
    galleryCategories: ['Carpet cleaning'],
    faq: [
      { question: 'How long until carpets dry?', answer: 'Carpets typically dry within 2–4 hours depending on humidity and ventilation.' },
      { question: 'Can I bundle Carpet Cleaning with my Bond Clean?', answer: 'Yes! Bundling carpet steam cleaning with your Bond / End of Lease clean saves time and satisfies real estate carpet receipts.' },
    ],
  },
  'upholstery-cleaning': {
    title: 'Upholstery Cleaning',
    slug: 'upholstery-cleaning',
    shortDescription: 'Restore sofas, lounges, chairs, and fabric surfaces with our safe deep-clean upholstery service.',
    longDescription: '<p>We clean all types of upholstery including fabric sofas, leather lounges, dining chairs, and ottomans. Our gentle yet effective process removes stains, odours, dust mites, and bacteria without damaging delicate fabrics.</p>',
    features: [
      'All fabric types — microfibre, linen, velvet, cotton',
      'Leather cleaning & conditioning',
      'Stain pre-treatment & deodorising',
      'Safe for kids & pets',
      'Sofas, sectionals, dining chairs & ottomans',
    ],
    benefits: ['Extends furniture life', 'Removes allergens & odours', 'Restores fresh appearance', 'Fast drying'],
    image: publicAsset('/images/Upholstery/PHOTO-2026-02-09-16-11-51.jpg'),
    pricing: { from: 'Starts from $33', displayText: 'Starts from $33' },
    galleryCategories: ['Upholstery'],
    faq: [
      { question: 'Is upholstery cleaning safe for leather and delicate fabrics?', answer: 'Yes, we inspect fabric tags first and use specialist pH-balanced fabric or leather-safe cleaners.' },
    ],
  },
};

// ─── Service Detail Page ─────────────────────────────────────────────────────
const ServiceDetailPage = () => {
  const { slug } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    setLoading(true);
    if (!STATIC_SERVICES[slug]) {
      setService(null);
      setLoading(false);
      return;
    }
    api.get(`/services/${slug}`)
      .then(({ data }) => {
        const apiService = data.data;
        if (apiService) {
          setService({
            ...STATIC_SERVICES[slug],
            ...apiService,
            galleryCategories: apiService.galleryCategories?.length
              ? apiService.galleryCategories
              : STATIC_SERVICES[slug].galleryCategories,
            image: STATIC_SERVICES[slug].image || apiService.image,
          });
        } else {
          setService(STATIC_SERVICES[slug]);
        }
      })
      .catch(() => {
        setService(STATIC_SERVICES[slug]);
      })
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-12 h-12 border-4 border-orange-500 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  if (!service) return <Navigate to="/services" replace />;

  const serviceSchema = generateServiceSchema(service);
  const detailedSchema = generateDetailedServiceSchema(service);
  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: service.title, path: `/services/${service.slug}` },
  ]);
  const faqSchema = service.faq?.length ? generateFAQSchema(service.faq.map((f, i) => ({ ...f, _id: i }))) : null;
  const schemas = [serviceSchema, detailedSchema, breadcrumb, ...(faqSchema ? [faqSchema] : [])];
  const heroImage = service.image || STATIC_SERVICES[slug]?.image;

  return (
    <>
      <SEOHead
        title={service.seo?.title || service.title}
        description={service.seo?.description || service.shortDescription}
        keywords={service.seo?.keywords || []}
        ogImage={heroImage}
        canonical={`/services/${service.slug}`}
        structuredData={schemas}
        speakableSelectors={['.service-description', '.faq-question', 'h1']}
      />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <div className="relative min-h-[480px] flex items-end overflow-hidden">
        {heroImage && (
          <div className="absolute inset-0">
            <img
              src={heroImage}
              alt={service.title}
              className="w-full h-full object-cover"
              loading="eager"
              onError={(e) => { e.target.style.display = 'none'; }}
            />
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/60 to-black/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

        <div className="container-custom relative z-10 pb-16 pt-24">
          <nav aria-label="Breadcrumb" className="mb-5">
            <ol className="flex items-center gap-2 text-sm text-white/50">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li className="text-white/30">/</li>
              <li><Link to="/services" className="hover:text-white transition-colors">Services</Link></li>
              <li className="text-white/30">/</li>
              <li className="text-orange-300">{service.title}</li>
            </ol>
          </nav>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4 leading-tight">
              {service.title}
            </h1>
            <p className="text-white/75 text-lg md:text-xl max-w-2xl service-description mb-8" data-speakable="true">
              {service.shortDescription}
            </p>
            <div className="flex gap-3 flex-wrap">
              <Link to="/request-quote" className="btn-primary btn-lg">Get Free Quote</Link>
              <a href={BRAND.phoneHref.primary} className="btn-outline btn-lg">
                📞 Call {BRAND.phone.primary}
              </a>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ── Trust bar ──────────────────────────────────────────────────────── */}
      <div style={{ background: 'linear-gradient(135deg, #7c3200, #c05411)' }} className="py-5">
        <div className="container-custom">
          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            {[
              { icon: '🛡️', text: '100% Bond-Back Guarantee' },
              { icon: '⭐', text: '5-Star Google Rated' },
              { icon: '✅', text: '745+ Jobs Done' },
              { icon: '📍', text: 'Brisbane · Gold Coast · Sunshine Coast' },
            ].map(({ icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-white text-sm font-medium">
                <span className="text-orange-300">{icon}</span> {text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Main content ────────────────────────────────────────────────────── */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-10">
              {service.longDescription && (
                <div>
                  <h2 className="text-2xl font-bold text-neutral-800 mb-4">About This Service</h2>
                  <div
                    className="prose prose-lg max-w-none text-neutral-600 leading-relaxed"
                    dangerouslySetInnerHTML={{ __html: service.longDescription }}
                  />
                </div>
              )}

              {service.features?.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-neutral-800 mb-6">What&apos;s Included</h2>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {service.features.map((f, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05 }}
                        className="flex items-start gap-3 p-4 rounded-xl bg-orange-50 border border-orange-100"
                      >
                        <span className="w-6 h-6 rounded-full bg-orange-500 text-white text-xs flex items-center justify-center flex-shrink-0 mt-0.5 font-bold">✓</span>
                        <span className="text-neutral-700 text-sm leading-relaxed">{f}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {service.benefits?.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-neutral-800 mb-5">Key Benefits</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {service.benefits.map((b, i) => (
                      <div key={i} className="flex items-center gap-3 p-4 rounded-2xl border border-neutral-100 shadow-soft bg-white">
                        <span className="text-2xl">⭐</span>
                        <span className="text-neutral-700 text-sm font-medium">{b}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {service.faq?.length > 0 && (
                <div>
                  <h2 className="text-2xl font-bold text-neutral-800 mb-6">Frequently Asked Questions</h2>
                  <div className="space-y-3">
                    {service.faq.map((f, i) => (
                      <div
                        key={i}
                        className={`rounded-2xl border transition-all duration-300 overflow-hidden ${openFaq === i ? 'border-orange-300 shadow-md' : 'border-neutral-200'}`}
                      >
                        <button
                          onClick={() => setOpenFaq(openFaq === i ? null : i)}
                          className="w-full px-6 py-4 text-left font-semibold text-neutral-800 text-sm flex items-center justify-between gap-4 faq-question"
                        >
                          {f.question}
                          <span className={`text-orange-500 text-xl flex-shrink-0 transition-transform duration-300 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                        </button>
                        {openFaq === i && (
                          <div className="px-6 pb-5 text-neutral-600 text-sm leading-relaxed border-t border-orange-100 pt-4 bg-orange-50/50">
                            {f.answer}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {(service.galleryCategories?.length > 0 || STATIC_SERVICES[slug]?.galleryCategories?.length > 0) && (
                <div className="mt-12 border-t border-neutral-100 pt-10">
                  <h2 className="text-2xl font-bold text-neutral-800 mb-6">Our Work Gallery</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {galleryImages
                      .filter((img) => {
                        const cats = service.galleryCategories?.length > 0
                          ? service.galleryCategories
                          : (STATIC_SERVICES[slug]?.galleryCategories || []);
                        return cats.includes(img.category);
                      })
                      .slice(0, 9)
                      .map((img, idx) => (
                        <div key={idx} className="relative aspect-square overflow-hidden rounded-xl shadow-sm group">
                          {isVideo(img.src) ? (
                            <video
                              src={publicAsset(img.src)}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                              autoPlay
                              muted
                              loop
                              playsInline
                            />
                          ) : (
                            <img
                              src={publicAsset(img.src)}
                              alt={`${service.title} example ${idx + 1}`}
                              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                              loading="lazy"
                            />
                          )}
                          <Link
                            to="/gallery"
                            className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white font-medium text-sm"
                          >
                            View Full Gallery
                          </Link>
                        </div>
                      ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right — Sidebar */}
            <div className="space-y-5">
              <div className="rounded-3xl overflow-hidden shadow-xl" style={{ background: 'linear-gradient(135deg, #7c3200, #c05411)' }}>
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <img src={BRAND.logoUrl} alt="Cleaning Duck" className="w-12 h-12 rounded-full object-cover ring-2 ring-orange-300/50" />
                    <div>
                      <h3 className="text-white font-bold text-lg leading-tight">Get a Free Quote</h3>
                      <p className="text-orange-200 text-xs">Reply within 2 hours</p>
                    </div>
                  </div>
                  <p className="text-white/75 text-sm mb-5">Tell us about your property and we&apos;ll send a personalised quote fast.</p>
                  <Link to="/request-quote" className="block w-full text-center bg-white text-orange-700 font-bold py-3 rounded-xl hover:bg-orange-50 transition-colors">
                    Request Free Quote
                  </Link>
                  <a href={BRAND.phoneHref.primary} className="flex items-center justify-center gap-2 mt-3 text-white/75 hover:text-white text-sm transition-colors">
                    📞 {BRAND.phone.primary}
                  </a>
                  <a href={BRAND.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-center justify-center gap-2 mt-1.5 text-white/75 hover:text-white text-sm transition-colors">
                    💬 WhatsApp Us
                  </a>
                </div>
              </div>

              <div className="card border border-orange-100">
                <h3 className="font-bold text-neutral-800 mb-3 flex items-center gap-2">
                  📍 Service Areas
                </h3>
                <div className="flex flex-wrap gap-2">
                  {BRAND.serviceAreas.map((area) => (
                    <span key={area} className="text-xs font-medium px-3 py-1.5 rounded-full bg-orange-50 text-orange-700 border border-orange-200">
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              <div className="card border border-neutral-100">
                <h3 className="font-bold text-neutral-800 mb-4 text-sm">Our Other Specialist Services</h3>
                <div className="space-y-2">
                  {Object.values(STATIC_SERVICES)
                    .filter((s) => s.slug !== slug)
                    .map((s) => (
                      <Link
                        key={s.slug}
                        to={`/services/${s.slug}`}
                        className="flex items-center justify-between p-2.5 rounded-xl hover:bg-orange-50 transition-colors group text-sm"
                      >
                        <span className="text-neutral-700 group-hover:text-orange-700 font-medium">{s.title}</span>
                        <svg className="w-4 h-4 text-orange-400 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <QuoteFormSection />
    </>
  );
};

export default ServiceDetailPage;
