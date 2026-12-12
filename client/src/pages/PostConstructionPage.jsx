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
  { icon: '🏗️', title: 'Fine Dust & Debris Removal', desc: 'HEPA-filtered removal of fine silica dust, plaster, sawdust, and mortar particles from ceilings, walls, vents, and joinery.' },
  { icon: '🪟', title: 'Window, Frame & Glass Detailing', desc: 'Safe removal of paint flecks, builder stickers, silicone smears, and concrete dust from glass panes, frames, and sliding tracks.' },
  { icon: '🧱', title: 'Floor Scrub & Grout Haze Removal', desc: 'Tiles, timber, hybrid, vinyl, and polished concrete cleaned thoroughly — removing grout haze and trade scuffs.' },
  { icon: '🚿', title: 'Bathrooms & Wet Areas', desc: 'Full sanitisation of brand-new bathrooms, shower screens, tapware, vanities, mirrors, and silicone-sealed edges.' },
  { icon: '🍳', title: 'Kitchen & Custom Joinery', desc: 'Inside and outside of all new drawers, cabinetry, stone benchtops, splashbacks, and newly installed appliances.' },
  { icon: '🎨', title: 'Paint & Adhesive Removal', desc: 'Non-scratch precision removal of paint overspray, tape residue, labels, and protective film without damaging new finishes.' },
];

const process = [
  { step: '01', title: 'Initial Site Assessment', desc: 'We assess the build or renovation scope and coordinate with your handover timeline.' },
  { step: '02', title: 'Heavy Debris & Rough Dust Clear', desc: 'Coarse dust, trade offcuts, and packaging residue are cleared before detailed surface work begins.' },
  { step: '03', title: 'Detailed Builder Clean', desc: 'Every surface, cabinet, window track, tile, and bathroom is wiped, scraped, and sanitised room by room.' },
  { step: '04', title: 'Handover Final Polish', desc: 'Final walkthrough ensures every room is spotless, streak-free, and ready for homeowner or tenant handover.' },
];

const postBuildFaqs = [
  {
    question: 'What is included in a Post-Construction / Builder Clean?',
    answer: 'Our post-construction clean covers full fine dust extraction, non-scratch paint splatter and sticker removal, window and track cleaning, cabinetry inside and out, bathroom sanitisation, grout haze and floor cleaning, and final sparkle polish for handover.',
  },
  {
    question: 'How soon after trades finish can you clean?',
    answer: 'We recommend booking once all messy trades (plastering, sanding, painting, tiling) are complete so dust does not resettle. We offer rapid same-week scheduling across Brisbane, Gold Coast, and the Sunshine Coast.',
  },
  {
    question: 'Are your products safe on brand-new stone benchtops, tapware, and timber floors?',
    answer: 'Yes. We use pH-neutral, non-abrasive solutions and specialist plastic blades/microfibre cloths to protect engineered stone, matte black tapware, anodized aluminium frames, and new timber.',
  },
];

