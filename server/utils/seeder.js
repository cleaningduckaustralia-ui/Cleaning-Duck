require('dotenv').config();
const mongoose = require('mongoose');

const User = require('../models/User');
const Service = require('../models/Service');
const Testimonial = require('../models/Testimonial');
const FAQ = require('../models/FAQ');
const Settings = require('../models/Settings');

const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('MongoDB connected for seeding...');
};

// ─── SEED DATA (Bond, Post Construction, Pre Sale & Interior Services) ───────

const services = [
  {
    title: 'Bond / End of Lease Cleaning',
    slug: 'end-of-lease-cleaning',
    shortDescription: 'Bond cleaning across Brisbane, Gold Coast & Sunshine Coast backed by our 100% Bond-Back Guarantee and REIQ checklist.',
    longDescription: '<p>Cleaning Duck Australia is recognised across Brisbane, Gold Coast, and the Sunshine Coast as a dedicated Bond Cleaner. Our end-of-lease cleaning follows strict REIQ real estate inspection checklists so you receive your bond refund stress-free—backed by our 100% Bond-Back Guarantee with a free 72-hour re-clean warranty.</p>',
    features: [
      '100% Bond-Back Guarantee (free 72-hour re-clean)',
      'Kitchen deep clean including oven, stove, rangehood & cupboards',
      'Bathroom and toilet scrubbing, descaling and sanitising',
      'Interior windows, tracks, flyscreens and sills cleaned',
      'Walls spot-cleaned for marks and scuffs, skirting boards wiped',
      'REIQ-compliant real estate inspection checklist',
    ],
    benefits: ['100% Bond-Back Guarantee', 'REIQ-approved checklist', 'Fully insured team', 'Free 72-hour re-clean if inspection flags anything'],
    icon: 'fa-house',
    pricing: { from: 'Call for quote', displayText: 'Free Quote', included: ['REIQ-compliant checklist', 'Oven clean', '100% Bond-Back Guarantee'] },
    serviceAreas: ['Brisbane', 'Gold Coast', 'Sunshine Coast', 'Logan', 'Ipswich'],
    faq: [
      { question: 'What is covered by your 100% Bond-Back Guarantee?', answer: 'If your property manager finds any cleaning issue within 72 hours of exit inspection, we return and re-clean it free of charge.' },
      { question: 'Do you follow REIQ real estate checklists?', answer: 'Yes, every bond clean covers all REIQ exit inspection areas across Brisbane, Gold Coast, and the Sunshine Coast.' },
    ],
    order: 1,
    isActive: true,
    isFeatured: true,
    seo: {
      title: 'Bond Cleaner Brisbane, Gold Coast & Sunshine Coast | 100% Bond-Back Guarantee',
      description: 'Trusted Bond Cleaners across Brisbane, Gold Coast & Sunshine Coast with a 100% Bond-Back Guarantee. Free quote — call 0430 614 643.',
      keywords: ['bond cleaner Brisbane', 'bond cleaning Brisbane', 'end of lease cleaning Gold Coast', 'bond cleaning Sunshine Coast'],
      speakable: ['.service-description', '.service-features'],
    },
  },
  {
    title: 'Post Construction Cleaning',
    slug: 'post-construction-cleaning',
    shortDescription: 'Handover-ready builder clean removing fine silica dust, paint splatters, adhesives & grout haze across Brisbane, Gold Coast & Sunshine Coast.',
    longDescription: '<p>After construction or renovation finishes, fine plaster and silica dust, paint splatters, silicone smears, and adhesive labels settle across every surface. Our post-construction cleaning team delivers a scratch-free, showroom handover clean across Brisbane, Gold Coast, and the Sunshine Coast.</p>',
    features: [
      'HEPA fine silica & plaster dust extraction',
      'Non-scratch paint splatter, silicone & sticker removal',
      'Window, glass & sliding track detailing',
      'Floor scrub & tile grout haze removal',
      'New kitchen, joinery & bathroom sanitisation',
    ],
    benefits: ['Handover-ready finish', 'Safe on new stone & tapware', 'Builder standard compliance', 'Rapid turnaround'],
    icon: 'fa-helmet-safety',
    pricing: { from: 'Call for quote', displayText: 'Free Quote', included: ['Fine dust removal', 'Paint & sticker removal', 'Handover polish'] },
    serviceAreas: ['Brisbane', 'Gold Coast', 'Sunshine Coast', 'Logan', 'Ipswich'],
    faq: [
      { question: 'What is included in a Post Construction / Builder Clean?', answer: 'Fine dust removal, non-scratch paint and sticker removal, window/track detailing, cabinetry, bathrooms, and floor/grout haze cleaning.' },
    ],
    order: 2,
    isActive: true,
    isFeatured: true,
    seo: {
      title: 'Post Construction Cleaning Brisbane, Gold Coast & Sunshine Coast | Builder Clean',
      description: 'Professional post construction and builder handover cleaning in Brisbane, Gold Coast & Sunshine Coast. Free quote — call 0430 614 643.',
      keywords: ['post construction cleaning Brisbane', 'builder clean Gold Coast', 'post construction cleaning Sunshine Coast'],
      speakable: ['.service-description', '.service-features'],
    },
  },
  {
    title: 'Pre Sale Cleaning',
    slug: 'pre-sale-cleaning',
    shortDescription: 'Presentation-ready pre-sale cleaning for photography, open homes & faster sales across Brisbane, Gold Coast & Sunshine Coast.',
    longDescription: '<p>Our Pre Sale Cleaning service prepares homes and apartments for listing photography, open homes, and buyer inspections across Brisbane, Gold Coast, and the Sunshine Coast.</p>',
    features: [
      'Full interior presentation deep clean',
      'Kitchen, oven, rangehood & stone benchtops',
      'Bathrooms, mirrors & shower screens',
      'Interior windows, tracks & skirting boards',
      'Optional carpet & upholstery steam clean add-on',
    ],
    benefits: ['Photo-ready presentation', 'Stronger buyer impressions', 'Flexible pre-listing scheduling', 'Brisbane, GC & Sunshine Coast coverage'],
    icon: 'fa-house-chimney',
    pricing: { from: 'Call for quote', displayText: 'Free Quote', included: ['Deep interior clean', 'Windows & tracks', 'Photo-ready finish'] },
    serviceAreas: ['Brisbane', 'Gold Coast', 'Sunshine Coast', 'Logan', 'Ipswich'],
    faq: [
      { question: 'When should Pre Sale Cleaning be booked?', answer: '1–2 days before listing photography or your first open home inspection.' },
    ],
    order: 3,
    isActive: true,
    isFeatured: true,
    seo: {
      title: 'Pre Sale Cleaning Brisbane, Gold Coast & Sunshine Coast | Open Home Ready',
      description: 'Professional pre-sale cleaning for photography & open homes across Brisbane, Gold Coast & Sunshine Coast. Call 0430 614 643.',
      keywords: ['pre sale cleaning Brisbane', 'pre sale cleaning Gold Coast', 'pre sale cleaning Sunshine Coast'],
      speakable: ['.service-description', '.service-features'],
    },
  },
  {
    title: 'Carpet Cleaning',
    slug: 'carpet-cleaning',
    shortDescription: 'Interior hot water extraction carpet steam cleaning removing stains, allergens & pet odours.',
    longDescription: '<p>Deep steam carpet cleaning across Brisbane, Gold Coast & Sunshine Coast — standalone or bundled with Bond and Pre Sale cleans.</p>',
    features: ['Hot water extraction (steam cleaning)', 'Stain & traffic pre-treatment', 'Pet odour & urine treatment', 'Fast 2–4 hour drying'],
    benefits: ['Removes deep stains & bacteria', 'Bond inspection compliant', 'Eco-friendly solutions'],
    icon: 'fa-broom',
    pricing: { from: 'Starts from $33', displayText: 'Starts from $33', included: ['Steam extraction', 'Deodorising'] },
    serviceAreas: ['Brisbane', 'Gold Coast', 'Sunshine Coast', 'Logan', 'Ipswich'],
    faq: [{ question: 'How long until carpets dry?', answer: 'Typically 2–4 hours depending on ventilation.' }],
    order: 4,
    isActive: true,
    isFeatured: false,
    seo: {
      title: 'Carpet Cleaning Brisbane, Gold Coast & Sunshine Coast | Cleaning Duck Australia',
      description: 'Professional steam carpet cleaning across Brisbane, Gold Coast & Sunshine Coast.',
      keywords: ['carpet cleaning Brisbane', 'carpet steam clean Gold Coast'],
      speakable: ['.service-description'],
    },
  },
  {
    title: 'Upholstery Cleaning',
    slug: 'upholstery-cleaning',
    shortDescription: 'Interior sofa, lounge, chair & fabric upholstery deep cleaning.',
    longDescription: '<p>Gentle deep cleaning for fabric sofas, leather lounges, dining chairs, and ottomans across Brisbane, Gold Coast & Sunshine Coast.</p>',
    features: ['Fabric & microfibre deep clean', 'Leather cleaning & conditioning', 'Stain pre-treatment & deodorising'],
    benefits: ['Removes allergens & odours', 'Safe for kids & pets', 'Restores furniture'],
    icon: 'fa-couch',
    pricing: { from: 'Starts from $33', displayText: 'Starts from $33', included: ['Deep fabric clean', 'Deodorising'] },
    serviceAreas: ['Brisbane', 'Gold Coast', 'Sunshine Coast', 'Logan', 'Ipswich'],
    faq: [{ question: 'Is it safe for leather lounges?', answer: 'Yes, we use specialist leather-safe cleaners and conditioners.' }],
    order: 5,
    isActive: true,
    isFeatured: false,
    seo: {
      title: 'Upholstery Cleaning Brisbane, Gold Coast & Sunshine Coast | Cleaning Duck Australia',
      description: 'Professional sofa and upholstery cleaning across Brisbane, Gold Coast & Sunshine Coast.',
      keywords: ['upholstery cleaning Brisbane', 'couch cleaning Gold Coast'],
      speakable: ['.service-description'],
    },
  },
];

