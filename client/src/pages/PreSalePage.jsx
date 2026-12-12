import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import SEOHead from '../components/common/SEOHead';
import QuoteFormSection from '../components/home/QuoteFormSection';
import { BRAND, SUBURB_REGIONS } from '../utils/constants';
import { generateBreadcrumbSchema, generateFAQSchema, generateDetailedServiceSchema } from '../utils/seoData';
import galleryImages from '../data/galleryImages.json';
import { publicAsset } from '../utils/pathHelpers';

const features = [
  { icon: '✨', title: 'Deep Interior Clean', desc: 'Every room deep-cleaned to presentation standard — kitchens, bathrooms, living areas, and bedrooms.' },
  { icon: '🪟', title: 'Windows, Glass & Tracks', desc: 'All interior windows, sliding glass doors, tracks, and mirrors cleaned streak-free for natural light.' },
  { icon: '🧹', title: 'Carpet & Upholstery Refresh', desc: 'Fresh, allergen-free carpets and lounges via hot water extraction make an instant impression on buyers.' },
  { icon: '🍳', title: 'Kitchen & Bathroom Sparkle', desc: 'Ovens, rangehoods, stone benchtops, shower glass, tiles, and tapware polished to showroom quality.' },
  { icon: '🌿', title: 'Dusting, Skirting & Fixtures', desc: 'Ceiling fans, air-con vents, skirting boards, light switches, and wall scuff marks detailed thoroughly.' },
  { icon: '📸', title: 'Photo & Open-Home Ready', desc: 'We schedule around real estate photography shoots, open homes, and auction dates across SEQ.' },
];

const benefits = [
  { stat: '3–5%', label: 'Higher sale price potential on professionally presented homes' },
  { stat: '40%', label: 'Faster time on market for clean, photo-ready properties' },
  { stat: '100%', label: 'Satisfaction guaranteed — presentation-ready every time' },
];

const preSaleFaqs = [
  {
    question: 'When should I book Pre Sale Cleaning?',
    answer: 'Ideally 1–2 days before your real estate photography shoot or first open home inspection so every surface, window, and floor looks spotless in listing photos and walkthroughs.',
  },
  {
    question: 'Can you include Carpet Cleaning and Upholstery Cleaning in a Pre Sale Clean?',
    answer: 'Yes! We offer combined Pre Sale Cleaning packages with hot water extraction carpet cleaning and upholstery cleaning across Brisbane, Gold Coast, and the Sunshine Coast.',
  },
  {
    question: 'Do you service occupied and staged homes?',
    answer: 'Yes — whether your property is vacant, professionally staged, or currently lived in, our insured team works carefully around furniture and styling.',
  },
];

