import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Link } from 'react-router-dom';
import { publicAsset } from '../../utils/pathHelpers';

const galleryImages = [
  {
    src: publicAsset('/images/BondEnd of lease/cda-bond-07.jpg', 560),
    alt: 'Bond cleaning spotless kitchen and island in Brisbane',
    label: 'Bond / End of Lease Cleaning',
  },
  {
    src: publicAsset('/images/Post construction/cda-post-01.jpg', 560),
    alt: 'Post-construction builder clean on new residential kitchen',
    label: 'Post Construction Cleaning',
  },
  {
    src: publicAsset('/images/Presale/cda-presale-01.jpg', 560),
    alt: 'Pre-sale home presentation cleaning living area',
    label: 'Pre Sale Cleaning',
  },
  {
    src: publicAsset('/images/BondEnd of lease/cda-bond-08.jpg', 560),
    alt: 'Bond clean bathroom sanitisation Gold Coast',
    label: 'Bond Clean — Bathroom',
  },
  {
    src: publicAsset('/images/Presale/cda-presale-03.jpg', 560),
    alt: 'Pre-sale dining and kitchen presentation clean',
    label: 'Pre Sale — Open Home Ready',
  },
  {
    src: publicAsset('/images/Post construction/cda-post-03.jpg', 560),
    alt: 'New build kitchen and appliance post-construction clean',
    label: 'Builder Handover Clean',
  },
  {
    src: publicAsset('/images/BondEnd of lease/cda-bond-10.jpg', 560),
    alt: 'End of lease kitchen cabinetry and stone benchtop detailing',
    label: 'End of Lease Kitchen Detail',
  },
  {
    src: publicAsset('/images/Carpet cleaning/PHOTO-2026-02-09-16-12-53.jpg', 560),
    alt: 'Interior carpet steam cleaning Brisbane',
    label: 'Interior — Carpet Cleaning',
  },
  {
    src: publicAsset('/images/Upholstery/PHOTO-2026-02-09-16-11-51.jpg', 560),
    alt: 'Interior upholstery and lounge cleaning',
    label: 'Interior — Upholstery Cleaning',
  },
  {
    src: publicAsset('/images/BondEnd of lease/cda-bond-19.jpg', 560),
    alt: 'Bond cleaning shower glass and tile scrub Sunshine Coast',
    label: 'Bond Clean — Shower & Tiles',
  },
  {
    src: publicAsset('/images/Presale/cda-presale-05.jpg', 560),
    alt: 'Pre-sale bathroom presentation detail',
    label: 'Pre Sale — Bathroom Detail',
  },
  {
    src: publicAsset('/images/Post construction/cda-post-04.jpg', 560),
    alt: 'Post-construction new build kitchen and living clean',
    label: 'Post Construction Finish',
  },
];

// Double list for seamless infinite scroll
const row1 = [...galleryImages, ...galleryImages];
const row2 = [...galleryImages.slice(4), ...galleryImages, ...galleryImages.slice(0, 4)];

const GalleryCard = ({ image }) => (
  <div
    className="gallery-card group flex-shrink-0 relative overflow-hidden rounded-2xl cursor-zoom-in bg-neutral-100"
    style={{ width: 280, height: 200 }}
  >
    <img
      src={image.src}
      alt={image.alt}
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      loading="lazy"
      decoding="async"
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
          <h2 className="section-title mt-2">Real Cleaning Results Across Queensland</h2>
          <p className="section-subtitle mx-auto mt-4">
            A glimpse of our Bond / End of Lease, Post Construction, Pre Sale, and Interior Carpet &amp; Upholstery cleaning transformations across Brisbane, Logan, Gold Coast, and the Sunshine Coast.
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
