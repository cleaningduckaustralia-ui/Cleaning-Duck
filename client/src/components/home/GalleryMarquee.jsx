import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { publicAsset } from '../../utils/pathHelpers';

const galleryImages = [
  {
    src: publicAsset('/images/BondEnd of lease/IMG_3067.jpg'),
    alt: 'Bond cleaning spotless kitchen and oven in Brisbane',
    label: 'Bond / End of Lease Cleaning',
  },
  {
    src: publicAsset('/images/Post construction/IMG_3239.jpg'),
    alt: 'Post-construction builder clean on new residential build',
    label: 'Post-Construction Cleaning',
  },
  {
    src: publicAsset('/images/BondEnd of lease/IMG_2811.jpg'),
    alt: 'Full bond clean bathroom sanitisation Gold Coast',
    label: 'Full Bond Clean — Bathroom',
  },
  {
    src: publicAsset('/images/Post construction/IMG_3240.jpg'),
    alt: 'Pre-construction and handover surface detailing',
    label: 'Pre & Post-Construction Clean',
  },
  {
    src: publicAsset('/images/BondEnd of lease/IMG_3259.jpg'),
    alt: 'Real estate inspection-ready end of lease clean',
    label: '100% Bond-Back Ready',
  },
  {
    src: publicAsset('/images/Post construction/IMG_3241.jpg'),
    alt: 'New build floor and joinery construction clean',
    label: 'Builder Handover Clean',
  },
  {
    src: publicAsset('/images/BondEnd of lease/IMG_3398.jpg'),
    alt: 'End of lease kitchen cabinetry and benchtop detailing',
    label: 'End of Lease Kitchen Detail',
  },
  {
    src: publicAsset('/images/Post construction/IMG_3252.jpg'),
    alt: 'Post-renovation dust and paint splatter removal',
    label: 'Renovation & Builder Clean',
  },
  {
    src: publicAsset('/images/BondEnd of lease/IMG_3016.jpg'),
    alt: 'Bond cleaning shower glass and tile scrub Sunshine Coast',
    label: 'Bond Clean — Shower & Tiles',
  },
  {
    src: publicAsset('/images/Post construction/IMG_3450.jpg'),
    alt: 'Post-construction window and floor finish Brisbane',
    label: 'Construction Site Finish',
  },
];

// Double list for seamless infinite scroll
const row1 = [...galleryImages, ...galleryImages];
const row2 = [...galleryImages.slice(4), ...galleryImages, ...galleryImages.slice(0, 4)];

const GalleryCard = ({ image }) => (
  <div
    className="gallery-card group flex-shrink-0 relative overflow-hidden rounded-2xl cursor-zoom-in"
    style={{ width: 280, height: 200 }}
  >
    <img
      src={image.src}
      alt={image.alt}
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      loading="lazy"
    />
    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
      <span className="text-white text-sm font-semibold">{image.label}</span>
    </div>
  </div>
);

const MarqueeRow = ({ images, reverse = false, speed = 40 }) => {
  const duration = `${images.length * speed}s`;
  return (
    <div className="marquee-outer overflow-hidden relative">
      <div
        className="absolute left-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to right, white, transparent)' }}
      />
      <div
        className="absolute right-0 top-0 bottom-0 w-24 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to left, white, transparent)' }}
      />
      <div
        className={`marquee-track flex gap-4 ${reverse ? 'marquee-reverse' : 'marquee-forward'}`}
        style={{ '--duration': duration }}
      >
        {images.map((img, i) => (
          <GalleryCard key={i} image={img} />
        ))}
      </div>
    </div>
  );
};

const GalleryMarquee = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section
      className="section bg-white overflow-hidden"
      aria-label="Our work gallery"
      id="gallery"
      ref={ref}
    >
      <div className="container-custom mb-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <span className="section-label">Our Work</span>
          <h2 className="section-title mt-2">Real Bond &amp; Construction Clean Results</h2>
          <p className="section-subtitle mx-auto mt-4">
            A glimpse of the bond-back and builder handover transformations we deliver across Brisbane, Gold Coast, and the Sunshine Coast.
          </p>
        </motion.div>
      </div>

      {/* Two marquee rows */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="space-y-4"
      >
        <MarqueeRow images={row1} reverse={false} speed={4} />
        <MarqueeRow images={row2} reverse={true} speed={5} />
      </motion.div>

      {/* CTA */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="container-custom mt-10 text-center"
      >
        <Link
          to="/gallery"
          className="btn-outline-primary inline-flex"
        >
          View Full Gallery
        </Link>
      </motion.div>
    </section>
  );
};

export default GalleryMarquee;
