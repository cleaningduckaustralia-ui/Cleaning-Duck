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
  { icon: '🛡️', title: '100% Full Bond-Back Guarantee', desc: 'If your property manager or agent flags any cleaning item within 72 hours, we return and re-clean it completely free of charge.' },
  { icon: '🏠', title: 'All Rooms & Living Areas', desc: 'Every bedroom, hallway, living room, and study detailed top to bottom — fans, air-con vents, wardrobes, and doors.' },
  { icon: '🍳', title: 'Kitchen, Oven & Rangehood', desc: 'Deep degrease inside and outside the oven, racks, stovetop, rangehood filters, splashback, and inside all cupboards and drawers.' },
  { icon: '🛁', title: 'Bathrooms, Tiles & Grout', desc: 'Showers, glass screens, soap scum, vanity units, mirrors, exhaust fans, tiles, grout, and toilets thoroughly scrubbed and sanitised.' },
  { icon: '🪟', title: 'Windows, Tracks & Sills', desc: 'Interior windows, sliding glass doors, frames, flyscreens, sills, and deep window tracks vacuumed and wiped clean.' },
  { icon: '🧹', title: 'Skirting Boards, Walls & Floors', desc: 'Skirting boards, light switches, power points, cobwebs, spot wall mark removal, plus thorough vacuuming and mopping.' },
];

const process = [
  { step: '01', title: 'Fast Fixed Quote', desc: 'Share your property size and suburb in Brisbane, Gold Coast or Sunshine Coast for a transparent upfront quote.' },
  { step: '02', title: 'Fully Equipped Arrival', desc: 'Uniformed, insured bond cleaners arrive on time with commercial-grade equipment and REIQ checklists.' },
  { step: '03', title: 'Top-to-Bottom Bond Clean', desc: 'We work room by room through every inspection item — oven, bathrooms, tracks, skirting boards, and floors.' },
  { step: '04', title: '100% Bond-Back Sign-Off', desc: 'Final quality check with invoice provided for your agent, backed by our free 72-hour re-clean guarantee.' },
];

const bondFaqs = [
  {
    question: 'What is covered by your 100% Full Bond-Back Guarantee?',
    answer: 'Every bond clean includes a free 72-hour re-clean warranty. If your real estate agent or landlord sends a rectification report for any item included in our clean, we return promptly and re-clean it at zero extra cost.',
  },
  {
    question: 'Do you follow REIQ real estate checklists across Brisbane, Gold Coast & Sunshine Coast?',
    answer: 'Yes. Our end-of-lease checklists are built directly around Queensland RTA and REIQ exit inspection standards used by property managers across Brisbane, Gold Coast, and the Sunshine Coast.',
  },
  {
    question: 'How long does a full bond clean take?',
    answer: 'A 1–2 bedroom unit typically takes 3–4 hours, while a 3–4 bedroom house takes 5–8 hours with a multi-cleaner team depending on property condition.',
  },
  {
    question: 'Do I need to be home during the bond clean?',
    answer: 'No. Simply arrange key access or leave a lockbox code. We lock up securely upon completion and provide an itemised invoice for your property manager.',
  },
];