const testimonials = [
  {
    name: 'Robert Roberto',
    rating: 5,
    review: 'Used Cleaning Duck Australia after moving out of a rental in Brisbane. Very professional service and easy to deal with — passed inspection with no stress.',
    service: 'Bond / End of Lease Cleaning',
    location: 'Brisbane',
    source: 'Google',
    isActive: true,
    isFeatured: true,
    order: 1,
  },
  {
    name: 'Nischal Karki',
    rating: 5,
    review: "Booked Cleaning Duck Australia for a bond clean and carpets. The results were amazing, everything looks fresh, and the service was very professional. I wouldn't hesitate to recommend them.",
    service: 'Bond Clean',
    location: 'Brisbane',
    source: 'Google',
    isActive: true,
    isFeatured: true,
    order: 2,
  },
  {
    name: 'Ada',
    rating: 5,
    review: "Booked Cleaning Duck Australia for my home in Annerley and I'm very satisfied with the results. The team was on time, worked efficiently, and removed old stains I couldn't get rid of myself.",
    service: 'End of Lease Cleaning',
    location: 'Annerley, Brisbane',
    source: 'Google',
    isActive: true,
    isFeatured: true,
    order: 3,
  },
  {
    name: 'Tommy',
    rating: 5,
    review: 'Used Cleaning Duck Australia in Coorparoo, and the difference is huge. Everything looks clean, feels fresh, and no harsh smell at all. The whole experience was smooth and hassle-free.',
    service: 'Bond Cleaning',
    location: 'Coorparoo, Brisbane',
    source: 'Google',
    isActive: true,
    isFeatured: true,
    order: 4,
  },
];

