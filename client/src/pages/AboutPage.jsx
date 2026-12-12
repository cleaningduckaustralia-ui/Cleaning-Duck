import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SEOHead from '../components/common/SEOHead';
import QuoteFormSection from '../components/home/QuoteFormSection';
import { BRAND } from '../utils/constants';
import { generateBreadcrumbSchema } from '../utils/seoData';
import { publicAsset } from '../utils/pathHelpers';

const milestones = [
  { year: '2024', event: 'Founded Cleaning Duck Australia in Brisbane with a focus on spotless rental and handover cleaning' },
  { year: '2024', event: 'Completed our first 500+ bond and builder cleans across Brisbane and Logan' },
  { year: '2025', event: 'Expanded bond, construction, pre-sale & interior cleaning teams to Gold Coast and Sunshine Coast' },
  { year: '2025', event: 'Reached 745+ completed cleans with a 5-star Google rating and 100% Bond-Back Guarantee' },
  { year: '2026', event: 'Focused on Bond / End of Lease, Post Construction & Pre Sale Cleaning, plus Carpet & Upholstery Cleaning' },
];

const values = [
  { icon: '🛡️', title: '100% Bond-Back Focus', desc: 'Every end-of-lease clean follows REIQ real estate checklists and includes our free 72-hour re-clean guarantee.' },
  { icon: '🤝', title: 'Transparent Pricing', desc: 'Fixed, honest upfront quotes for tenants, homeowners, and builders with zero hidden fees.' },
  { icon: '🏗️', title: 'Builder & Pre-Sale Ready', desc: 'Specialist equipment and safe techniques for Post Construction handover cleans and Pre Sale presentation.' },
  { icon: '⚡', title: 'Reliable SEQ Coverage', desc: 'On-time teams operating across Brisbane, Gold Coast, and the Sunshine Coast 6 days a week.' },
];

const AboutPage = () => {
  const breadcrumb = generateBreadcrumbSchema([{ name: 'Home', path: '/' }, { name: 'About Us', path: '/about' }]);

  return (
    <>
      <SEOHead
        title="About Cleaning Duck Australia | Bond, Post Construction & Pre Sale Cleaners"
        description="Meet Cleaning Duck Australia — Brisbane, Gold Coast & Sunshine Coast's specialist Bond Cleaners (100% Bond-Back Guarantee), Post Construction, Pre Sale, Carpet & Upholstery Cleaning team."
        keywords={[
          'about cleaning duck australia',
          'bond cleaner Brisbane',
          'bond cleaners Gold Coast',
          'post construction cleaners Sunshine Coast',
          'pre sale cleaning Brisbane',
        ]}
        canonical="/about"
        structuredData={[breadcrumb]}
      />

      {/* Hero */}
      <div className="page-hero">
        <div className="container-custom relative z-10 text-center text-white">
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-4xl md:text-5xl font-bold mb-4">
            About Cleaning Duck Australia
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="text-white/80 text-lg max-w-2xl mx-auto">
            Brisbane, Gold Coast &amp; Sunshine Coast&apos;s Bond Cleaning, Post Construction, Pre Sale &amp; Interior Cleaning specialists.
          </motion.p>
          <nav aria-label="Breadcrumb" className="mt-4">
            <ol className="flex items-center justify-center gap-2 text-sm text-white/50">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li>/</li>
              <li className="text-white/80">About Us</li>
            </ol>
          </nav>
        </div>
      </div>

      {/* Our Story */}
      <section className="section bg-white">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <span className="section-label">Our Story</span>
              <h2 className="section-title mt-2 mb-6">Dedicated to Bond-Back &amp; Handover Excellence</h2>
              <div className="space-y-4 text-neutral-600 leading-relaxed" data-speakable="true">
                <p>
                  Cleaning Duck Australia was built around a clear promise: deliver inspection-ready,
                  handover-quality cleaning that tenants, property managers, and builders across South East
                  Queensland can rely on without hesitation.
                </p>
                <p>
                  Today we focus on three core services:{' '}
                  <strong>Bond / End of Lease Cleaning</strong> (known across the region as trusted{' '}
                  <strong>Bond Cleaners</strong> with a <strong>100% Bond-Back Guarantee</strong>),{' '}
                  <strong>Post Construction Cleaning</strong>, and <strong>Pre Sale Cleaning</strong> — alongside
                  our Interior <strong>Carpet Cleaning</strong> and <strong>Upholstery Cleaning</strong> services.
                </p>
                <p>
                  From inner-city Brisbane apartments to Gold Coast coastal homes and Sunshine Coast new
                  builds, our insured, uniformed technicians bring commercial-grade equipment and strict
                  checklists to every single job.
                </p>
              </div>
              <div className="flex gap-4 mt-8">
                <Link to="/request-quote" className="btn-primary">Get Free Quote</Link>
                <Link to="/services/end-of-lease-cleaning" className="btn-outline-primary">Bond Guarantee</Link>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 40 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <div className="relative rounded-3xl overflow-hidden aspect-[4/3] shadow-card-lg">
                <img
                  src={publicAsset('/images/BondEnd of lease/cda-bond-07.jpg')}
                  alt="Cleaning Duck Australia bond cleaning result"
                  className="w-full h-full object-cover"
                  loading="lazy"
                  onError={(e) => { e.target.src = publicAsset('/images/BondEnd of lease/IMG_3259.jpg'); }}
                />
                {/* ABN badge */}
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-xl px-4 py-3 shadow">
                  <div className="text-xs text-neutral-500">Registered Australian Business</div>
                  <div className="text-sm font-bold text-primary">ABN {BRAND.abn}</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section bg-neutral-50">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="section-label">Our Values</span>
            <h2 className="section-title mt-2">What We Stand For</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="card text-center group"
              >
                <div className="text-5xl mb-4">{v.icon}</div>
                <h3 className="font-bold text-primary text-lg mb-2 group-hover:text-accent transition-colors">{v.title}</h3>
                <p className="text-neutral-500 text-sm leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="section bg-primary">
        <div className="container-custom">
          <div className="text-center mb-12">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-accent mb-3 px-4 py-1.5 rounded-full bg-accent/20">Our Journey</span>
            <h2 className="text-3xl md:text-4xl font-bold text-white">Growing Across Brisbane, Gold Coast &amp; Sunshine Coast</h2>
          </div>
          <div className="max-w-2xl mx-auto">
            {milestones.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex gap-5 mb-8"
              >
                <div className="flex flex-col items-center">
                  <div className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center font-bold text-xs flex-shrink-0">{m.year.slice(2)}</div>
                  {i < milestones.length - 1 && <div className="w-0.5 h-full bg-white/20 mt-2" />}
                </div>
                <div className="pb-8">
                  <div className="text-accent text-sm font-bold mb-1">{m.year}</div>
                  <p className="text-white/80 text-sm leading-relaxed">{m.event}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <QuoteFormSection />
    </>
  );
};

export default AboutPage;
