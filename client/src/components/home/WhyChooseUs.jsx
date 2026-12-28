import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { publicAsset } from '../../utils/pathHelpers';

const features = [
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
    title: '100% Bond-Back Guarantee',
    description: 'If your property manager reports a cleaning issue in writing within 7 days of the clean, we return within 3 days and fix it free of charge.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    title: 'REIQ-Approved Bond Checklists',
    description: 'Every bond clean follows real estate agency standards across Brisbane, Gold Coast & Sunshine Coast from oven to skirting boards.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
      </svg>
    ),
    title: 'Post Construction & Pre Sale Experts',
    description: 'Equipped for builder handover dust, paint overspray, and photo-ready pre-sale property presentation plus carpet & upholstery care.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
      </svg>
    ),
    title: 'Fully Insured & Vetted Team',
    description: 'Public liability insured, police-checked technicians who bring all commercial-grade tools and safe cleaning solutions.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Transparent Upfront Quotes',
    description: 'Fixed, itemised pricing with zero hidden fees. You know the exact cost before our team arrives on site.',
  },
  {
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    title: 'Fast Turnaround & Same-Week Slots',
    description: 'Urgent lease-end deadline or builder handover date? We accommodate tight schedules 7 days a week across Queensland.',
  },
];

const WhyChooseUs = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section className="section bg-white relative overflow-hidden" aria-label="Why choose Cleaning Duck Australia" id="why-choose-us" ref={ref}>
      {/* Subtle graphic decorations */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-orange-50 rounded-full blur-[80px] -translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-50/70 rounded-full blur-[100px] translate-y-1/3 translate-x-1/3 pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left — image/visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-card-lg aspect-[4/3]">
              <img
                src={publicAsset('/images/BondEnd of lease/cda-bond-08.jpg')}
                alt="Spotless bond cleaning inspection result by Cleaning Duck Australia"
                className="w-full h-full object-cover"
                loading="eager"
                width="600" height="450"
                onError={(e) => {
                  e.target.src = publicAsset('/images/BondEnd of lease/IMG_3067.jpg');
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/35 to-transparent" />

              {/* Floating stat card */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="absolute bottom-4 right-4 glass-dark rounded-2xl px-4 py-3 shadow-lg border border-white/10"
              >
                <div className="text-2xl font-bold text-white">100%</div>
                <div className="text-white/75 text-xs">Bond-Back Guarantee</div>
                <div className="flex gap-0.5 mt-1">
                  {'★★★★★'.split('').map((s, i) => <span key={i} className="text-yellow-400 text-sm">{s}</span>)}
                </div>
              </motion.div>

              {/* Experience badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="absolute top-4 left-4 bg-accent text-white rounded-2xl px-4 py-3 shadow-lg"
              >
                <div className="text-xl font-bold">745+</div>
                <div className="text-white/85 text-xs">Bond &amp; Builder Cleans</div>
              </motion.div>
            </div>
          </motion.div>

          {/* Right — content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <span className="section-label">Why Choose Us</span>
            <h2 className="section-title mt-2 mb-4">
              Your Bond, Post Construction &amp; Pre Sale Specialists
            </h2>
            <p className="text-neutral-500 leading-relaxed mb-8" data-speakable="true">
              Cleaning Duck Australia is recognised across Brisbane, Gold Coast, and the Sunshine Coast
              as a trusted <strong>cleaning team</strong> backed by a{' '}
              <strong>100% Bond-Back Guarantee</strong>, as well as a trusted partner for{' '}
              <strong>Post Construction Cleaning</strong>, <strong>Pre Sale Cleaning</strong>,
              and Interior <strong>Carpet &amp; Upholstery Cleaning</strong>.
            </p>

            <div className="grid sm:grid-cols-2 gap-5">
              {features.map((feature, i) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.4, delay: 0.3 + i * 0.08 }}
                  className="flex gap-3 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="font-semibold text-primary text-sm mb-1">{feature.title}</h3>
                    <p className="text-neutral-500 text-xs leading-relaxed">{feature.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-3 sm:gap-4">
              <Link to="/request-quote" className="btn-primary text-center">Get Free Bond Quote</Link>
              <Link to="/services/end-of-lease-cleaning" className="btn-outline-primary text-center">See Bond Checklist</Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
