import { publicAsset } from '../utils/pathHelpers';
import { GUIDE_BLOGS } from './guideBlogs';
import { SHARE_BLOGS } from './shareBlogs';

// Map blog tags to our focused Bond, Post Construction, Pre Sale & Interior photos
export const getBlogImage = (blog) => {
  if (blog.featuredImage?.url && !/exterior|roof|gutter|solar/i.test(blog.featuredImage.url)) {
    return publicAsset(blog.featuredImage.url);
  }
  const tags = (blog.tags || []).map((t) => t.toLowerCase()).join(' ');
  if (tags.includes('post construction') || tags.includes('post-construction') || tags.includes('builder')) {
    return publicAsset('/images/Post construction/cda-post-01.jpg');
  }
  if (tags.includes('pre sale') || tags.includes('pre-sale') || tags.includes('presale')) {
    return publicAsset('/images/Presale/cda-presale-01.jpg');
  }
  if (tags.includes('carpet')) {
    return publicAsset('/images/Carpet cleaning/PHOTO-2026-02-09-16-12-53.jpg');
  }
  if (tags.includes('upholstery')) {
    return publicAsset('/images/Upholstery/PHOTO-2026-02-09-16-11-51.jpg');
  }
  return publicAsset('/images/BondEnd of lease/cda-bond-07.jpg');
};

