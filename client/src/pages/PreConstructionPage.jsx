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
  { icon: '📐', title: 'Pre-Build & Site Preparation', desc: 'Clearing dust, loose debris, packaging, and surface contamination so trades and contractors start on a clean, safe site.' },
  { icon: '🧱', title: 'Slab, Subfloor & Frame Clearing', desc: 'Industrial sweeping and HEPA vacuuming of concrete slabs, timber framing, window reveals, and cavities prior to linings or flooring.' },
  { icon: '🎨', title: 'Pre-Paint & Pre-Fitout Wipe-Down', desc: 'Dust-free prep of walls, architraves, skirtings, and cabinetry carcasses before painting, tiling, or stone benchtop installation.' },
  { icon: '🏚️', title: 'Pre-Renovation Strip-Out Clean', desc: 'Deep clearing and sanitising of existing kitchens, bathrooms, and commercial spaces ahead of demolition or refurbishment.' },
  { icon: '🪟', title: 'Window Frame & Track Prep', desc: 'Removing mortar flecks, timber shavings, and construction grime from frames and tracks before glazing seals or finishing.' },
  { icon: '⏱️', title: 'Stage-by-Stage Builder Support', desc: 'Flexible scheduling aligned with builder milestones, private certifier visits, and trade handovers across Brisbane, Gold Coast & Sunshine Coast.' },
];

const process = [
  { step: '01', title: 'Site Scope & Schedule', desc: 'We review your build stage, floor plan, and trade schedule across Brisbane, Gold Coast, or Sunshine Coast.' },
  { step: '02', title: 'Bulk Debris & Dust Clear', desc: 'Heavy offcuts, dust, and trade residue are safely cleared from slabs, rooms, and accessways.' },
  { step: '03', title: 'Surface & Cavity Prep', desc: 'Frames, sills, subfloors, and existing fixtures are vacuumed and wiped ready for incoming trades.' },
  { step: '04', title: 'Trade-Ready Sign-Off', desc: 'Site supervisor walkthrough confirms the space is clean, hazard-free, and ready for the next construction phase.' },
];

const preBuildFaqs = [
  {
    question: 'What is Pre-Construction Cleaning and when is it needed?',
    answer: 'Pre-Construction Cleaning takes place before construction, renovation, or finishing trades commence—including pre-renovation strip-out cleans, rough-in clearing before plastering/painting, and pre-fitout preparation before cabinetry, carpet, or flooring is laid.',
  },
  {
    question: 'Who books Pre-Construction Cleaning?',
    answer: 'We work with residential builders, commercial fitout contractors, owner-builders, project managers, and homeowners renovating across Brisbane, Gold Coast, and the Sunshine Coast.',
  },
  {
    question: 'Can you handle both Pre-Construction and Post-Construction Cleaning?',
    answer: 'Yes! Many builders and renovators book us for multi-stage cleans: rough-in / pre-fitout cleaning first, followed by our full Post-Construction builder handover clean once all trades finish.',
  },
];

