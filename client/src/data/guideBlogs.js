// In-depth guides. Bond rules checked against rta.qld.gov.au on 22 December 2026.
// `faqs` are shown on the page and also published as FAQ structured data.

const DATE = '2026-12-22T00:00:00.000Z';
const RTA = 'https://www.rta.qld.gov.au';
const link = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;

const guide = (post) => ({
  createdAt: DATE,
  updatedAt: DATE,
  author: { name: 'Cleaning Duck Australia' },
  ...post,
});

export const GUIDE_BLOGS = [
  guide({
    _id: 'guide-1',
    title: 'How to Get Your Bond Back in Queensland: Step-by-Step Guide for Tenants',
    slug: 'how-to-get-your-bond-back-queensland',
    category: 'Bond Cleaning',
    region: 'Queensland',
    readTime: 6,
    tags: ['Bond Cleaning', 'RTA', 'Queensland', 'Tenants'],
    featuredImage: { url: '/images/BondEnd of lease/cda-bond-07.jpg' },
    excerpt:
      'What to do before you move out, how to request your refund from the RTA, and what happens if the property manager disagrees.',
    seo: {
      title: 'How to Get Your Bond Back in Queensland (Step by Step)',
      description:
        'Get your rental bond back in Queensland: cleaning, the exit condition report, requesting your RTA refund, and what to do if your claim is disputed.',
      keywords: ['how to get bond back Queensland', 'RTA bond refund', 'exit condition report Form 14a', 'bond dispute QLD'],
    },
    content: `
      <p><strong>Short answer:</strong> leave the property in the same condition as when you moved in, apart from fair wear and tear. Complete the exit condition report, return the keys, then request your refund from the Residential Tenancies Authority (RTA) once the tenancy has ended. If everyone agrees, the RTA says it processes the refund the same day it receives it, and the money can take up to three business days to arrive.</p>

      <h2>1. Find your entry condition report</h2>
      <p>Your entry condition report and its photos are the baseline for your exit inspection. You aren't responsible for damage that was already there. Walk through each room with the report in hand and note anything that has changed.</p>

      <h2>2. Fix and clean, room by room</h2>
      <p>The RTA's ${link(`${RTA}/ending-a-tenancy/vacating-a-property/cleaning`, 'cleaning advice')} covers windows, skirting boards, light fittings, inside cupboards, the oven, balconies and rubbish removal. Our <a href="/checklist">room-by-room bond cleaning checklist</a> shows everything we clean, and you can use it for your own clean too.</p>

      <h2>3. Take dated photos</h2>
      <p>Photograph every room after cleaning, before you hand back the keys. Include the oven, shower, window tracks and inside the cupboards, because these are easy to argue about later.</p>

      <h2>4. Complete the exit condition report (Form 14a)</h2>
      <p>It's best to complete this with your property manager. If you do it separately, fill in your part and hand it over with the keys. The manager then inspects, adds comments, signs it and sends you a completed copy within three business days. See the RTA's ${link(`${RTA}/ending-a-tenancy/vacating-a-property/exit-condition-report`, 'exit condition report page')}.</p>

      <h2>5. Request your bond refund</h2>
      <p>You can apply online through RTA Web Services once the tenancy has ended. If one party starts the refund online, the others are sent a link and have two days to respond. Refunds are only paid into an Australian bank account.</p>

      <h2>6. If the property manager disagrees</h2>
      <ul>
        <li>The RTA releases any amount that isn't disputed and holds the rest.</li>
        <li>It sends a Notice of Claim, and you have <strong>14 days</strong> to respond. If nobody responds, the bond is paid out as first requested, so don't ignore it.</li>
        <li>If you dispute the claim, it goes to the RTA's free, confidential dispute resolution service. Matters that aren't resolved may go to QCAT.</li>
        <li>A manager or owner making a claim must also give you supporting evidence within 14 days.</li>
      </ul>
      <p>Full details are on the RTA's ${link(`${RTA}/ending-a-tenancy/bond-refunds`, 'bond refunds page')}.</p>

      <h2>How a professional bond clean helps</h2>
      <p>Cleaning is one part of getting your bond back that you can fully control. With our <a href="/services/end-of-lease-cleaning">bond cleaning service</a>, if your property manager or owner reports a cleaning issue in writing within 7 days of our clean, we return within 3 days to fix it free of charge. This covers the items in your agreed clean.</p>
      <p><em>This is general information, not legal advice. Check the RTA website for current rules.</em></p>
    `,
    faqs: [
      { question: 'How long does it take to get a bond back in Queensland?', answer: 'When all parties agree, the RTA says it processes the refund the same day it receives the request. The money can take up to three business days to reach your account. Disputed refunds take longer.' },
      { question: 'Can I request my bond before I move out?', answer: 'No. The request is made once the tenancy has ended. The RTA cannot accept it before the relevant notice period has expired.' },
      { question: 'What happens if I ignore a Notice of Claim?', answer: 'You have 14 days to respond. If nobody responds in time, the RTA pays the bond as it was first requested.' },
    ],
  }),

  guide({
    _id: 'guide-2',
    updatedAt: '2026-12-28T00:00:00.000Z',
    title: 'How Much Does a Bond Clean Cost in Brisbane? What Changes the Price',
    slug: 'bond-cleaning-cost-brisbane',
    category: 'Bond Cleaning',
    region: 'Brisbane',
    readTime: 5,
    tags: ['Bond Cleaning', 'Brisbane', 'Cost', 'Quotes'],
    featuredImage: { url: '/images/BondEnd of lease/cda-bond-10.jpg' },
    excerpt:
      'The things that push a bond cleaning quote up or down, what should be included, and the questions to ask before you book.',
    seo: {
      title: 'Bond Cleaning Cost Brisbane: Prices and What Affects Them',
      description:
        'What affects the cost of a bond clean in Brisbane, what a quote should include, common extras, and how to compare quotes fairly.',
      keywords: ['bond cleaning cost Brisbane', 'how much is a bond clean', 'end of lease cleaning price Brisbane', 'bond clean quote'],
    },
    content: `
      <p><strong>Short answer:</strong> the price depends mostly on the number of bedrooms and bathrooms, the condition of the property, and any extras such as carpet cleaning or detailed blind cleaning. A one-bedroom unit in good condition costs far less than a four-bedroom house with a neglected oven and mould in the bathrooms. Our own <a href="/bond-cleaning-prices">bond cleaning prices</a> are $450 for 1 bedroom and 1 bathroom, $550 for 2 bedrooms and 1 bathroom, $650 for 3 bedrooms and 2 bathrooms, and $750 for 4 bedrooms and 2 bathrooms, including GST. Homes with 5 or 6 bedrooms get a custom quote.</p>

      <h2>What changes the price of a bond clean</h2>
      <ul>
        <li><strong>Size:</strong> bedrooms, bathrooms, living areas and storeys.</li>
        <li><strong>Bathrooms:</strong> shower glass, grout and mould take more time per square metre than any other room.</li>
        <li><strong>Condition:</strong> heavy grease, built-up soap scum or marked walls add hours. Our quotes assume average condition.</li>
        <li><strong>Windows and tracks:</strong> large sliding doors and many windows take longer.</li>
        <li><strong>Furniture:</strong> a furnished property is slower to clean and is quoted as an extra.</li>
        <li><strong>Access:</strong> lifts, parking and loading zones can matter in inner-city apartment buildings.</li>
      </ul>

      <h2>What should be included</h2>
      <p>Ask for a written list. A proper bond clean should cover the oven and range hood, inside cupboards, bathrooms, skirting boards, light switches, windows and tracks, wall marks and all floors. You can compare any quote with our <a href="/checklist">full bond cleaning checklist</a>.</p>

      <h2>Common extras</h2>
      <ul>
        <li><a href="/services/carpet-cleaning">Carpet cleaning</a>, if your carpets need it</li>
        <li>Full wall washing, where walls are very dirty or mouldy</li>
        <li>Detailed blind cleaning</li>
        <li>External windows we can reach</li>
        <li>Extra appliances that aren't on the standard checklist</li>
      </ul>

      <h2>Seven questions to ask before you book</h2>
      <ol>
        <li>Is the price fixed, or could it change on the day?</li>
        <li>What condition does the quote assume?</li>
        <li>What isn't included?</li>
        <li>What happens if the property manager isn't happy?</li>
        <li>How many days do I have to report a problem?</li>
        <li>Are you insured?</li>
        <li>Will I get an invoice to give the property manager?</li>
      </ol>

      <h2>Why the cheapest quote can cost more</h2>
      <p>A low hourly rate can run out before the oven or window tracks are done. If something is missed and there's no re-clean guarantee, you may have to pay a second cleaner while your refund waits. Compare what's included and what happens afterwards, not just the price.</p>

      <h2>Get an exact price</h2>
      <p>Send us your suburb, number of bedrooms and bathrooms, and a few photos if the property needs extra work. We'll reply with a <a href="/request-quote">free quote</a>. You can also read more about <a href="/bond-cleaning-brisbane">bond cleaning in Brisbane</a>.</p>
    `,
    faqs: [
      { question: 'Is carpet cleaning included in a bond clean?', answer: 'Vacuuming is included. Carpet cleaning is a separate service at an additional cost, and it can be booked with your bond clean.' },
      { question: 'Why do cleaners ask about the condition of the property?', answer: 'Condition changes how long the job takes. Quotes are based on average condition, so heavy grease, mould or very marked walls may need extra time.' },
      { question: 'Will I pay for checklist items my property does not have?', answer: 'No. If an item on our checklist does not apply to your property, such as a balcony or garage, you are not charged for it.' },
    ],
  }),

  guide({
    _id: 'guide-3',
    title: 'Do You Have to Get Carpets Professionally Cleaned at the End of a Lease in QLD?',
    slug: 'professional-carpet-cleaning-end-of-lease-qld',
    category: 'Interior',
    region: 'Queensland',
    readTime: 5,
    tags: ['Carpet Cleaning', 'Bond Cleaning', 'Queensland', 'RTA'],
    featuredImage: { url: '/images/Carpet cleaning/PHOTO-2026-02-09-16-12-53.jpg' },
    excerpt:
      'What Queensland rental rules say about carpet cleaning clauses, pets and receipts, and when a professional clean is worth it.',
    seo: {
      title: 'End of Lease Carpet Cleaning QLD: Is It Required?',
      description:
        'Can a landlord make you pay for professional carpet cleaning in Queensland? What the RTA says about carpet clauses, pets and matching the entry condition.',
      keywords: ['end of lease carpet cleaning QLD', 'do I have to professionally clean carpets when moving out', 'carpet cleaning bond Queensland'],
    },
    content: `
      <p><strong>Short answer:</strong> not automatically. The RTA says a property manager or owner can't make you use a particular carpet cleaning company or leave the property in better condition than when you moved in. However, if the carpets were cleaned to a certain standard before you moved in, you need to return them to that standard.</p>

      <h2>What the RTA says</h2>
      <p>According to the RTA's ${link(`${RTA}/ending-a-tenancy/vacating-a-property/carpet-cleaning-and-pest-control`, 'carpet cleaning and pest control page')}, a manager or owner can't require you to:</p>
      <ul>
        <li>use a specific carpet cleaning service</li>
        <li>pay a set fee for it</li>
        <li>leave the carpet better than it was at the start of the tenancy</li>
      </ul>
      <p>Special terms that ask for professional carpet cleaning are looked at case by case. The RTA describes one case where a term was enforceable because the carpets had been professionally cleaned at the start and the tenant kept several pets.</p>

      <h2>How to work out what applies to you</h2>
      <ol>
        <li><strong>Check your entry condition report.</strong> Does it say the carpets were professionally cleaned? Is there a receipt?</li>
        <li><strong>Read the special terms</strong> in your tenancy agreement.</li>
        <li><strong>Check your pet approval.</strong> You may have agreed to reasonable carpet or pest conditions.</li>
        <li><strong>Look at the carpet itself.</strong> Wear from normal daily use is generally fair wear and tear. Stains, including pet stains, are generally your responsibility.</li>
      </ol>

      <h2>When a professional clean is worth it</h2>
      <ul>
        <li>There are visible stains or dark traffic marks</li>
        <li>You've had pets, or there's a smell</li>
        <li>The carpet was professionally cleaned before you moved in</li>
        <li>You want a receipt to support your exit report</li>
      </ul>

      <h2>Before the cleaner arrives</h2>
      <p>Move furniture off the carpet, point out stains and say how old they are. Some permanent stains can't be removed by anyone, and an honest cleaner will tell you so. Book the carpet clean after the rest of the property has been cleaned, and allow time for it to dry before you hand back the keys.</p>
      <p>We offer <a href="/services/carpet-cleaning">steam carpet cleaning</a> by itself or with a <a href="/services/end-of-lease-cleaning">bond clean</a>, so you only need to arrange one visit.</p>
      <p><em>This is general information, not legal advice. Contact the RTA about your own situation.</em></p>
    `,
    faqs: [
      { question: 'Can my landlord make me use their carpet cleaner in Queensland?', answer: 'No. The RTA says a property manager or owner cannot require you to use a specific carpet cleaning service.' },
      { question: 'Is worn carpet the tenant’s responsibility?', answer: 'Wear from normal daily use is generally fair wear and tear, which is the owner’s cost. Stains, including stains from approved pets, are generally the tenant’s responsibility.' },
      { question: 'Can you remove every carpet stain?', answer: 'No. Many stains improve or come out completely, but permanent marks and stains cannot be guaranteed.' },
    ],
  }),

  guide({
    _id: 'guide-4',
    title: 'Fair Wear and Tear in QLD Rentals: What Tenants Do and Don’t Pay For',
    slug: 'fair-wear-and-tear-qld-rentals',
    category: 'Bond Cleaning',
    region: 'Queensland',
    readTime: 5,
    tags: ['Bond Cleaning', 'Queensland', 'RTA', 'Exit Inspection'],
    featuredImage: { url: '/images/BondEnd of lease/cda-bond-12.jpg' },
    excerpt:
      'The difference between normal ageing, dirt and damage, with room-by-room examples to check before your exit inspection.',
    seo: {
      title: 'Fair Wear and Tear QLD: Examples for Tenants',
      description:
        'What counts as fair wear and tear in a Queensland rental, what counts as dirt or damage, and how to prepare for your exit inspection.',
      keywords: ['fair wear and tear QLD', 'fair wear and tear examples', 'exit inspection Queensland', 'rental damage vs wear and tear'],
    },
    content: `
      <p><strong>Short answer:</strong> fair wear and tear is what happens through normal use and ageing, and you don't pay for it. Dirt, grease, grime and damage aren't fair wear and tear, so you're expected to clean or repair them before you leave.</p>

      <h2>Wear and tear, dirt or damage?</h2>
      <p>The RTA's ${link(`${RTA}/ending-a-tenancy/vacating-a-property/fair-wear-and-tear`, 'fair wear and tear guide')} explains the rule. These examples show how it's commonly applied:</p>
      <table>
        <thead><tr><th>Area</th><th>Usually wear and tear</th><th>Usually yours to clean or fix</th></tr></thead>
        <tbody>
          <tr><td>Carpet</td><td>Worn from daily use</td><td>Stains, burns, pet marks</td></tr>
          <tr><td>Walls</td><td>Paint faded with age</td><td>Scuffs, grease, holes</td></tr>
          <tr><td>Oven</td><td>Worn dial markings</td><td>Baked-on grease</td></tr>
          <tr><td>Bathroom</td><td>Ageing sealant</td><td>Soap scum, grime</td></tr>
          <tr><td>Blinds and curtains</td><td>Sun fading</td><td>Dust, stains, tears</td></tr>
        </tbody>
      </table>
      <p>Every case depends on the property's age, its condition when you moved in, and the evidence.</p>

      <h2>What about mould?</h2>
      <p>Queensland's ${link(`${RTA}/during-a-tenancy/minimum-housing-standards`, 'minimum housing standards')} say a rental must be free from damp and mould, except where the tenant caused it. If mould comes from a leak or a building problem, report it in writing as soon as you see it. If it comes from everyday bathroom use, clean it before your exit inspection.</p>

      <h2>How to protect yourself</h2>
      <ol>
        <li>Compare each room with your entry condition report.</li>
        <li>Report maintenance problems in writing while you live there.</li>
        <li>Clean first, then decide what's left. Many "permanent" marks turn out to be dirt.</li>
        <li>Take dated photos after cleaning.</li>
        <li>If you disagree with a claim, ask for the evidence and respond to the RTA on time.</li>
      </ol>

      <h2>Marks we see most often</h2>
      <p>Range hood grease, cloudy shower glass, dirty window tracks and scuffs near light switches are all cleaning jobs, not wear and tear. They're all covered on our <a href="/checklist">bond cleaning checklist</a>. For the next step, read <a href="/blog/how-to-get-your-bond-back-queensland">how to get your bond back in Queensland</a>.</p>
      <p><em>This is general information, not legal advice.</em></p>
    `,
    faqs: [
      { question: 'Is dirt considered fair wear and tear in Queensland?', answer: 'No. The RTA says dirt, grime, grease and damage are not fair wear and tear.' },
      { question: 'Is pet damage fair wear and tear?', answer: 'No. Damage caused by a pet is not fair wear and tear, even if the pet was approved.' },
      { question: 'Who is responsible for mould in a rental?', answer: 'Under Queensland’s minimum housing standards, a rental must be free from damp and mould unless the tenant caused it. Report mould caused by leaks or building problems in writing straight away.' },
    ],
  }),

  guide({
    _id: 'guide-5',
    title: 'Failed Your Exit Inspection Over Cleaning? What to Do Next',
    slug: 'failed-exit-inspection-cleaning-what-to-do',
    category: 'Bond Cleaning',
    region: 'Queensland',
    readTime: 4,
    tags: ['Bond Cleaning', 'Exit Inspection', 'Queensland', 'Tenants'],
    featuredImage: { url: '/images/BondEnd of lease/cda-bond-19.jpg' },
    excerpt:
      'A calm, practical plan for when the property manager says the clean isn’t good enough, whether you cleaned it yourself or hired someone.',
    seo: {
      title: 'Failed Exit Inspection for Cleaning? What to Do Next',
      description:
        'Property manager not happy with the bond clean? What to ask for, how to arrange a re-clean, and what to do if you disagree with the claim in Queensland.',
      keywords: ['failed exit inspection cleaning', 'property manager not happy with bond clean', 'bond re-clean Brisbane'],
    },
    content: `
      <p><strong>Short answer:</strong> ask for a written list of the problems with photos, compare it with your entry condition report, and get genuine cleaning issues fixed quickly. If you used a cleaner, contact them the same day, because re-clean guarantees have time limits.</p>

      <h2>Step 1: Get the details in writing</h2>
      <p>"The kitchen isn't clean" is too vague to fix. Ask for a list by room, with photos. This helps your cleaner fix the right things in one visit and gives you a record.</p>

      <h2>Step 2: Compare it with the entry report</h2>
      <p>You need to return the property to its original condition, less fair wear and tear, not better than that. If an item was already marked or dirty when you moved in, reply with that page of your entry report and your photos.</p>

      <h2>Step 3: Contact your cleaner straight away</h2>
      <p>Send them the list and photos, and check that the property manager can give access. If you booked with us, the property manager or owner needs to report the issue in writing within <strong>7 days</strong> of our clean. We then return within <strong>3 days</strong>, and often the next day, to fix items in the agreed clean at no cost. We do need access and enough notice to come back.</p>

      <h2>Step 4: Confirm it's been fixed</h2>
      <p>Take new photos and ask the property manager to confirm in writing that the items are resolved.</p>

      <h2>Step 5: If you still disagree</h2>
      <p>You don't have to agree to a claim you think is unfair. In Queensland, a manager or owner making a bond claim must give you supporting evidence within 14 days. If the RTA sends you a Notice of Claim, you have 14 days to respond. The RTA's ${link(`${RTA}/ending-a-tenancy/bond-refunds/understanding-a-notice-of-claim`, 'Notice of Claim guide')} explains each step.</p>

      <h2>The five things most often picked up</h2>
      <ol>
        <li>Grease in the oven, on the racks or in range hood filters</li>
        <li>Dirt in window and sliding door tracks</li>
        <li>Soap scum on shower glass</li>
        <li>Dust on skirting boards, fans and exhaust vents</li>
        <li>Crumbs and marks inside cupboards and drawers</li>
      </ol>
      <p>Check these five first. If you'd rather not risk a second round, <a href="/request-quote">get a free bond cleaning quote</a> or see <a href="/checklist">what our clean includes</a>.</p>
    `,
    faqs: [
      { question: 'Can a property manager ask for a re-clean?', answer: 'They can point out areas that are not in the same condition as at the start of the tenancy, less fair wear and tear. Ask for a written list and photos so the right items can be fixed.' },
      { question: 'How long do I have to report a problem with a Cleaning Duck bond clean?', answer: 'The property manager or owner must report it in writing within 7 days of the clean. We then return within 3 days to fix items in the agreed clean free of charge.' },
    ],
  }),

  guide({
    _id: 'guide-6',
    title: 'When Should You Book a Bond Clean? A Moving Out Timeline',
    slug: 'when-to-book-bond-clean-moving-out-timeline',
    category: 'Bond Cleaning',
    region: 'Queensland',
    readTime: 4,
    tags: ['Bond Cleaning', 'Moving House', 'Brisbane', 'Gold Coast', 'Sunshine Coast'],
    featuredImage: { url: '/images/BondEnd of lease/cda-bond-01.jpg' },
    excerpt:
      'Plan your movers, bond clean, carpets and key return in the right order, from four weeks out to the day after you leave.',
    seo: {
      title: 'When to Book a Bond Clean: Moving Out Timeline',
      description:
        'When to book your bond clean, how long it takes, and the right order for movers, cleaning, carpets and keys. A simple moving out timeline.',
      keywords: ['when to book bond clean', 'moving out checklist Brisbane', 'how long does a bond clean take', 'end of lease timeline'],
    },
    content: `
      <p><strong>Short answer:</strong> book two to three weeks ahead, and have the clean done after your furniture is out but at least a day or two before the keys are due. That leaves time to fix anything that gets missed. End-of-month dates and the summer moving season fill up first.</p>

      <h2>Four weeks before</h2>
      <ul>
        <li>Confirm your end date and key return time in writing</li>
        <li>Find your entry condition report and photos</li>
        <li>Get quotes for movers and cleaning</li>
        <li>In an apartment, ask building management about booking the lift and loading area</li>
      </ul>

      <h2>Two to three weeks before</h2>
      <ul>
        <li>Book your movers first, then your bond clean for after they finish</li>
        <li>Book carpet cleaning if you need it</li>
        <li>Report any outstanding maintenance</li>
      </ul>

      <h2>One week before</h2>
      <ul>
        <li>Fill holes and fix small damage, if your agreement allows it</li>
        <li>Empty the garage, garden shed and balcony</li>
        <li>Use up freezer food and plan to defrost</li>
      </ul>

      <h2>Moving day</h2>
      <p>Take everything out, including rubbish and items inside cupboards. Cleaners can't clean around belongings, and ours don't lift heavy furniture or appliances. Leave the power and water connected until after the clean.</p>

      <h2>Cleaning day</h2>
      <p>A one to two-bedroom unit usually takes our team 3 to 4 hours. A three to four-bedroom house takes 5 to 8 hours, depending on its condition. Do carpets last, so nobody walks over them while they're drying.</p>

      <h2>After the clean</h2>
      <ol>
        <li>Walk through with the <a href="/checklist">checklist</a> and take photos</li>
        <li>Complete the exit condition report and return the keys</li>
        <li><a href="/blog/how-to-get-your-bond-back-queensland">Request your bond refund</a></li>
      </ol>
      <p>We're open 7 days, 5:30am to 10pm, so early and evening times are possible. <a href="/request-quote">Check availability with a free quote</a>.</p>
    `,
    faqs: [
      { question: 'Should the bond clean be done before or after moving out?', answer: 'After. The property needs to be empty so every cupboard, floor and wall can be cleaned.' },
      { question: 'How long does a bond clean take?', answer: 'A one to two-bedroom unit usually takes 3 to 4 hours. A three to four-bedroom house takes 5 to 8 hours, depending on its condition.' },
      { question: 'Do I need to be there during the clean?', answer: 'No. You can arrange key access or leave a lockbox code, and we will lock up when we finish.' },
    ],
  }),
];