export const STATIC_BLOGS = [
  ...SHARE_BLOGS,
  ...GUIDE_BLOGS,
  {
    _id: 'blog-1',
    title: 'Bond Cleaning Brisbane: How Our 100% Bond-Back Guarantee Works',
    slug: 'bond-cleaning-brisbane-100-bond-back-guarantee',
    category: 'Bond Cleaning',
    region: 'Brisbane',
    createdAt: '2026-11-28T09:00:00.000Z',
    updatedAt: '2026-12-12T09:00:00.000Z',
    readTime: 6,
    views: 412,
    author: { name: 'Cleaning Duck Australia' },
    tags: ['Bond Cleaning', 'Brisbane', '100% Bond-Back Guarantee', 'End of Lease'],
    featuredImage: {
      url: '/images/BondEnd of lease/cda-bond-07.jpg',
      alt: 'Bond cleaning Brisbane kitchen oven and benchtops',
    },
    excerpt:
      'Moving out in New Farm, West End, Chermside, or Carindale? Learn how Cleaning Duck Australia’s REIQ-approved bond clean and free re-clean guarantee protect 100% of your rental bond.',
    seo: {
      title: 'How Our 100% Bond-Back Guarantee Works',
      description:
        'Complete guide to Bond Cleaning across Brisbane suburbs with Cleaning Duck Australia’s 100% Bond-Back Guarantee and REIQ inspection checklist.',
      keywords: [
        'bond cleaner Brisbane',
        'bond cleaning Brisbane',
        '100% bond back guarantee Brisbane',
        'end of lease cleaning New Farm West End Chermside',
      ],
    },
    content: `
      <p>Getting your full rental bond back in Brisbane comes down to meeting the exact exit inspection standards set by Queensland property managers and the Residential Tenancies Authority (RTA). Whether you are vacating an inner-city apartment in <strong>New Farm, Teneriffe, Fortitude Valley, West End, or South Brisbane</strong>, or a family home in <strong>Chermside, Aspley, Carindale, Mount Gravatt, Sunnybank, Toowong, or Indooroopilly</strong>, missing even small details can delay your refund.</p>

      <h2>What Makes Cleaning Duck Australia a Trusted Choice?</h2>
      <p>Unlike standard domestic cleaners who wipe visible surfaces, our <strong>Bond Cleaning</strong> team works systematically through an REIQ-aligned inspection checklist covering every area real estate agents check with a torch and white glove:</p>
      <ul>
        <li><strong>Kitchen &amp; Appliances:</strong> Inside and outside the oven, racks, grill tray, stovetop, rangehood filters, splashback, sink, and inside all cupboards and pantry shelves.</li>
        <li><strong>Bathrooms &amp; Laundry:</strong> Shower glass soap-scum removal, grout scrubbing, vanity units, mirrors, exhaust fans, toilets, and laundry tubs.</li>
        <li><strong>Windows, Tracks &amp; Sills:</strong> Interior glass, sliding door tracks vacuumed and wiped clear of dust and dead insects, plus flyscreens dusted.</li>
        <li><strong>Walls, Skirting &amp; Fixtures:</strong> Spot-cleaning scuff marks on walls, wiping skirting boards, door frames, light switches, power points, and ceiling fans.</li>
      </ul>

      <h2>How Our 100% Bond-Back Guarantee Protects You</h2>
      <p>Every bond clean booked with Cleaning Duck Australia includes our <strong>100% Bond-Back Guarantee</strong> with a free re-clean. Once we finish, we supply a tax invoice your property manager accepts as proof of professional end-of-lease cleaning. If your property manager or owner reports a cleaning issue in writing within 7 days of the clean, our Brisbane team returns within 3 days to fix it free of charge.</p>

      <h3>Brisbane Suburbs We Service Daily</h3>
      <p>Our mobile Brisbane bond cleaning teams operate across Brisbane CBD, Kangaroo Point, Paddington, Annerley, Coorparoo, Wynnum, North Lakes, Logan, Springwood, and Ipswich/Springfield.</p>
    `,
  },
  {
    _id: 'blog-2',
    title: 'End of Lease Cleaning Gold Coast Suburbs: Real Estate Inspection Checklist (Surfers Paradise to Coolangatta)',
    slug: 'end-of-lease-cleaning-gold-coast-suburbs-checklist',
    category: 'Bond Cleaning',
    region: 'Gold Coast',
    createdAt: '2026-11-24T09:00:00.000Z',
    updatedAt: '2026-12-12T09:00:00.000Z',
    readTime: 6,
    views: 358,
    author: { name: 'Cleaning Duck Australia' },
    tags: ['Bond Cleaning', 'Gold Coast', 'End of Lease', '100% Bond-Back Guarantee'],
    featuredImage: {
      url: '/images/BondEnd of lease/cda-bond-08.jpg',
      alt: 'End of lease cleaning Gold Coast apartment inspection ready',
    },
    excerpt:
      'Vacating a rental in Surfers Paradise, Broadbeach, Southport, Robina, Burleigh Heads, or Coomera? Follow our Gold Coast real estate bond cleaning checklist backed by a 100% Bond-Back Guarantee.',
    seo: {
      title: 'Gold Coast End of Lease Cleaning Checklist',
      description:
        'Gold Coast bond cleaning checklist for Surfers Paradise, Broadbeach, Southport, Robina, Burleigh Heads & Coomera. 100% Bond-Back Guarantee.',
      keywords: [
        'bond cleaning Gold Coast',
        'end of lease cleaning Surfers Paradise Broadbeach',
        'bond cleaner Southport Robina Coomera',
        'Gold Coast bond back guarantee',
      ],
    },
    content: `
      <p>Gold Coast rental properties face unique coastal wear—salt air residue on balcony sliding glass, sandy window tracks, and humidity-driven bathroom mildew. Property managers from <strong>Coomera, Upper Coomera, Helensvale, and Hope Island</strong> down through <strong>Southport, Main Beach, Surfers Paradise, Broadbeach, Mermaid Beach, Robina, Varsity Lakes, Burleigh Heads, Palm Beach, and Coolangatta</strong> inspect these areas closely at lease end.</p>

      <h2>Gold Coast Bond Cleaning Checklist Highlights</h2>
      <ul>
        <li><strong>Balcony Glass &amp; Salt Haze:</strong> Removing salt film and fingerprints from sliding glass doors, frames, and deep tracks.</li>
        <li><strong>Kitchen Deep Degrease:</strong> Baked-on grease inside ovens, rangehood baffle filters, dishwashers, and sticky overhead cupboards.</li>
        <li><strong>Humidity &amp; Bathroom Mould Control:</strong> Descaling glass shower screens, scrubbing grout lines, sanitising toilets, and clearing exhaust fan vents.</li>
        <li><strong>Air Conditioning Filters &amp; Ceiling Fans:</strong> Dusting blades and cleaning accessible split-system filters.</li>
      </ul>

      <h2>100% Bond-Back Guarantee Across Every Gold Coast Suburb</h2>
      <p>Cleaning Duck Australia backs every Gold Coast bond clean with our <strong>100% Bond-Back Guarantee</strong>. If your property manager or owner reports a cleaning issue in writing within 7 days of the clean, our local team returns within 3 days at no cost to you.</p>
    `,
  },
  {
    _id: 'blog-3',
    title: 'Bond Cleaning Sunshine Coast: Passing Exit Inspections from Caloundra to Noosa',
    slug: 'bond-cleaning-sunshine-coast-caloundra-maroochydore-noosa',
    category: 'Bond Cleaning',
    region: 'Sunshine Coast',
    createdAt: '2026-11-20T09:00:00.000Z',
    updatedAt: '2026-12-12T09:00:00.000Z',
    readTime: 5,
    views: 289,
    author: { name: 'Cleaning Duck Australia' },
    tags: ['Bond Cleaning', 'Sunshine Coast', 'End of Lease', '100% Bond-Back Guarantee'],
    featuredImage: {
      url: '/images/BondEnd of lease/cda-bond-19.jpg',
      alt: 'Bond cleaning Sunshine Coast bathroom and shower screen',
    },
    excerpt:
      'Moving out in Maroochydore, Mooloolaba, Caloundra, Aura, Buderim, or Noosa? Here is what Sunshine Coast property managers check before releasing 100% of your bond.',
    seo: {
      title: 'Sunshine Coast Exit Inspection Cleaning Guide',
      description:
        'Bond cleaning across Sunshine Coast suburbs including Caloundra, Aura, Maroochydore, Mooloolaba, Buderim & Noosa with 100% Bond-Back Guarantee.',
      keywords: [
        'bond cleaning Sunshine Coast',
        'end of lease cleaning Maroochydore Caloundra',
        'bond cleaner Noosa Buderim Sippy Downs',
        'Sunshine Coast bond back guarantee',
      ],
    },
    content: `
      <p>From coastal units in <strong>Mooloolaba, Maroochydore, Coolum Beach, and Noosa Heads</strong> to modern estates in <strong>Caloundra, Aura (Caloundra South), Birtinya, Kawana Waters, Sippy Downs, Buderim, Peregian Springs, Bli Bli, and Nambour</strong>, Sunshine Coast property managers apply strict REIQ exit standards.</p>

      <h2>What Sunshine Coast Property Managers Check Most</h2>
      <ul>
        <li><strong>Window Tracks &amp; Insect Screens:</strong> Sand, coastal dust, and insects trapped inside sliding channels.</li>
        <li><strong>Oven, Griller &amp; Rangehood:</strong> Zero burnt carbon on oven glass, racks, and rangehood filters.</li>
        <li><strong>Shower Screens &amp; Silicone Seals:</strong> Hard-water mineral spots and soap scum cleared completely.</li>
        <li><strong>Cupboards, Wardrobes &amp; Skirting Boards:</strong> Every shelf, drawer runner, mirror track, and skirting ledge wiped spotless.</li>
      </ul>

      <h2>Book With Our 100% Bond-Back Guarantee</h2>
      <p>As Sunshine Coast&apos;s trusted cleaning team, Cleaning Duck Australia provides an itemised real estate receipt and a free re-clean guarantee so you receive your bond back without stress.</p>
    `,
  },
  {
    _id: 'blog-4',
    title: 'Top 10 Reasons Brisbane, Logan, Gold Coast & Sunshine Coast Tenants Lose Bond Money (And How to Avoid Them)',
    slug: 'top-10-reasons-tenants-lose-bond-qld',
    category: 'Bond Cleaning',
    region: 'Brisbane',
    createdAt: '2026-11-15T09:00:00.000Z',
    updatedAt: '2026-12-12T09:00:00.000Z',
    readTime: 6,
    views: 510,
    author: { name: 'Cleaning Duck Australia' },
    tags: ['Bond Cleaning', 'Brisbane', 'Gold Coast', 'Sunshine Coast', '100% Bond-Back Guarantee'],
    featuredImage: {
      url: '/images/BondEnd of lease/cda-bond-10.jpg',
      alt: 'Detailed kitchen cabinetry and oven bond clean QLD',
    },
    excerpt:
      'Avoid costly bond deductions in Queensland. Discover the 10 most common exit inspection fails across Brisbane, Logan, Gold Coast & Sunshine Coast and how a guaranteed bond clean prevents them.',
    seo: {
      title: 'Top 10 Reasons Tenants Lose Their Bond in QLD',
      description:
        'Avoid rental bond deductions in Brisbane, Logan, Gold Coast & Sunshine Coast. See the top 10 exit cleaning traps and how our 100% Bond-Back Guarantee protects you.',
      keywords: [
        'lose bond money Queensland',
        'bond cleaning traps Brisbane Gold Coast',
        'bond cleaner QLD',
        'end of lease inspection checklist',
      ],
    },
    content: `
      <p>Even diligent tenants who spend an entire weekend scrubbing often get hit with re-clean notices or bond deductions. Across hundreds of exit cleans in <strong>Brisbane, Logan, Gold Coast, and the Sunshine Coast</strong>, these are the 10 items property managers flag most often:</p>
      <ol>
        <li><strong>Oven Glass &amp; Side Racks:</strong> Carbon build-up left behind oven racks and between door glass edges.</li>
        <li><strong>Rangehood Filters &amp; Canopy:</strong> Sticky grease trapped in metal mesh filters.</li>
        <li><strong>Window &amp; Sliding Door Tracks:</strong> Grime compacted in corners of aluminium channels.</li>
        <li><strong>Shower Glass Water Spots:</strong> Mineral haze that looks clear when wet but reappears once dry.</li>
        <li><strong>Exhaust Fans &amp; Air-Con Vents:</strong> Thick lint build-up on bathroom fan covers.</li>
        <li><strong>Tops of Kitchen Cupboards &amp; Wardrobes:</strong> Dust layers missed at eye level.</li>
        <li><strong>Skirting Boards &amp; Door Tops:</strong> Fine dust sitting along edges and architraves.</li>
        <li><strong>Wall Scuff Marks:</strong> Furniture scrapes in hallways and around light switches.</li>
        <li><strong>Blinds &amp; Venetian Slats:</strong> Dust and fly spots on slats and cords.</li>
        <li><strong>Garage Oil &amp; Cobwebs:</strong> Forgotten cobwebs in garage corners and entry eaves.</li>
      </ol>
      <p>Hiring a professional team with a <strong>100% Bond-Back Guarantee</strong> eliminates the guesswork—if your property manager reports a cleaning issue in writing within 7 days, we return within 3 days and fix it free.</p>
    `,
  },
  {
    _id: 'blog-5',
    title: 'Pre Sale Cleaning Guide: How to Prep Your Home for Listing Photos & Open Homes in Queensland',
    slug: 'pre-sale-cleaning-guide-brisbane-gold-coast-sunshine-coast',
    category: 'Pre Sale',
    region: 'Brisbane',
    createdAt: '2026-11-10T09:00:00.000Z',
    updatedAt: '2026-12-12T09:00:00.000Z',
    readTime: 5,
    views: 245,
    author: { name: 'Cleaning Duck Australia' },
    tags: ['Pre Sale', 'Brisbane', 'Gold Coast', 'Sunshine Coast', 'Open Home'],
    featuredImage: {
      url: '/images/Presale/cda-presale-01.jpg',
      alt: 'Pre sale cleaning styled living room Brisbane Gold Coast Sunshine Coast',
    },
    excerpt:
      'Preparing to sell in Brisbane, Logan, Gold Coast, or the Sunshine Coast? Learn how Pre Sale Cleaning boosts listing photography, open-home appeal, and buyer offers.',
    seo: {
      title: 'Pre Sale Cleaning Brisbane, Logan, Gold Coast & Sunshine Coast',
      description:
        'Complete guide to Pre Sale Cleaning for homeowners & real estate agents across Brisbane, Logan, Gold Coast & Sunshine Coast.',
      keywords: [
        'pre sale cleaning Brisbane',
        'pre sale cleaning Gold Coast',
        'pre sale cleaning Sunshine Coast',
        'open home cleaning Queensland',
      ],
    },
    content: `
      <p>When buyers walk into an open home or scroll through real estate listings in <strong>Brisbane, Logan, Gold Coast, and the Sunshine Coast</strong>, cleanliness directly shapes how well-maintained they believe the property is.</p>

      <h2>What Does Pre Sale Cleaning Include?</h2>
      <ul>
        <li><strong>Kitchen &amp; Bathroom Sparkle:</strong> Degreasing rangehoods, polishing stone benchtops, descaling shower glass, and shining tapware so photos look crisp.</li>
        <li><strong>Windows, Glass &amp; Tracks:</strong> Maximising natural coastal light by leaving every pane and sliding door track streak-free.</li>
        <li><strong>Walls, Skirtings &amp; Fans:</strong> Removing scuff marks, cobwebs, and ceiling fan dust ahead of photographer arrival.</li>
        <li><strong>Carpet &amp; Upholstery Refresh:</strong> Optional steam cleaning to lift pet odours and traffic marks before buyer walkthroughs.</li>
      </ul>
    `,
  },
  {
    _id: 'blog-6',
    title: 'Post Construction Cleaning Checklist for New Builds & Renovations in Brisbane',
    slug: 'post-construction-cleaning-checklist-brisbane-builders',
    category: 'Post Construction',
    region: 'Brisbane',
    createdAt: '2026-11-05T09:00:00.000Z',
    updatedAt: '2026-12-12T09:00:00.000Z',
    readTime: 6,
    views: 318,
    author: { name: 'Cleaning Duck Australia' },
    tags: ['Post Construction', 'Brisbane', 'Builder Clean', 'Handover'],
    featuredImage: {
      url: '/images/Post construction/cda-post-01.jpg',
      alt: 'Post-construction builder clean new home Brisbane',
    },
    excerpt:
      'Completing a new home build or renovation in Brisbane? See our post construction builder clean checklist covering fine silica dust, paint flecks, stickers, and grout haze.',
    seo: {
      title: 'Post Construction Cleaning Checklist for Brisbane Builders',
      description:
        'Detailed Post Construction Cleaning checklist for Brisbane builders & homeowners: silica dust removal, paint splatters, window detailing & grout haze cleaning.',
      keywords: [
        'post construction cleaning Brisbane',
        'builder clean Brisbane',
        'after renovation cleaning Brisbane',
        'handover cleaning Newstead Paddington Chermside',
      ],
    },
    content: `
      <p>Once carpenters, tilers, electricians, and painters finish on a Brisbane build or renovation—from knock-down rebuilds in <strong>Paddington, Ashgrove, and Carindale</strong> to apartments in <strong>Newstead, Teneriffe, and South Brisbane</strong>—fine plaster and silica dust coats every ledge, drawer, and track.</p>

      <h2>Our 5-Stage Brisbane Builder Handover Checklist</h2>
      <ol>
        <li><strong>HEPA Fine Dust Extraction:</strong> Ceilings, cornices, light fittings, air-conditioning vents, wardrobes, and power points vacuumed and wiped top to bottom.</li>
        <li><strong>Glass, Frames &amp; Sticker Removal:</strong> Non-scratch blade removal of paint spots, silicone smears, and manufacturer stickers from all windows and sliding doors.</li>
        <li><strong>Kitchen &amp; Joinery Detailing:</strong> Inside and outside of every new cabinet and drawer, engineered stone benchtops, splashbacks, and appliances.</li>
        <li><strong>Bathrooms &amp; Grout Haze Removal:</strong> Clearing tile adhesive residue and grout haze without etching matte black tapware or delicate stone.</li>
        <li><strong>Final Sparkle Polish:</strong> Streak-free mopping and final supervisor walk-through before client key handover.</li>
      </ol>
    `,
  },
  {
    _id: 'blog-7',
    title: 'Post Construction & Builder Handover Cleaning on the Gold Coast: Protecting New Finishes',
    slug: 'post-construction-cleaning-gold-coast-builder-handover',
    category: 'Post Construction',
    region: 'Gold Coast',
    createdAt: '2026-10-30T09:00:00.000Z',
    updatedAt: '2026-12-12T09:00:00.000Z',
    readTime: 5,
    views: 267,
    author: { name: 'Cleaning Duck Australia' },
    tags: ['Post Construction', 'Gold Coast', 'Builder Clean', 'Luxury Finishes'],
    featuredImage: {
      url: '/images/Post construction/cda-post-03.jpg',
      alt: 'Post-construction cleaning Gold Coast new build handover',
    },
    excerpt:
      'From Coomera and Hope Island estates to Surfers Paradise and Broadbeach high-rises, learn how specialist post-construction cleaning protects stone, glass, and tapware.',
    seo: {
      title: 'Builder Handover Cleaning on the Gold Coast',
      description:
        'Safe post construction and builder handover cleaning across Gold Coast suburbs including Surfers Paradise, Broadbeach, Hope Island, Robina & Coomera.',
      keywords: [
        'post construction cleaning Gold Coast',
        'builder clean Gold Coast',
        'handover clean Coomera Hope Island Broadbeach',
        'after build cleaning Surfers Paradise',
      ],
    },
    content: `
      <p>Luxury builds and coastal apartments across <strong>Surfers Paradise, Broadbeach, Main Beach, Mermaid Beach, Hope Island, Robina, Burleigh Heads, and Coomera</strong> feature high-end finishes—engineered stone, brushed brass or matte black tapware, frameless shower glass, and custom timber veneer.</p>

      <h2>Why Standard Cleaners Risk Damaging New Gold Coast Builds</h2>
      <p>Using abrasive scourers, acidic bathroom sprays, or metal razor blades improperly can permanently scratch tinted glass, anodised aluminium frames, and coated tapware. Cleaning Duck Australia uses pH-neutral solutions, soft microfibre systems, and non-scratch plastic scrapers to leave every new finish spotless and warranty-safe.</p>
    `,
  },
  {
    _id: 'blog-8',
    title: 'Interior Carpet & Upholstery Cleaning: Why It Pairs Perfectly With Bond & Pre Sale Cleans',
    slug: 'carpet-upholstery-cleaning-bond-pre-sale-seq',
    category: 'Interior',
    region: 'Sunshine Coast',
    createdAt: '2026-10-25T09:00:00.000Z',
    updatedAt: '2026-12-12T09:00:00.000Z',
    readTime: 5,
    views: 214,
    author: { name: 'Cleaning Duck Australia' },
    tags: ['Interior', 'Carpet Cleaning', 'Upholstery Cleaning', 'Sunshine Coast', 'Bond Cleaning'],
    featuredImage: {
      url: '/images/Carpet cleaning/PHOTO-2026-02-09-16-12-53.jpg',
      alt: 'Interior carpet steam cleaning Brisbane Gold Coast Sunshine Coast',
    },
    excerpt:
      'Need carpet steam cleaning for your end-of-lease receipt or refreshing couches before an open home? Learn how our Interior Carpet & Upholstery services complete the job.',
    seo: {
      title: 'Carpet & Upholstery Cleaning Before You Move or Sell',
      description:
        'Hot water extraction Carpet Cleaning and Upholstery Cleaning across Brisbane, Logan, Gold Coast & Sunshine Coast — ideal standalone or bundled with Bond & Pre Sale Cleans.',
      keywords: [
        'carpet cleaning Brisbane',
        'upholstery cleaning Brisbane',
        'end of lease carpet steam clean',
        'couch cleaning Gold Coast Sunshine Coast',
      ],
    },
    content: `
      <p>Across <strong>Brisbane, Logan, Gold Coast, and the Sunshine Coast</strong>, carpets need to go back in the same condition as when you moved in, apart from fair wear and tear. Whether you need a professional clean depends on your entry report and agreement, so <a href="/blog/professional-carpet-cleaning-end-of-lease-qld">check what applies to you</a>. And for sellers booking a <strong>Pre Sale Clean</strong>, fresh carpets and stain-free lounges immediately brighten living rooms and bedrooms.</p>

      <h2>Hot Water Extraction Carpet &amp; Upholstery Care</h2>
      <p>Cleaning Duck Australia&apos;s interior cleaning technicians use commercial hot water extraction to remove embedded soil, allergens, and pet odours from wool, nylon, and synthetic carpets as well as fabric sofas, dining chairs, and leather lounges—with fast 2–4 hour drying.</p>
    `,
  },
  {
    _id: 'blog-9',
    title: 'Brisbane Apartment Bond Cleaning Guide: CBD, Fortitude Valley, West End & South Brisbane',
    slug: 'brisbane-apartment-bond-cleaning-guide-cbd-west-end',
    category: 'Bond Cleaning',
    region: 'Brisbane',
    createdAt: '2026-10-18T09:00:00.000Z',
    updatedAt: '2026-12-12T09:00:00.000Z',
    readTime: 5,
    views: 302,
    author: { name: 'Cleaning Duck Australia' },
    tags: ['Bond Cleaning', 'Brisbane', 'Apartments', '100% Bond-Back Guarantee'],
    featuredImage: {
      url: '/images/BondEnd of lease/cda-bond-12.jpg',
      alt: 'Brisbane apartment bond cleaning shower and glass',
    },
    excerpt:
      'Moving out of a high-rise unit in Brisbane CBD, Fortitude Valley, Newstead, West End, or Kangaroo Point? Get your bond back with our apartment bond cleaning tips.',
    seo: {
      title: 'Brisbane Apartment Bond Cleaning Guide | CBD, Valley & West End',
      description:
        'Apartment end-of-lease cleaning guide for Brisbane CBD, Fortitude Valley, Newstead, West End & South Brisbane with 100% Bond-Back Guarantee.',
      keywords: [
        'apartment bond cleaning Brisbane',
        'end of lease cleaning Brisbane CBD',
        'bond cleaner Fortitude Valley West End South Brisbane',
      ],
    },
    content: `
      <p>High-rise apartment moves in <strong>Brisbane CBD, Fortitude Valley, Newstead, Teneriffe, Kangaroo Point, South Brisbane, and West End</strong> have extra logistics compared to standalone houses—loading dock bookings, lift access, compact Euro laundries, and floor-to-ceiling balcony glass.</p>
      <ul>
        <li><strong>Floor-to-Ceiling Glass &amp; Balcony Doors:</strong> Streaks show immediately in afternoon sunlight.</li>
        <li><strong>Internal Laundry Dryers &amp; Drains:</strong> Lint traps, condenser trays, and floor wastes must be cleared.</li>
        <li><strong>Ducted Air-Con Grilles &amp; Rangehoods:</strong> High-rise kitchens rely heavily on rangehood filters that agencies always inspect.</li>
      </ul>
      <p>Cleaning Duck Australia coordinates smoothly with building managers and backs every Brisbane apartment clean with our <strong>100% Bond-Back Guarantee</strong>.</p>
    `,
  },
];