const faqs = [
  {
    question: 'How does your 100% Bond-Back Guarantee work?',
    answer: 'We clean to strict REIQ real estate inspection checklists across Brisbane, Gold Coast, and the Sunshine Coast. If your property manager or landlord identifies any cleaning issue within 72 hours of inspection, we return and re-clean those areas completely free of charge.',
    category: 'bond',
    order: 1,
    isActive: true,
    isFeatured: true,
  },
  {
    question: 'What is included in a Bond / End of Lease Clean?',
    answer: 'Our bond clean covers every room top to bottom: kitchen (oven, rangehood, stovetop, cupboards inside and out), bathrooms and toilets scrubbed and descaled, interior windows, tracks and sills, skirting boards, light switches, fans, wall spot cleaning, and floors.',
    category: 'bond',
    order: 2,
    isActive: true,
    isFeatured: true,
  },
  {
    question: 'What is included in Post Construction and Pre Sale Cleaning?',
    answer: 'Post Construction Cleaning is the final builder handover clean removing fine silica/plaster dust, paint splatters, stickers, and grout haze. Pre Sale Cleaning prepares homes to look spotless for real estate photography, open homes, and buyer inspections.',
    category: 'construction',
    order: 3,
    isActive: true,
    isFeatured: true,
  },
  {
    question: 'Which suburbs in Brisbane, Gold Coast & Sunshine Coast do you service?',
    answer: 'We service Greater Brisbane (including CBD, New Farm, West End, Chermside, Carindale, Logan & Ipswich), Gold Coast (Surfers Paradise, Broadbeach, Southport, Robina, Coomera to Coolangatta), and Sunshine Coast (Maroochydore, Mooloolaba, Caloundra, Aura, Buderim & Noosa).',
    category: 'areas',
    order: 4,
    isActive: true,
    isFeatured: true,
  },
  {
    question: 'Do you also offer Carpet Cleaning and Upholstery Cleaning?',
    answer: 'Yes! Our Interior Services include hot water extraction Carpet Cleaning and Upholstery Cleaning for lounges, sofas, and chairs.',
    category: 'interior',
    order: 5,
    isActive: true,
    isFeatured: true,
  },
  {
    question: 'How quickly can I get a quote and book?',
    answer: 'Submit our online quote form or call 0430 614 643. We respond within 2 business hours with an upfront, fixed quote.',
    category: 'booking',
    order: 6,
    isActive: true,
    isFeatured: true,
  },
];

