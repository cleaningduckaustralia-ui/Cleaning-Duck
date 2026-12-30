import EarlyBookingBanner from '../components/common/EarlyBookingBanner';
import SEOHead from '../components/common/SEOHead';
import Hero from '../components/home/Hero';
import TrustedBy from '../components/home/TrustedBy';
import EstimateAndQuote from '../components/home/EstimateAndQuote';
import StatsCounter from '../components/home/StatsCounter';
import ServicesGrid from '../components/home/ServicesGrid';
import WhyChooseUs from '../components/home/WhyChooseUs';
import GalleryMarquee from '../components/home/GalleryMarquee';
import TestimonialsSlider from '../components/home/TestimonialsSlider';
import ServiceAreasSection from '../components/home/ServiceAreasSection';
import FAQAccordion from '../components/home/FAQAccordion';
import CTABanner from '../components/home/CTABanner';
import { generateBreadcrumbSchema } from '../utils/seoData';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const breadcrumb = generateBreadcrumbSchema([{ name: 'Home', path: '/' }]);

  return (
    <>
      <SEOHead
        title={null}
        description="Bond, pre sale and post construction cleaning in Brisbane, Logan, the Gold Coast and Sunshine Coast. 100% Bond-Back Guarantee. Call 0430 614 643 for a free quote."
        keywords={[
          'bond cleaner Brisbane',
          'bond cleaning Brisbane',
          'end of lease cleaning Brisbane',
          '100% bond back guarantee',
          'bond cleaning Gold Coast',
          'bond cleaning Sunshine Coast',
          'post construction cleaning Brisbane',
          'pre sale cleaning Brisbane',
          'carpet cleaning Brisbane',
          'upholstery cleaning Brisbane',
        ]}
        canonical="/"
        structuredData={[breadcrumb]}
        speakableSelectors={['.hero-headline', '[data-speakable="true"]', '.section-title']}
      />
      <main>
        <Hero />
        <TrustedBy />
        <StatsCounter />
        <EstimateAndQuote />

        {/* Early Booking Discount Promo Banner on Homepage */}
        <section className="py-12 bg-gradient-to-b from-orange-50/70 to-white" aria-label="Early Booking Discount">
          <div className="container-custom max-w-5xl">
            <Link
              to="/request-quote"
              className="block rounded-3xl overflow-hidden shadow-xl border border-orange-200/70 hover:shadow-2xl transition-all duration-300 group"
              aria-label="Claim Early Booking Discount — Book Ahead Save More"
            >
              <EarlyBookingBanner />
            </Link>
          </div>
        </section>

        <ServicesGrid />
        <WhyChooseUs />
        <GalleryMarquee />
        <TestimonialsSlider />
        <ServiceAreasSection />
        <FAQAccordion limit={6} featured />
        <CTABanner />
      </main>
    </>
  );
};

export default HomePage;