const PreConstructionPage = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [openFaq, setOpenFaq] = useState(0);

  const serviceObj = {
    title: 'Pre-Construction Cleaning',
    slug: 'pre-construction-cleaning',
    shortDescription: 'Specialist pre-construction, rough-in, and pre-renovation cleaning across Brisbane, Gold Coast & Sunshine Coast.',
    image: 'https://cleaningduckaustralia.com.au/images/Post%20construction/IMG_3241.jpg',
    features: features.map((f) => f.title),
    serviceAreas: BRAND.serviceAreas,
  };

  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Pre-Construction Cleaning', path: '/services/pre-construction-cleaning' },
  ]);

  return (
    <>
      <SEOHead
        title="Pre-Construction Cleaning Brisbane, Gold Coast & Sunshine Coast | Cleaning Duck Australia"
        description="Professional pre-construction, rough-in, and pre-renovation cleaning across Brisbane, Gold Coast & Sunshine Coast. Preparing slabs, frames & sites for incoming trades. Call 0430 614 643."
        keywords={[
          'pre construction cleaning Brisbane',
          'pre construction cleaning Gold Coast',
          'pre construction cleaning Sunshine Coast',
          'rough in clean Brisbane',
          'pre renovation cleaning Brisbane',
          'builder stage clean SEQ',
        ]}
        ogImage="https://cleaningduckaustralia.com.au/images/Post%20construction/IMG_3241.jpg"
        canonical="/services/pre-construction-cleaning"
        structuredData={[
          breadcrumb,
          generateDetailedServiceSchema(serviceObj),
          generateFAQSchema(preBuildFaqs),
        ]}
        speakableSelectors={['h1', '.service-description', '.faq-question']}
      />

      {/* Hero */}
      <div className="page-hero">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={publicAsset('/images/Post construction/IMG_3241.jpg')}
            alt="Pre-construction cleaning site preparation Brisbane Gold Coast Sunshine Coast"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/35" />
        </div>
        <div className="container-custom relative z-10 text-center text-white">
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex justify-center mb-4">
            <img src={BRAND.logoUrl} alt="Cleaning Duck Australia" className="w-16 h-16 rounded-full object-cover ring-4 ring-orange-400/60" />
          </motion.div>
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 px-5 py-2 mb-5 rounded-full bg-orange-500/20 backdrop-blur-sm border border-orange-400/40 text-orange-200 text-sm font-medium">
            📐 Site Prep, Rough-In &amp; Pre-Renovation Specialists
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl md:text-6xl font-bold mb-4">
            Pre-Construction Cleaning
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="service-description text-white/80 text-lg max-w-2xl mx-auto mb-8">
            Keep your build on schedule with professional pre-construction, pre-paint, and rough-in stage cleaning across Brisbane, Gold Coast &amp; the Sunshine Coast.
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
              <li className="text-white/80">Pre-Construction Cleaning</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Features */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-14">
            <span className="section-label">What We Cover</span>
            <h2 className="section-title mt-2">Pre-Construction &amp; Stage Cleaning</h2>
            <p className="section-subtitle mx-auto mt-4">
              Prepare slabs, framing, joinery, and renovated interiors for seamless painting, flooring, and fit-out installations.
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
                className="p-6 rounded-2xl bg-slate-50 border border-slate-100 hover:shadow-lg transition-shadow"
              >
                <span className="text-3xl mb-3 block">{f.icon}</span>
                <h3 className="font-bold text-neutral-800 mb-2">{f.title}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="section bg-neutral-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <span className="section-label">Who We Support</span>
              <h2 className="section-title mt-2">Built for Builders, Developers &amp; Renovators</h2>
              <p className="text-neutral-600 leading-relaxed mt-4 mb-6">
                Clean sites prevent trade delays, improve paint and flooring adhesion, and keep your project safe. We service new builds, townhouses, high-rise fitouts, and home renovations from Brisbane through to the Gold Coast and Sunshine Coast.
              </p>
              <ul className="space-y-3">
                {[
                  'Pre-renovation cleanouts before demolition or trades',
                  'Rough-in stage vacuuming before plastering & flooring',
                  'Pre-paint dust & cobweb removal for smooth finishes',
                  'Commercial fitout & office tenancy prep',
                  'Seamless transition to Post-Construction handover clean',
                ].map((item) => (
                  <li key={item} className="flex items-center gap-3 text-neutral-700">
                    <span className="w-6 h-6 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center text-xs font-bold flex-shrink-0">✓</span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <img
                src={publicAsset('/images/Post construction/IMG_3240.jpg')}
                alt="Pre-construction cleaning preparation"
                className="rounded-3xl shadow-2xl w-full h-80 object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-14">
            <span className="section-label">Our Process</span>
            <h2 className="section-title mt-2">Clean, Safe &amp; On-Schedule Sites</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((p, i) => (
              <motion.div
                key={p.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-orange-500 to-orange-700 flex items-center justify-center text-white font-black text-xl shadow-lg">
                  {p.step}
                </div>
                <h3 className="font-bold text-neutral-800 mb-2">{p.title}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">{p.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Suburbs */}
      <section className="section bg-neutral-50 border-t border-neutral-100">
        <div className="container-custom">
          <div className="text-center mb-10">
            <span className="section-label">SEQ Coverage</span>
            <h2 className="section-title mt-2">Pre-Construction Coverage Across Brisbane, Gold Coast &amp; Sunshine Coast</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {SUBURB_REGIONS.map((region) => (
              <div key={region.region} className="p-6 rounded-2xl bg-white border border-neutral-200/70">
                <h3 className="font-bold text-neutral-800 text-lg mb-1">{region.region}</h3>
                <p className="text-xs text-neutral-500 mb-4">{region.shortDesc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {region.suburbs.map((suburb) => (
                    <span key={suburb} className="text-xs px-2.5 py-1 rounded-full bg-orange-50 text-neutral-700 border border-orange-100">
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
      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-neutral-800">Construction Site Work</h2>
            <p className="text-neutral-500 mt-3">See the standard of preparation and cleanliness we deliver on site.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages
              .filter((img) => img.category === 'Post construction')
              .slice(0, 8)
              .map((img, idx) => (
                <div key={idx} className="relative aspect-square overflow-hidden rounded-xl shadow-sm group">
                  <img
                    src={img.src}
                    alt={`Construction cleaning example ${idx + 1}`}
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
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-neutral-50">
        <div className="container-custom max-w-3xl">
          <div className="text-center mb-10">
            <span className="section-label">Pre-Construction FAQs</span>
            <h2 className="section-title mt-2">Common Questions</h2>
          </div>
          <div className="space-y-3">
            {preBuildFaqs.map((f, i) => (
              <div key={f.question} className={`rounded-2xl border bg-white overflow-hidden ${openFaq === i ? 'border-orange-300 shadow-md' : 'border-neutral-200'}`}>
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full px-6 py-4 text-left font-semibold text-neutral-800 text-sm md:text-base flex items-center justify-between gap-4 faq-question"
                >
                  {f.question}
                  <span className={`text-orange-500 text-xl transition-transform ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5 pt-3 border-t border-orange-100 bg-orange-50/40 text-neutral-600 text-sm leading-relaxed">
                    {f.answer}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section bg-gradient-to-br from-slate-700 to-blue-900 text-white">
        <div className="container-custom text-center" ref={ref}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
            <span className="text-4xl mb-4 block">📐</span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Need a Pre-Construction or Stage Clean?</h2>
            <p className="text-white/80 text-lg max-w-xl mx-auto mb-8">
              Book our insured construction cleaning team across Brisbane, Gold Coast &amp; Sunshine Coast. Fast quotes and flexible builder scheduling.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/request-quote" className="bg-white text-blue-900 font-bold px-8 py-3.5 rounded-2xl hover:bg-blue-50 transition-colors">
                Request Pre-Construction Quote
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

export default PreConstructionPage;