const siteSettings = [
  { key: 'site_name', value: 'Cleaning Duck Australia', group: 'general', label: 'Site Name', isPublic: true },
  { key: 'site_tagline', value: 'Bond Cleaning Specialists in Brisbane, Gold Coast & Sunshine Coast | 100% Bond-Back Guarantee', group: 'general', label: 'Tagline', isPublic: true },
  { key: 'abn', value: '89 383 045 240', group: 'general', label: 'ABN', isPublic: true },
  { key: 'phone_primary', value: '0430 614 643', group: 'contact', label: 'Primary Phone', isPublic: true },
  { key: 'email_contact', value: 'cleaningduckaustralia@gmail.com', group: 'contact', label: 'Contact Email', isPublic: true },
  { key: 'address', value: 'Brisbane, Gold Coast & Sunshine Coast, QLD, Australia', group: 'contact', label: 'Address', isPublic: true },
  { key: 'service_areas', value: ['Brisbane', 'Gold Coast', 'Sunshine Coast', 'Logan', 'Ipswich'], group: 'general', label: 'Service Areas', isPublic: true },
  { key: 'business_hours', value: 'Mon–Sat: 7:00am – 5:00pm | Sun: By appointment', group: 'general', label: 'Business Hours', isPublic: true },
  { key: 'google_reviews_count', value: '18', group: 'general', label: 'Google Reviews Count', isPublic: true },
  { key: 'google_rating', value: '5.0', group: 'general', label: 'Google Rating', isPublic: true },
  { key: 'google_place_id', value: 'ChIJIyityxQbHwQR55-2nOHlIwE', group: 'general', label: 'Google Place ID', isPublic: true },
  { key: 'stats_jobs', value: '745+', group: 'general', label: 'Jobs Completed', isPublic: true },
  { key: 'stats_technicians', value: '10+', group: 'general', label: 'Expert Technicians', isPublic: true },
  { key: 'stats_clients', value: '745+', group: 'general', label: 'Satisfied Clients', isPublic: true },
  { key: 'whatsapp_number', value: '61430614643', group: 'contact', label: 'WhatsApp Number (international)', isPublic: true },
  { key: 'footer_text', value: '© 2026 Cleaning Duck Australia. ABN 89 383 045 240. All rights reserved.', group: 'general', label: 'Footer Copyright Text', isPublic: true },
  { key: 'seo_default_title', value: 'Bond Cleaners Brisbane, Gold Coast & Sunshine Coast | 100% Bond-Back Guarantee | Cleaning Duck Australia', group: 'seo', label: 'Default SEO Title', isPublic: false },
  { key: 'seo_default_description', value: 'Trusted Bond Cleaners in Brisbane, Gold Coast & Sunshine Coast with a 100% Bond-Back Guarantee, Post Construction, Pre Sale, Carpet & Upholstery Cleaning. Call 0430 614 643.', group: 'seo', label: 'Default Meta Description', isPublic: false },
];

// ─── Seeder Function ──────────────────────────────────────────────────────────

const seedDB = async () => {
  try {
    await connectDB();

    console.log('Clearing existing data...');
    await Promise.all([
      User.deleteMany({}),
      Service.deleteMany({}),
      Testimonial.deleteMany({}),
      FAQ.deleteMany({}),
      Settings.deleteMany({}),
    ]);

    console.log('Creating admin user...');
    await User.create({
      name: 'Cleaning Duck Admin',
      email: process.env.ADMIN_EMAIL || 'admin@cleaningduckaustralia.com.au',
      password: process.env.ADMIN_PASSWORD || 'Admin@CDA2024!',
      role: 'superadmin',
    });

    console.log('Seeding services...');
    await Service.insertMany(services);

    console.log('Seeding testimonials...');
    await Testimonial.insertMany(testimonials);

    console.log('Seeding FAQs...');
    await FAQ.insertMany(faqs);

    console.log('Seeding settings...');
    await Settings.insertMany(siteSettings);

    console.log('\n✅ Database seeded successfully!');
    console.log(`   Services: ${services.length}`);
    console.log(`   Testimonials: ${testimonials.length}`);
    console.log(`   FAQs: ${faqs.length}`);
    console.log(`   Settings: ${siteSettings.length}`);
    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding failed:', err.message);
    process.exit(1);
  }
};

seedDB();