const PreSalePage = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [openFaq, setOpenFaq] = useState(0);

  const serviceObj = {
    title: 'Pre Sale Cleaning',
    slug: 'pre-sale-cleaning',
    shortDescription: 'Presentation-ready pre-sale house and apartment cleaning for photography, open homes, and buyer inspections across Brisbane, Gold Coast & Sunshine Coast.',
    image: 'https://cleaningduckaustralia.com.au/images/Presale/cda-presale-01.jpg',
    features: features.map((f) => f.title),
    serviceAreas: BRAND.serviceAreas,
  };

  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Pre Sale Cleaning', path: '/services/pre-sale-cleaning' },
  ]);

  return (
    <>
      <SEOHead
        title="Pre Sale Cleaning Brisbane, Gold Coast & Sunshine Coast | Open Home Ready"
        description="Professional pre-sale cleaning across Brisbane, Gold Coast & Sunshine Coast. Presentation-ready cleaning for real estate photography, open homes & faster sales. Call 0430 614 643."
        keywords={[
          'pre sale cleaning Brisbane',
          'house cleaning before sale Brisbane',
          'pre sale cleaning Gold Coast',
          'pre sale cleaning Sunshine Coast',
          'open home cleaning SEQ',
          'real estate presentation cleaning',
        ]}
        ogImage="https://cleaningduckaustralia.com.au/images/Presale/cda-presale-01.jpg"
        canonical="/services/pre-sale-cleaning"
        structuredData={[
          breadcrumb,
          generateDetailedServiceSchema(serviceObj),
          generateFAQSchema(preSaleFaqs),
        ]}
        speakableSelectors={['h1', '.service-description', '.faq-question']}
      />

      {/* Hero */}
      <div className="page-hero">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={publicAsset('/images/Presale/cda-presale-01.jpg')}
            alt="Pre-sale property cleaning in Brisbane, Gold Coast & Sunshine Coast"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/25" />
        </div>
        <div className="container-custom relative z-10 text-center text-white">
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex justify-center mb-4">
            <img src={BRAND.logoUrl} alt="Cleaning Duck Australia" className="w-16 h-16 rounded-full object-cover ring-4 ring-orange-400/60" />
          </motion.div>
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 px-5 py-2 mb-5 rounded-full bg-emerald-500/20 backdrop-blur-sm border border-emerald-400/40 text-emerald-300 text-sm font-medium">
            🏡 Sell Faster. Sell For More.
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl md:text-6xl font-bold mb-4">
            Pre Sale Cleaning
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="service-description text-white/85 text-lg max-w-2xl mx-auto mb-8">
            Make your property irresistible to buyers. Our pre-sale cleaning service maximises your home&apos;s presentation for listing photography and open homes across Brisbane, Gold Coast &amp; the Sunshine Coast.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/request-quote" className="btn-primary btn-lg">Get a Free Quote</Link>
            <a href={BRAND.phoneHref.primary} className="btn-outline btn-lg">📞 {BRAND.phone.primary}</a>
          </motion.div>
          <nav aria-label="Breadcrumb" className="mt-6">
            <ol className="flex items-center justify-center gap-2 text-sm text-white/50">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li className="text-white/30">/</li>
              <li><Link to="/services" className="hover:text-white">Services</Link></li>
              <li className="text-white/30">/</li>
              <li className="text-white/80">Pre Sale Cleaning</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Stats */}
      <section className="bg-gradient-to-r from-emerald-600 to-teal-700 py-12">
        <div className="container-custom">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 text-center text-white">
            {benefits.map((b, i) => (
              <motion.div
                key={b.stat}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <div className="text-5xl font-black mb-2">{b.stat}</div>
                <p className="text-white/80 text-sm max-w-xs mx-auto">{b.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-14">
            <span className="section-label">What&apos;s Included</span>
            <h2 className="section-title mt-2">A Presentation-Ready Home, Inside &amp; Out</h2>
            <p className="section-subtitle mx-auto mt-4">
              We tailor our pre-sale clean to your property and timeline — working around open homes, photography shoots, and settlement dates.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="p-6 rounded-2xl bg-emerald-50 border border-emerald-100 hover:shadow-lg transition-shadow"
              >
                <span className="text-3xl mb-3 block">{f.icon}</span>
                <h3 className="font-bold text-neutral-800 mb-2">{f.title}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Split image section */}
      <section className="section bg-neutral-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <img
                src={publicAsset('/images/Presale/cda-presale-03.jpg')}
                alt="Sparkling clean home ready for sale"
                className="rounded-3xl shadow-2xl w-full h-80 object-cover"
              />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="section-label">Why It Matters</span>
              <h2 className="section-title mt-2">First Impressions Sell Homes</h2>
              <p className="text-neutral-600 leading-relaxed mt-4 mb-6">
                A sparkling, fresh-smelling home attracts more buyers, photographs brighter online, and helps generate stronger offers. Our pre-sale cleaning service is one of the highest-return preparations you can make before listing.
              </p>
              <ul className="space-y-3">
                {[
                  'We work around your real estate timeline',
                  'Available for photography prep & open-home turnarounds',
                  'Optional interior carpet & upholstery steam cleaning add-on',
                  'Detailed kitchens, bathrooms, windows & skirting boards',
                  'Fully insured, police-checked South East Queensland team',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-neutral-700">
                    <span className="w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold flex-shrink-0">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Suburbs */}
      <section className="section bg-white border-t border-neutral-100">
        <div className="container-custom">
          <div className="text-center mb-10">
            <span className="section-label">SEQ Coverage</span>
            <h2 className="section-title mt-2">Pre Sale Cleaning Across Brisbane, Gold Coast &amp; Sunshine Coast</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {SUBURB_REGIONS.map((region) => (
              <div key={region.region} className="p-6 rounded-2xl bg-neutral-50 border border-neutral-200/70">
                <h3 className="font-bold text-neutral-800 text-lg mb-1">{region.region}</h3>
                <p className="text-xs text-neutral-500 mb-4">{region.shortDesc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {region.suburbs.map((suburb) => (
                    <span key={suburb} className="text-xs px-2.5 py-1 rounded-full bg-white text-neutral-700 border border-emerald-100">
                      {suburb}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="section bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-neutral-800">Our Pre Sale Preparation Work</h2>
            <p className="text-neutral-500 mt-3">See the difference a professional pre-sale clean makes.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages
              .filter((img) => img.category === 'Presale')
              .slice(0, 12)
              .map((img, idx) => (
                <div key={idx} className="relative aspect-square overflow-hidden rounded-xl shadow-sm group">
                  <img
                    src={publicAsset(img.src)}
                    alt={`Pre-sale cleaning example ${idx + 1}`}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    loading="lazy"
                  />
                  <Link
                    to="/gallery"
                    className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center text-white font-medium text-sm"
                  >
                    View Full Gallery
                  </Link>
                </div>
              ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/gallery" className="btn-outline-primary">View All Photos</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-white">
        <div className="container-custom max-w-3xl">
          <div className="text-center mb-10">
            <span className="section-label">Pre Sale FAQs</span>
            <h2 className="section-title mt-2">Common Questions</h2>
          </div>
          <div className="space-y-3">
            {preSaleFaqs.map((f, i) => (
              <div key={f.question} className={`rounded-2xl border bg-white overflow-hidden ${openFaq === i ? 'border-emerald-300 shadow-md' : 'border-neutral-200'}`}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-6 py-4 text-left font-semibold text-neutral-800 text-sm md:text-base flex items-center justify-between gap-4 faq-question"
                >
                  {f.question}
                  <span className={`text-emerald-600 text-xl transition-transform ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 pt-3 border-t border-emerald-100 bg-emerald-50/40 text-neutral-600 text-sm leading-relaxed">
                    {f.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-gradient-to-br from-emerald-700 to-teal-900 text-white">
        <div className="container-custom text-center" ref={ref}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
            <span className="text-4xl mb-4 block">🏡</span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Maximise Your Sale Price?</h2>
            <p className="text-white/80 text-lg max-w-xl mx-auto mb-8">
              Book your pre-sale clean today across Brisbane, Gold Coast &amp; Sunshine Coast. Fast turnaround before open homes and photography sessions.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/request-quote" className="bg-white text-emerald-800 font-bold px-8 py-3.5 rounded-2xl hover:bg-emerald-50 transition-colors">
                Book Pre Sale Clean
              </Link>
              <a href={BRAND.phoneHref.primary} className="border border-white/40 text-white font-semibold px-8 py-3.5 rounded-2xl hover:bg-white/10 transition-colors">
                📞 Call {BRAND.phone.primary}
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      <QuoteFormSection />
    </>
  );
};

export default PreSalePage;
