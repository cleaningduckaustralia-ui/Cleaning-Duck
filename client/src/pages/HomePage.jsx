import SEOHead from '../components/common/SEOHead';
import Hero from '../components/home/Hero';
import StatsCounter from '../components/home/StatsCounter';
import ServicesGrid from '../components/home/ServicesGrid';
import WhyChooseUs from '../components/home/WhyChooseUs';
import GalleryMarquee from '../components/home/GalleryMarquee';
import TestimonialsSlider from '../components/home/TestimonialsSlider';
import ServiceAreasSection from '../components/home/ServiceAreasSection';
import FAQAccordion from '../components/home/FAQAccordion';
import CTABanner from '../components/home/CTABanner';
import { generateBreadcrumbSchema } from '../utils/seoData';

const HomePage = () => {
  const breadcrumb = generateBreadcrumbSchema([{ name: 'Home', path: '/' }]);

  return (
    <>
      <SEOHead
        title={null}
        description="Brisbane, Gold Coast & Sunshine Coast's trusted Full Bond Cleaners with a 100% Full Bond-Back Guarantee. Specialists in Bond / End of Lease Cleaning, Pre-Construction Cleaning & Post-Construction Cleaning. Call 0430 614 643."
        keywords={[
          'full bond cleaner Brisbane',
          'bond cleaning Brisbane',
          'end of lease cleaning Brisbane',
          '100% bond back guarantee',
          'bond cleaning Gold Coast',
          'bond cleaning Sunshine Coast',
          'pre construction cleaning Brisbane',
          'post construction cleaning Brisbane',
          'builder clean Gold Coast',
          'builder clean Sunshine Coast',
        ]}
        canonical="/"
        structuredData={[breadcrumb]}
        speakableSelectors={['.hero-headline', '[data-speakable="true"]', '.section-title']}
      />
      <main>
        <Hero />
        <StatsCounter />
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
