import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import api from '../../services/api';
import { generateFAQSchema } from '../../utils/seoData';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';

const fallbackFAQs = [
  {
    _id: '1',
    question: 'How does your 100% Bond-Back Guarantee work?',
    answer: 'We clean to strict REIQ real estate inspection checklists across Brisbane, Logan, Gold Coast, and the Sunshine Coast. If your property manager or landlord reports a cleaning issue in writing within 7 days of the clean, we return within 3 days and fix it free of charge. This covers the items in your agreed clean.',
  },
  {
    _id: '2',
    question: 'What is included in a Bond / End of Lease Clean?',
    answer: 'Our bond clean covers every room top to bottom: kitchen (oven, rangehood, stovetop, cupboards inside and out), bathrooms and toilets scrubbed and descaled, interior windows, tracks and sills, skirting boards, light switches, fans, wall spot cleaning, and all floors vacuumed and mopped.',
  },
  {
    _id: '3',
    question: 'What is included in Post Construction and Pre Sale Cleaning?',
    answer: 'Post Construction Cleaning is a detailed builder handover clean removing fine silica and plaster dust, paint splatters, silicone smears, stickers, and grout haze. Pre Sale Cleaning prepares your property to look spotless for real estate photography, open homes, and buyer inspections.',
  },
  {
    _id: '4',
    question: 'Do you also offer Interior Carpet and Upholstery Cleaning?',
    answer: 'Yes! Alongside our 3 core services, we provide hot water extraction Carpet Cleaning and Upholstery Cleaning for lounges, sofas, and chairs—available standalone or bundled with your Bond or Pre Sale clean.',
  },
  {
    _id: '5',
    question: 'Which suburbs in Brisbane, Logan, the Gold Coast and Sunshine Coast do you service?',
    answer: 'We cover all Greater Brisbane suburbs (including CBD, New Farm, West End, Chermside, Carindale, Logan, and Ipswich), Gold Coast (Surfers Paradise, Broadbeach, Southport, Robina, Coomera to Coolangatta), and Sunshine Coast (Maroochydore, Mooloolaba, Caloundra, Aura, Buderim, Noosa).',
  },
  {
    _id: '6',
    question: 'How quickly can I get a quote and book?',
    answer: 'Submit our online quote form or call 0430 614 643. We respond within 2 business hours with an upfront, fixed quote and offer same-week availability for urgent move-out, open-home, or builder handover deadlines.',
  },
];

const FAQItem = ({ faq, isOpen, onToggle }) => (
  <div className={`faq-item ${isOpen ? 'open' : ''}`}>
    <button
      onClick={onToggle}
      className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 rounded-xl"
      aria-expanded={isOpen}
      id={`faq-q-${faq._id}`}
      aria-controls={`faq-a-${faq._id}`}
    >
      <span className={`font-semibold text-sm md:text-base faq-question transition-colors ${isOpen ? 'text-primary' : 'text-neutral-800'}`}>
        {faq.question}
      </span>
      <span className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all duration-300 ${isOpen ? 'bg-primary text-white rotate-45' : 'bg-neutral-100 text-neutral-500'}`}>
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
        </svg>
      </span>
    </button>

    <AnimatePresence initial={false}>
      {(
        <motion.div
          id={`faq-a-${faq._id}`}
          role="region"
          aria-labelledby={`faq-q-${faq._id}`}
          initial={false}
          animate={isOpen ? { height: 'auto', opacity: 1, visibility: 'visible' } : { height: 0, opacity: 0, transitionEnd: { visibility: 'hidden' } }}
          transition={{ duration: 0.3, ease: 'easeInOut' }}
          className="overflow-hidden"
        >
          <p className="px-6 pb-5 text-neutral-600 text-sm leading-relaxed">
            {faq.answer}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  </div>
);

const FAQAccordion = ({ limit, featured }) => {
  const [faqs, setFaqs]   = useState(fallbackFAQs);
  const [open, setOpen]   = useState(null);
  const { ref, inView }   = useInView({ triggerOnce: true, threshold: 0.1 });

  useEffect(() => {
    const params = new URLSearchParams();
    if (featured) params.set('featured', 'true');
    api.get(`/faqs?${params}`).then(({ data }) => {
      if (data.data?.length) {
        const relevant = data.data.filter(
          (f) => !/roof|gutter|solar|pressure|exterior house|spring|pre-construction/i.test(`${f.question} ${f.answer}`)
        );
        // Keep our own bond answers and add any others saved in the admin.
        const known = new Set(fallbackFAQs.map((f) => f.question));
        setFaqs([...fallbackFAQs, ...relevant.filter((f) => !known.has(f.question))]);
      }
    }).catch(() => {});
  }, [featured]);

  const displayed = limit ? faqs.slice(0, limit) : faqs;
  const faqSchema = generateFAQSchema(displayed);

  return (
    <section className="section bg-neutral-50 relative overflow-hidden" aria-label="Frequently asked questions" id="faq" ref={ref}>
      {/* Background decoration */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-orange-100/40 rounded-full blur-[100px] translate-y-1/3 translate-x-1/3 pointer-events-none" />
      <div className="absolute top-0 left-0 w-80 h-80 bg-blue-100/30 rounded-full blur-[80px] -translate-y-1/3 -translate-x-1/3 pointer-events-none" />

      <Helmet>
        <script type="application/ld+json">{JSON.stringify(faqSchema)}</script>
      </Helmet>

      <div className="container-custom max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="section-label">FAQ</span>
          <h2 className="section-title mt-2">Frequently Asked Questions</h2>
          <p className="section-subtitle mx-auto mt-4">
            Everything you need to know about our Bond Cleaning, Post Construction Cleaning, Pre Sale Cleaning, and Interior Carpet &amp; Upholstery Cleaning across Brisbane, Logan, Gold Coast &amp; Sunshine Coast.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-3"
        >
          {displayed.map((faq) => (
            <FAQItem
              key={faq._id}
              faq={faq}
              isOpen={open === faq._id}
              onToggle={() => setOpen(open === faq._id ? null : faq._id)}
            />
          ))}
        </motion.div>

        {limit && (
          <div className="text-center mt-8">
            <Link to="/contact" className="btn-outline-primary inline-flex">
              Have more questions? Contact us
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default FAQAccordion;