const EndOfLeasePage = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });
  const [openFaq, setOpenFaq] = useState(0);

  const serviceObj = {
    title: 'Bond / End of Lease Cleaning',
    slug: 'end-of-lease-cleaning',
    shortDescription: 'Full bond cleaning in Brisbane, Gold Coast & Sunshine Coast backed by a 100% Full Bond-Back Guarantee and REIQ-approved checklist.',
    image: 'https://cleaningduckaustralia.com.au/images/BondEnd%20of%20lease/IMG_3067.jpg',
    features: features.map((f) => f.title),
    serviceAreas: BRAND.serviceAreas,
  };

  const breadcrumb = generateBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Bond / End of Lease Cleaning', path: '/services/end-of-lease-cleaning' },
  ]);

  return (
    <>
      <SEOHead
        title="Full Bond Cleaner Brisbane, Gold Coast & Sunshine Coast | 100% Bond-Back Guarantee"
        description="Trusted Full Bond Cleaners across Brisbane, Gold Coast & Sunshine Coast with a 100% Full Bond-Back Guarantee. REIQ-approved end of lease cleaning checklist. Call 0430 614 643."
        keywords={[
          'full bond cleaner Brisbane',
          'bond cleaning Brisbane',
          'end of lease cleaning Brisbane',
          '100% bond back guarantee Brisbane',
          'bond cleaning Gold Coast',
          'end of lease cleaning Gold Coast',
          'bond cleaning Sunshine Coast',
          'end of lease cleaning Sunshine Coast',
          'exit cleaning SEQ',
        ]}
        ogImage="https://cleaningduckaustralia.com.au/images/BondEnd%20of%20lease/IMG_3259.jpg"
        canonical="/services/end-of-lease-cleaning"
        structuredData={[
          breadcrumb,
          generateDetailedServiceSchema(serviceObj),
          generateFAQSchema(bondFaqs),
        ]}
        speakableSelectors={['h1', '.service-description', '.faq-question']}
      />

      {/* Hero */}
      <div className="page-hero">
        <div className="absolute inset-0 overflow-hidden">
          <img
            src={publicAsset('/images/BondEnd of lease/IMG_3259.jpg')}
            alt="Full bond and end of lease cleaning Brisbane Gold Coast Sunshine Coast"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/65 to-black/35" />
        </div>
        <div className="container-custom relative z-10 text-center text-white">
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} className="flex justify-center mb-4">
            <img src={BRAND.logoUrl} alt="Cleaning Duck Australia" className="w-16 h-16 rounded-full object-cover ring-4 ring-orange-400/60" />
          </motion.div>
          <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 px-5 py-2 mb-5 rounded-full bg-orange-500/25 backdrop-blur-sm border border-orange-400/50 text-orange-200 text-sm font-semibold">
            🛡️ 100% Full Bond-Back Guarantee · 72-Hour Free Re-Clean
          </motion.span>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-4xl md:text-6xl font-bold mb-4">
            Bond / End of Lease Cleaning
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="service-description text-white/85 text-lg max-w-2xl mx-auto mb-8">
            Recognised across Brisbane, Gold Coast &amp; Sunshine Coast as dedicated Full Bond Cleaners.
            We clean to strict REIQ real estate inspection standards with a <strong>100% Full Bond-Back Guarantee</strong>.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/request-quote" className="btn-primary btn-lg">Get Free Bond Quote</Link>
            <a href={BRAND.phoneHref.primary} className="btn-outline btn-lg">📞 {BRAND.phone.primary}</a>
          </motion.div>
          <nav aria-label="Breadcrumb" className="mt-6">
            <ol className="flex items-center justify-center gap-2 text-sm text-white/50">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li className="text-white/30">/</li>
              <li><Link to="/services" className="hover:text-white">Services</Link></li>
              <li className="text-white/30">/</li>
              <li className="text-white/80">Bond / End of Lease Cleaning</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Features */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="text-center mb-14">
            <span className="section-label">REIQ Checklist</span>
            <h2 className="section-title mt-2">Complete Full Bond Cleaning Checklist</h2>
            <p className="section-subtitle mx-auto mt-4">
              Every item on your property manager&apos;s exit inspection report — cleaned thoroughly and backed by our 100% Full Bond-Back Guarantee.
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
                className="p-6 rounded-2xl bg-orange-50 border border-orange-100 hover:shadow-lg transition-shadow"
              >
                <span className="text-3xl mb-3 block">{f.icon}</span>
                <h3 className="font-bold text-neutral-800 mb-2">{f.title}</h3>
                <p className="text-neutral-600 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-14">
            <span className="section-label">How It Works</span>
            <h2 className="section-title mt-2">Stress-Free Bond Return Process</h2>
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

      {/* Suburbs Coverage */}
      <section className="section bg-white border-t border-neutral-100">
        <div className="container-custom">
          <div className="text-center mb-10">
            <span className="section-label">Local Bond Cleaners Near You</span>
            <h2 className="section-title mt-2">Suburbs We Service Across SEQ</h2>
            <p className="section-subtitle mx-auto mt-3">
              Local bond cleaning teams covering apartments, townhouses, and family homes across Brisbane, Gold Coast, and the Sunshine Coast.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {SUBURB_REGIONS.map((region) => (
              <div key={region.region} className="p-6 rounded-2xl bg-neutral-50 border border-neutral-200/70">
                <h3 className="font-bold text-neutral-800 text-lg mb-1">{region.region}</h3>
                <p className="text-xs text-neutral-500 mb-4">{region.shortDesc}</p>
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
      </section>

      {/* Gallery */}
      <section className="section bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-neutral-800">Our Recent Bond Cleaning Work</h2>
            <p className="text-neutral-500 mt-3">Real inspection-ready results delivered for tenants across Brisbane, Gold Coast &amp; Sunshine Coast.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {galleryImages
              .filter((img) => img.category === 'BondEnd of lease')
              .slice(0, 12)
              .map((img, idx) => (
                <div key={idx} className="relative aspect-square overflow-hidden rounded-xl shadow-sm group">
                  <img
                    src={img.src}
                    alt={`Bond cleaning inspection result ${idx + 1}`}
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
            <Link to="/gallery" className="btn-outline-primary">View All Bond Photos</Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section bg-white">
        <div className="container-custom max-w-3xl">
          <div className="text-center mb-10">
            <span className="section-label">Bond Cleaning FAQs</span>
            <h2 className="section-title mt-2">Common Bond-Back Questions</h2>
          </div>
          <div className="space-y-3">
            {bondFaqs.map((f, i) => (
              <div key={f.question} className={`rounded-2xl border overflow-hidden ${openFaq === i ? 'border-orange-300 shadow-md' : 'border-neutral-200'}`}>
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

      {/* CTA Banner */}
      <section className="section bg-gradient-to-br from-orange-600 to-orange-800 text-white">
        <div className="container-custom text-center" ref={ref}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6 }}>
            <span className="text-4xl mb-4 block">🛡️</span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Get Your Full Bond Back?</h2>
            <p className="text-white/85 text-lg max-w-xl mx-auto mb-8">
              Book with Cleaning Duck Australia today. Our 100% Full Bond-Back Guarantee means you can hand back the keys with complete peace of mind.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/request-quote" className="bg-white text-orange-700 font-bold px-8 py-3.5 rounded-2xl hover:bg-orange-50 transition-colors">
                Book Your Bond Clean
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

export default EndOfLeasePage;