const PostConstructionPage = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [openFaq, setOpenFaq] = useState(0);

  const serviceObj = {
    title: 'Post Construction Cleaning',
    slug: 'post-construction-cleaning',
    shortDescription: 'Specialist post-construction and builder handover cleaning across Brisbane, Gold Coast & Sunshine Coast.',
    image: 'https://cleaningduckaustralia.com.au/images/Post%20construction/cda-post-01.jpg',
    features: features.map((f) => f.title),
    serviceAreas: BRAND.serviceAreas,
  };

  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Post-Construction Cleaning', path: '/services/post-construction-cleaning' },
  ]);

  return (
    <>
      <SEOHead
        title="Post-Construction Cleaning Brisbane, Gold Coast & Sunshine Coast | Builder Clean"
        description="Professional post-construction and builder handover cleaning in Brisbane, Gold Coast & Sunshine Coast. Fine dust, paint, stickers & grout haze removed. Call 0430 614 643."
        keywords={[
          'post construction cleaning Brisbane',
          'builder clean Brisbane',
          'after renovation cleaning Brisbane',
          'post construction cleaning Gold Coast',
          'builder clean Sunshine Coast',
          'new build handover cleaning SEQ',
        ]}
        ogImage="https://cleaningduckaustralia.com.au/images/Post%20construction/IMG_3252.jpg"
        canonical="/services/post-construction-cleaning"
        structuredData={[
          breadcrumb,
          generateDetailedServiceSchema(serviceObj),
          generateFAQSchema(postBuildFaqs),
        ]}
        speakableSelectors={['h1', '.service-description', '.faq-question']}
      />

      {/* Hero */}
      <div className="page-hero">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={publicAsset('/images/Post construction/cda-post-01.jpg')}
            alt="Post construction cleaning Brisbane Gold Coast Sunshine Coast"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/30" />
        </div>
        <div className="container-custom relative z-10 text-center text-white">
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex justify-center mb-4">
            <img src={BRAND.logoUrl} alt="Cleaning Duck Australia" className="w-16 h-16 rounded-full object-cover ring-4 ring-orange-400/60" />
          </motion.div>
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 px-5 py-2 mb-5 rounded-full bg-orange-500/20 backdrop-blur-sm border border-orange-400/40 text-orange-300 text-sm font-medium">
            🏗️ Builder Clean &amp; Handover Specialists
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl md:text-6xl font-bold mb-4">
            Post-Construction Cleaning
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="service-description text-white/80 text-lg max-w-2xl mx-auto mb-8">
            Transform your freshly built or renovated property from a work zone into a spotless, handover-ready home across Brisbane, Gold Coast &amp; Sunshine Coast.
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
              <li className="text-white/80">Post-Construction Cleaning</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Features */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-14">
            <span className="section-label">What We Handle</span>
            <h2 className="section-title mt-2">Specialist Builder Clean Services</h2>
            <p className="section-subtitle mx-auto mt-4">
              Post-construction cleaning requires specialist care so delicate new fixtures, stone, glass, and tapware remain scratch-free while all trade residue is removed.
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
              <span className="section-label">Who We Work With</span>
              <h2 className="section-title mt-2">For Builders, Renovators &amp; Homeowners</h2>
              <p className="text-neutral-600 leading-relaxed mt-4 mb-6">
                Whether you&apos;re a residential builder preparing keys for handover, a homeowner wrapping up a renovation, or a commercial developer completing a fitout — our post-construction team delivers a showroom finish.
              </p>
              <ul className="space-y-3">
                {[
                  'New home builds ready for client handover',
                  'Kitchen, bathroom & full-house renovations',
                  'Townhouse & multi-unit developments',
                  'Commercial fitouts, retail & offices',
                  'Display homes across Brisbane, GC & Sunshine Coast',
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
                src={publicAsset('/images/Post construction/IMG_3241.jpg')}
                alt="Post construction clean property"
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
            <h2 className="section-title mt-2">From Construction Zone to Handover-Ready</h2>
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
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-slate-600 to-blue-700 flex items-center justify-center text-white font-black text-xl shadow-lg">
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
            <h2 className="section-title mt-2">Post-Construction Coverage Across Brisbane, Gold Coast &amp; Sunshine Coast</h2>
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
            <h2 className="text-3xl font-bold text-neutral-800">Our Post-Construction Work</h2>
            <p className="text-neutral-500 mt-3">See the pristine finish we deliver after the builders leave.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages
              .filter((img) => img.category === 'Post construction')
              .slice(0, 12)
              .map((img, idx) => (
                <div key={idx} className="relative aspect-square overflow-hidden rounded-xl shadow-sm group">
                  <img
                    src={publicAsset(img.src)}
                    alt={`Post construction cleaning example ${idx + 1}`}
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
      <section className="section bg-neutral-50">
        <div className="container-custom max-w-3xl">
          <div className="text-center mb-10">
            <span className="section-label">Post-Construction FAQs</span>
            <h2 className="section-title mt-2">Common Questions</h2>
          </div>
          <div className="space-y-3">
            {postBuildFaqs.map((f, i) => (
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
            <span className="text-4xl mb-4 block">🏗️</span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Transform Your Build?</h2>
            <p className="text-white/80 text-lg max-w-xl mx-auto mb-8">
              Contact us today for a free, no-obligation quote across Brisbane, Gold Coast &amp; Sunshine Coast. We work around builder timelines and accommodate same-week handovers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/request-quote" className="bg-white text-blue-900 font-bold px-8 py-3.5 rounded-2xl hover:bg-blue-50 transition-colors">
                Book a Builder Clean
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

export default PostConstructionPage;
