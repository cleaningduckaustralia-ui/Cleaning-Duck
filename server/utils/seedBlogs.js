const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Blog = require('../models/Blog');

// Load env vars
dotenv.config({ path: __dirname + '/../.env' });

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const blogs = [
  {
    title: 'Bond Cleaning Brisbane: How Our 100% Bond-Back Guarantee Works',
    slug: 'bond-cleaning-brisbane-100-bond-back-guarantee',
    category: 'Bond Cleaning',
    content: `<p>Getting your full rental bond back in Brisbane comes down to meeting the exact exit inspection standards set by Queensland property managers and the RTA. Whether you are vacating in <strong>New Farm, Teneriffe, Fortitude Valley, West End, South Brisbane, Chermside, Carindale, Mount Gravatt, Sunnybank, Toowong, or Indooroopilly</strong>, our Bond Cleaning checklist covers every room top to bottom.</p><h2>100% Bond-Back Guarantee</h2><p>If your property manager flags any cleaning item within 72 hours of exit inspection, Cleaning Duck Australia returns and re-cleans it free of charge.</p>`,
    excerpt: 'Moving out in New Farm, West End, Chermside, or Carindale? Learn how Cleaning Duck Australia’s REIQ-approved bond clean and 72-hour free re-clean guarantee protect 100% of your rental bond.',
    tags: ['Bond Cleaning', 'Brisbane', '100% Bond-Back Guarantee', 'End of Lease'],
    isPublished: true,
    seo: {
      title: 'Bond Cleaning Brisbane | 100% Bond-Back Guarantee',
      description: 'Complete guide to Bond Cleaning across Brisbane suburbs with Cleaning Duck Australia’s 100% Bond-Back Guarantee and REIQ inspection checklist.',
      keywords: ['bond cleaner Brisbane', 'bond cleaning Brisbane', '100% bond back guarantee Brisbane'],
    },
  },
  {
    title: 'End of Lease Cleaning Gold Coast Suburbs: Real Estate Inspection Checklist (Surfers Paradise to Coolangatta)',
    slug: 'end-of-lease-cleaning-gold-coast-suburbs-checklist',
    category: 'Bond Cleaning',
    content: `<p>Gold Coast rental properties from <strong>Coomera, Helensvale, and Hope Island</strong> to <strong>Southport, Surfers Paradise, Broadbeach, Robina, Burleigh Heads, Palm Beach, and Coolangatta</strong> require thorough removal of coastal salt haze, sand in tracks, oven grease, and bathroom soap scum.</p><p>Backed by our <strong>100% Bond-Back Guarantee</strong>, Cleaning Duck Australia helps Gold Coast tenants pass inspection first time.</p>`,
    excerpt: 'Vacating a rental in Surfers Paradise, Broadbeach, Southport, Robina, Burleigh Heads, or Coomera? Follow our Gold Coast real estate bond cleaning checklist backed by a 100% Bond-Back Guarantee.',
    tags: ['Bond Cleaning', 'Gold Coast', 'End of Lease', '100% Bond-Back Guarantee'],
    isPublished: true,
    seo: {
      title: 'End of Lease Cleaning Gold Coast | 100% Bond-Back Guarantee',
      description: 'Gold Coast bond cleaning checklist for Surfers Paradise, Broadbeach, Southport, Robina, Burleigh Heads & Coomera. 100% Bond-Back Guarantee.',
      keywords: ['bond cleaning Gold Coast', 'end of lease cleaning Surfers Paradise', 'bond cleaner Robina'],
    },
  },
  {
    title: 'Bond Cleaning Sunshine Coast: Passing Exit Inspections from Caloundra to Noosa',
    slug: 'bond-cleaning-sunshine-coast-caloundra-maroochydore-noosa',
    category: 'Bond Cleaning',
    content: `<p>From coastal units in <strong>Mooloolaba, Maroochydore, Coolum Beach, and Noosa Heads</strong> to family estates in <strong>Caloundra, Aura, Birtinya, Kawana Waters, Sippy Downs, Buderim, and Nambour</strong>, our Sunshine Coast bond cleaners deliver inspection-ready results backed by a 100% Bond-Back Guarantee.</p>`,
    excerpt: 'Moving out in Maroochydore, Mooloolaba, Caloundra, Aura, Buderim, or Noosa? Here is what Sunshine Coast property managers check before releasing your bond.',
    tags: ['Bond Cleaning', 'Sunshine Coast', 'End of Lease', '100% Bond-Back Guarantee'],
    isPublished: true,
    seo: {
      title: 'Bond Cleaning Sunshine Coast | Caloundra, Maroochydore & Noosa',
      description: 'Bond cleaning across Sunshine Coast suburbs including Caloundra, Aura, Maroochydore, Mooloolaba, Buderim & Noosa with 100% Bond-Back Guarantee.',
      keywords: ['bond cleaning Sunshine Coast', 'end of lease cleaning Maroochydore', 'bond cleaner Noosa'],
    },
  },
  {
    title: 'Top 10 Reasons Brisbane, Gold Coast & Sunshine Coast Tenants Lose Bond Money (And How to Avoid Them)',
    slug: 'top-10-reasons-tenants-lose-bond-qld',
    category: 'Bond Cleaning',
    content: `<p>Across Brisbane, Gold Coast, and the Sunshine Coast, tenants most commonly lose bond over oven racks, rangehood filters, window tracks, shower glass water spots, exhaust fans, skirting boards, and wall marks. Hiring a dedicated Bond Cleaner with a 100% Bond-Back Guarantee prevents costly deductions.</p>`,
    excerpt: 'Avoid costly bond deductions in Queensland. Discover the 10 most common exit inspection fails across Brisbane, Gold Coast & Sunshine Coast.',
    tags: ['Bond Cleaning', 'Brisbane', 'Gold Coast', 'Sunshine Coast'],
    isPublished: true,
    seo: {
      title: 'Top 10 Reasons QLD Tenants Lose Bond Money | Cleaning Duck Australia',
      description: 'Avoid rental bond deductions in Brisbane, Gold Coast & Sunshine Coast. See the top 10 exit cleaning traps and our 100% Bond-Back Guarantee.',
      keywords: ['lose bond money Queensland', 'bond cleaning traps Brisbane', 'bond cleaner QLD'],
    },
  },
  {
    title: 'Pre Sale Cleaning Guide: How to Prep Your Home for Listing Photos & Open Homes in SEQ',
    slug: 'pre-sale-cleaning-guide-brisbane-gold-coast-sunshine-coast',
    category: 'Pre Sale',
    content: `<p><strong>Pre Sale Cleaning</strong> prepares kitchens, bathrooms, windows, floors, and living spaces for listing photography and buyer open homes across Brisbane, Gold Coast, and the Sunshine Coast.</p>`,
    excerpt: 'Learn how Pre Sale Cleaning boosts listing photography, open-home appeal, and buyer offers across Brisbane, Gold Coast & Sunshine Coast.',
    tags: ['Pre Sale', 'Brisbane', 'Gold Coast', 'Sunshine Coast', 'Open Home'],
    isPublished: true,
    seo: {
      title: 'Pre Sale Cleaning Brisbane, Gold Coast & Sunshine Coast',
      description: 'Complete guide to Pre Sale Cleaning for homeowners & agents across Brisbane, Gold Coast & Sunshine Coast.',
      keywords: ['pre sale cleaning Brisbane', 'pre sale cleaning Gold Coast', 'pre sale cleaning Sunshine Coast'],
    },
  },
  {
    title: 'Post Construction Cleaning Checklist for New Builds & Renovations in Brisbane',
    slug: 'post-construction-cleaning-checklist-brisbane-builders',
    category: 'Post Construction',
    content: `<p>Our Brisbane post-construction builder clean removes fine silica and plaster dust, paint splatters, silicone smears, builder stickers, and grout haze so new homes and renovations in Paddington, Newstead, Chermside, Carindale, and Springfield are handover-ready.</p>`,
    excerpt: 'See our post construction builder clean checklist covering fine silica dust, paint flecks, stickers, and grout haze.',
    tags: ['Post Construction', 'Brisbane', 'Builder Clean', 'Handover'],
    isPublished: true,
    seo: {
      title: 'Post Construction Cleaning Checklist Brisbane | Builder Clean Pros',
      description: 'Detailed Post Construction Cleaning checklist for Brisbane builders & homeowners: silica dust removal, paint splatters, window detailing & grout haze cleaning.',
      keywords: ['post construction cleaning Brisbane', 'builder clean Brisbane', 'after renovation cleaning Brisbane'],
    },
  },
  {
    title: 'Post Construction & Builder Handover Cleaning on the Gold Coast: Protecting New Finishes',
    slug: 'post-construction-cleaning-gold-coast-builder-handover',
    category: 'Post Construction',
    content: `<p>From Coomera and Hope Island estates to Surfers Paradise and Broadbeach apartments, our Gold Coast post-construction team uses non-scratch blades and pH-neutral solutions to protect engineered stone, matte black tapware, and frameless glass.</p>`,
    excerpt: 'Learn how specialist post construction cleaning on the Gold Coast protects stone, glass, and tapware during builder handovers.',
    tags: ['Post Construction', 'Gold Coast', 'Builder Clean'],
    isPublished: true,
    seo: {
      title: 'Post Construction Cleaning Gold Coast | Builder Handover Specialists',
      description: 'Safe post construction and builder handover cleaning across Gold Coast suburbs including Surfers Paradise, Broadbeach, Hope Island, Robina & Coomera.',
      keywords: ['post construction cleaning Gold Coast', 'builder clean Gold Coast'],
    },
  },
  {
    title: 'Interior Carpet & Upholstery Cleaning: Why It Pairs Perfectly With Bond & Pre Sale Cleans',
    slug: 'carpet-upholstery-cleaning-bond-pre-sale-seq',
    category: 'Interior',
    content: `<p>Hot water extraction Carpet Cleaning and Upholstery Cleaning refresh carpets, sofas, and dining chairs for end-of-lease inspections and pre-sale open homes across Brisbane, Gold Coast, and the Sunshine Coast.</p>`,
    excerpt: 'Learn how Interior Carpet & Upholstery steam cleaning completes your Bond or Pre Sale clean.',
    tags: ['Interior', 'Carpet Cleaning', 'Upholstery Cleaning', 'Sunshine Coast'],
    isPublished: true,
    seo: {
      title: 'Carpet & Upholstery Cleaning Brisbane, Gold Coast & Sunshine Coast',
      description: 'Interior Carpet Cleaning and Upholstery Cleaning across Brisbane, Gold Coast & Sunshine Coast.',
      keywords: ['carpet cleaning Brisbane', 'upholstery cleaning Gold Coast'],
    },
  },
  {
    title: 'Brisbane Apartment Bond Cleaning Guide: CBD, Fortitude Valley, West End & South Brisbane',
    slug: 'brisbane-apartment-bond-cleaning-guide-cbd-west-end',
    category: 'Bond Cleaning',
    content: `<p>High-rise moves in Brisbane CBD, Fortitude Valley, Newstead, West End, and South Brisbane require attention to floor-to-ceiling balcony glass, Euro laundry lint traps, and rangehood filters—all covered under our 100% Bond-Back Guarantee.</p>`,
    excerpt: 'Moving out of a high-rise unit in Brisbane CBD, Fortitude Valley, Newstead, West End, or Kangaroo Point? Get your bond back.',
    tags: ['Bond Cleaning', 'Brisbane', 'Apartments', '100% Bond-Back Guarantee'],
    isPublished: true,
    seo: {
      title: 'Brisbane Apartment Bond Cleaning Guide | CBD, Valley & West End',
      description: 'Apartment end-of-lease cleaning guide for Brisbane CBD, Fortitude Valley, Newstead, West End & South Brisbane with 100% Bond-Back Guarantee.',
      keywords: ['apartment bond cleaning Brisbane', 'end of lease cleaning Brisbane CBD'],
    },
  },
];

const seedBlogs = async () => {
  try {
    const User = require('../models/User');
    const admin = await User.findOne({ role: 'admin' }) || await User.findOne({ role: 'superadmin' });
    const authorId = admin ? admin._id : new mongoose.Types.ObjectId();

    const blogsWithAuthorAndImage = blogs.map((b) => {
      let imageUrl = '/images/BondEnd of lease/cda-bond-07.jpg';
      if (b.category === 'Post Construction') imageUrl = '/images/Post construction/cda-post-01.jpg';
      if (b.category === 'Pre Sale') imageUrl = '/images/Presale/cda-presale-01.jpg';
      if (b.category === 'Interior') imageUrl = '/images/Carpet cleaning/PHOTO-2026-02-09-16-12-53.jpg';

      return {
        ...b,
        author: authorId,
        publishedAt: new Date(),
        featuredImage: { url: imageUrl, alt: b.title },
      };
    });

    await Blog.deleteMany();
    await Blog.insertMany(blogsWithAuthorAndImage);
    console.log(`✅ ${blogsWithAuthorAndImage.length} Focused Cleaning Blogs Seeded Successfully`);
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedBlogs();
