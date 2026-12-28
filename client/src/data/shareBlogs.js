// Shareable posts for renters. Rental rules checked against rta.qld.gov.au on 28 December 2026.
import { EXTRA_PRICES, HOME_PRICES, PRICE_STATEMENT } from './pricesData';

const DATE = '2026-12-28T00:00:00.000Z';
const link = (href, text) => `<a href="${href}" target="_blank" rel="noopener">${text}</a>`;
const RTA_ENTRY = link('https://www.rta.qld.gov.au/starting-a-tenancy/entry-condition-report', 'entry condition report');

const post = (data) => ({
  createdAt: DATE,
  updatedAt: DATE,
  category: 'Bond Cleaning',
  region: 'Queensland',
  author: { name: 'Cleaning Duck Australia' },
  ...data,
});

const priceRows = HOME_PRICES
  .map((h) => `<tr><td>${h.title}${h.price ? `, ${h.detail}` : ''}</td><td>${h.price ? `$${h.price}` : 'Custom quote'}</td></tr>`)
  .join('');
const extraRows = EXTRA_PRICES.map((x) => `<li>${x.title}: $${x.price} per ${x.unit}</li>`).join('');

export const SHARE_BLOGS = [
  post({
    _id: 'share-1',
    title: '9 Viral Cleaning Hacks That Could Cost You Your Bond',
    slug: 'viral-cleaning-hacks-that-could-cost-your-bond',
    readTime: 5,
    tags: ['Bond Cleaning', 'Cleaning Hacks', 'Tenants', 'Queensland'],
    featuredImage: { url: '/images/BondEnd of lease/cda-bond-08.jpg' },
    excerpt: 'They look great in a 15-second video. In a rental, some of these hacks can strip paint, scratch glass or even make toxic gas.',
    seo: {
      title: '9 Viral Cleaning Hacks That Could Cost You Your Bond',
      description: 'Magic erasers on walls, steel wool on glass, bleach with vinegar: nine popular cleaning hacks that can damage a rental, and what to do instead.',
      keywords: ['cleaning hacks to avoid', 'viral cleaning hacks', 'rental cleaning mistakes', 'magic eraser on walls'],
    },
    content: `
      <p>A cleaning hack only has to look good for 15 seconds. You have to hand the house back afterwards. A dirty wall can be cleaned, but a damaged one may need repainting, and that can end up as a bond claim.</p>

      <h2>1. Mixing bleach and vinegar</h2>
      <p><strong>Never do this.</strong> Bleach and acids such as vinegar react and release ${link('https://recalls-rappels.canada.ca/en/alert-recall/reduce-your-risk-toxic-gases-never-mix-bleach-other-cleaning-products', 'toxic chlorine gas')}. Bleach and ammonia are dangerous together too. A small bathroom with the door shut is the worst place for it.</p>
      <p><strong>Do this instead:</strong> use one product at a time, rinse it away fully, and keep the fan on and the window open.</p>

      <h2>2. Magic erasers all over the walls</h2>
      <p>The white sponge works because it's a very fine abrasive. Rub hard and it can take the sheen off the paint, leaving dull or shiny patches that show up when light hits the wall.</p>
      <p><strong>Do this instead:</strong> start with a soft cloth, warm water and a drop of dishwashing liquid. If you still need the sponge, test it behind a door and use almost no pressure.</p>

      <h2>3. Steel wool on the shower screen or oven glass</h2>
      <p>It can leave fine scratches, and scratches don't clean off.</p>
      <p><strong>Do this instead:</strong> let a soap scum remover or oven cleaner sit for the time on the label, then use a non-scratch pad.</p>

      <h2>4. Oven cleaner on everything greasy</h2>
      <p>Strong oven cleaners are often caustic. Many labels warn against using them on aluminium, which is a common material for range hood filters. They can also mark benchtops and painted surfaces.</p>
      <p><strong>Do this instead:</strong> soak filters in hot water with dishwashing liquid, and keep oven cleaner inside the oven.</p>

      <h2>5. Baking soda and vinegar for every job</h2>
      <p>The fizz is fun to watch, but the two mostly cancel each other out and leave you with salty water. It won't usually ruin anything, but it can waste an afternoon.</p>
      <p><strong>Do this instead:</strong> use baking soda alone as a gentle scrub, and vinegar alone on glass and water marks.</p>

      <h2>6. Vinegar on stone benchtops</h2>
      <p>Acid can etch marble, limestone and travertine. The dull ring it leaves is damage, not dirt.</p>
      <p><strong>Do this instead:</strong> use a pH-neutral cleaner, or water with a little dishwashing liquid.</p>

      <h2>7. A soaking wet mop on timber or laminate</h2>
      <p>Water gets into the joins and can make boards swell or lift.</p>
      <p><strong>Do this instead:</strong> vacuum first, then use a mop that's damp and well wrung out.</p>

      <h2>8. Toothpaste in nail holes</h2>
      <p>It shrinks, it can yellow, and property managers know this one.</p>
      <p><strong>Do this instead:</strong> check your entry condition report and ask before you fill anything. A bad patch can look worse than a small hole.</p>

      <h2>9. Scented candles and sprays to hide a smell</h2>
      <p>Perfume over pet or smoke smell just gives you two smells. It can also make a property manager look harder.</p>
      <p><strong>Do this instead:</strong> open the windows, wash hard surfaces, and treat carpets and fabric at the source.</p>

      <h2>The 10-second rule</h2>
      <p>Before you try any hack in a rental, ask three things: have I read the label, have I tested a hidden spot, and could I undo it? If any answer is no, skip it.</p>
      <p>Know someone who's moving? Send them this before they buy the steel wool. For the full list of what gets cleaned, use our free <a href="/checklist">bond cleaning checklist</a>.</p>
    `,
    faqs: [
      { question: 'Can I use a magic eraser on rental walls?', answer: 'Use it as a last resort. It is a fine abrasive and can change the sheen of the paint. Try a soft cloth with mild soapy water first, then test the sponge somewhere hidden.' },
      { question: 'Is it safe to mix bleach and vinegar?', answer: 'No. Mixing them releases toxic chlorine gas. Use one product at a time and rinse the area fully before using another.' },
    ],
  }),

  post({
    _id: 'share-2',
    title: '17 Spots Everyone Forgets When Moving Out (Save This List)',
    slug: 'spots-everyone-forgets-when-moving-out',
    readTime: 4,
    tags: ['Bond Cleaning', 'Checklist', 'Moving Out', 'Tenants'],
    featuredImage: { url: '/images/BondEnd of lease/cda-bond-14.jpg' },
    excerpt: 'You cleaned the oven and mopped the floors. Now check the top of the door, the fan blades and 15 other places.',
    seo: {
      title: '17 Spots Everyone Forgets When Moving Out',
      description: 'The most commonly missed cleaning spots before an exit inspection, room by room, with a quick fix for each. Save the list before you hand back the keys.',
      keywords: ['moving out cleaning list', 'missed spots bond clean', 'exit inspection checklist', 'end of lease cleaning tips'],
    },
    content: `
      <p>The big jobs are easy to remember. It's the small ones that get noticed when the rooms are empty and the light is on. Screenshot this list and walk through with your phone torch.</p>

      <h2>Kitchen</h2>
      <ol>
        <li><strong>Range hood filters.</strong> Pull them out and hold them up to the light.</li>
        <li><strong>The oven door, inside and out.</strong> Check the top edge and the seal too.</li>
        <li><strong>On top of the wall cupboards.</strong> Grease and dust make a sticky layer up there.</li>
        <li><strong>Under the sink.</strong> Look for drips, rings and old crumbs.</li>
        <li><strong>The dishwasher filter and door edge.</strong> Food collects where you can't see it when it's closed.</li>
      </ol>

      <h2>Bathroom and laundry</h2>
      <ol start="6">
        <li><strong>The exhaust fan cover.</strong> Look up. It's often grey with dust.</li>
        <li><strong>Behind the toilet.</strong> Include the base, the hinges and the pipe.</li>
        <li><strong>The shower door track.</strong> An old toothbrush gets into the corners.</li>
        <li><strong>The plug hole and overflow.</strong> Hair and soap build up around the edge.</li>
        <li><strong>Behind the washing machine space.</strong> Lint and spilled powder love that corner.</li>
      </ol>

      <h2>Bedrooms and living areas</h2>
      <ol start="11">
        <li><strong>Tops of doors and door frames.</strong> Run a finger along one and you'll see why.</li>
        <li><strong>Ceiling fan blades.</strong> Clean the top side, not just the part you can see.</li>
        <li><strong>Light switches and power points.</strong> Wipe with a barely damp cloth, never a wet one.</li>
        <li><strong>Sliding door and window tracks.</strong> Vacuum first, then wipe. Water on dry dirt makes mud.</li>
        <li><strong>Wardrobe shelves and rails.</strong> Dust sits where your clothes used to hide it.</li>
        <li><strong>Air conditioner filters.</strong> Switch the unit off before you take them out.</li>
      </ol>

      <h2>Outside</h2>
      <ol start="17">
        <li><strong>Balcony and garage corners.</strong> Sweep up leaves, cobwebs and anything left on a shelf.</li>
      </ol>

      <h2>The torch trick</h2>
      <p>Turn the lights off and hold your phone torch almost flat against walls, benches and glass. Smears and dust cast tiny shadows that you won't see from the front. It takes five minutes and shows you what's left.</p>
      <p>Tag the friend who's moving next. If you'd rather hand the whole list to someone else, see our <a href="/bond-cleaning-prices">bond cleaning prices</a> or the <a href="/checklist">full checklist</a>.</p>
    `,
    faqs: [
      { question: 'What should I clean last when moving out?', answer: 'Floors. Work from the top of the room down, finish with vacuuming and mopping, and do carpets at the very end so nobody walks on them while they dry.' },
      { question: 'Should the house be empty before I clean?', answer: 'Yes, if you can. Empty rooms are quicker to clean, and you can see marks and dust that furniture was hiding.' },
    ],
  }),

  post({
    _id: 'share-3',
    title: 'DIY Bond Clean or Pay Someone? The Honest Maths',
    slug: 'diy-bond-clean-or-pay-honest-maths',
    readTime: 5,
    tags: ['Bond Cleaning', 'Cost', 'DIY', 'Tenants'],
    featuredImage: { url: '/images/BondEnd of lease/cda-bond-16.jpg' },
    excerpt: 'We clean for a living, and sometimes doing it yourself is the better choice. Here’s how to work out which one suits you.',
    seo: {
      title: 'DIY Bond Clean vs Paying a Cleaner: The Honest Maths',
      description: 'Should you do your own bond clean or pay for one? Real prices, a simple sum to work out what your weekend is worth, and when DIY makes sense.',
      keywords: ['DIY bond clean', 'is a bond clean worth it', 'bond cleaning cost', 'can I do my own bond clean'],
    },
    content: `
      <p><strong>Short answer:</strong> do it yourself if the place is small, already well kept, and you have a free weekend. Pay for it if you're moving and working at the same time, the oven or bathroom needs serious work, or you want someone else to come back if something is missed.</p>
      <p>We sell bond cleans, so keep that in mind. We've still tried to make this fair.</p>

      <h2>What a professional clean costs</h2>
      <p>These are our own <a href="/bond-cleaning-prices">advertised prices</a>, including GST:</p>
      <table><thead><tr><th>Home</th><th>Price</th></tr></thead><tbody>${priceRows}</tbody></table>
      <p>Optional extras, for standard sizes:</p>
      <ul>${extraRows}</ul>
      <p>${PRICE_STATEMENT}</p>

      <h2>What DIY really costs</h2>
      <p>The products are the cheap part. The real cost is hours. Try this sum:</p>
      <p><strong>Cleaner's price ÷ hours it would take you = what you'd save per hour.</strong></p>
      <p>For example, say a 2 bedroom, 1 bathroom unit would take you 12 hours. A $550 clean divided by 12 is about $46 an hour. If you'd happily work for that, DIY makes sense. If you'd have to take unpaid leave or pay for an extra week of rent, it may not.</p>

      <h2>DIY makes sense when</h2>
      <ul>
        <li>You've cleaned regularly and the oven isn't scary</li>
        <li>The place is empty at least two days before the keys are due</li>
        <li>You have a friend to help and a decent vacuum</li>
        <li>You can go back and fix something if the property manager asks</li>
      </ul>

      <h2>Paying makes sense when</h2>
      <ul>
        <li>Your move-out and move-in are on the same day</li>
        <li>There's mould, baked-on grease or years of soap scum</li>
        <li>You're moving far away and can't come back for a re-clean</li>
        <li>You're sharing the bill. $650 split between three housemates is about $217 each</li>
      </ul>

      <h2>The middle option</h2>
      <p>Do the easy rooms yourself, and compare the cost of getting help with only the hard parts, such as the carpets. Ask for a price on both before you decide.</p>

      <h2>Whichever you choose</h2>
      <p>Use a <a href="/checklist">proper checklist</a>, take dated photos, and keep your receipts. If you book us and your property manager or owner reports a cleaning issue in writing within 7 days, we return within 3 days and fix items in your agreed clean for free.</p>
      <p>Housemates arguing about this right now? Send them the maths.</p>
    `,
    faqs: [
      { question: 'Can I do my own bond clean?', answer: 'Yes. What matters is the condition you leave the property in, compared with your entry condition report. Read your agreement, use a checklist and take photos when you finish.' },
      { question: 'How long does a professional bond clean take?', answer: 'For our team, a one to two-bedroom unit usually takes 3 to 4 hours. A three to four-bedroom house takes 5 to 8 hours, depending on its condition.' },
    ],
  }),

  post({
    _id: 'share-4',
    title: 'The 10-Minute Move-In Video That Could Save Your Bond',
    slug: 'move-in-video-could-save-your-bond',
    readTime: 4,
    tags: ['Renting', 'Moving In', 'Tenants', 'Queensland'],
    featuredImage: { url: '/images/BondEnd of lease/cda-bond-18.jpg' },
    excerpt: 'Before the first box goes inside, get your phone out. This is what to film, room by room, and what to do with it.',
    seo: {
      title: 'The Move-In Video That Could Save Your Rental Bond',
      description: 'Film this on day one of your Queensland rental: a 10-minute room-by-room video plan, plus the 7-day entry condition report deadline to remember.',
      keywords: ['move in video rental', 'entry condition report Queensland', 'protect rental bond', 'moving into a rental checklist'],
    },
    content: `
      <p>Bond arguments often come down to one question: was that mark already there? A video from day one can answer it. It's free, and it takes about 10 minutes.</p>

      <h2>Film before the boxes go in</h2>
      <p>Start at the front door and say the date and address out loud. Turn on every light. Move slowly, and hold each shot for a few seconds so you can pause it later.</p>

      <h2>What to film</h2>
      <ul>
        <li><strong>Every wall, floor and ceiling.</strong> Go around each room in the same direction so nothing is skipped.</li>
        <li><strong>Marks, chips and stains.</strong> Film them close up, then step back to show where they are.</li>
        <li><strong>Inside the oven, cupboards and wardrobes.</strong></li>
        <li><strong>Shower, grout and silicone.</strong> Old mould stains are easy to forget by the time you leave.</li>
        <li><strong>Carpet.</strong> Get low so stains and worn paths show up.</li>
        <li><strong>Blinds, screens and window tracks.</strong> Open and close them on camera.</li>
        <li><strong>Things that don't work.</strong> Film the tap dripping or the fan rattling.</li>
        <li><strong>Outside.</strong> Garage floor, balcony, garden and fences.</li>
      </ul>

      <h2>Now do the part that matters most</h2>
      <p>The video supports your ${RTA_ENTRY}. It doesn't replace it. In Queensland, you add your comments to the report and return it to the property manager or owner within <strong>7 days</strong> of moving in or getting your copy, whichever is later. They must then give you a signed copy within 14 days.</p>
      <p>Write down everything you filmed. "Small chip on kitchen bench, left of sink" is much more useful than "some wear".</p>

      <h2>Store it somewhere you'll find it</h2>
      <ol>
        <li>Email the photos to yourself, so there's a date on them</li>
        <li>Save the video to cloud storage, not just your phone</li>
        <li>Keep it in a folder with your lease and condition report</li>
      </ol>

      <h2>Do it again when you leave</h2>
      <p>Film the same path after your final clean. Side by side, the two videos show exactly how you left the place. Then follow our guide on <a href="/blog/how-to-get-your-bond-back-queensland">getting your bond back in Queensland</a>.</p>
      <p>Got a friend picking up keys this week? Send this to them today, because it only works before they unpack.</p>
      <p><em>This is general information, not legal advice. Check the RTA website for current rules.</em></p>
    `,
    faqs: [
      { question: 'How long do I have to return the entry condition report in Queensland?', answer: 'You have 7 days from the later of moving in or receiving your copy of the report. The property manager or owner then has 14 days to give you a signed copy.' },
      { question: 'I moved in months ago. Is it too late?', answer: 'You can’t recreate day one, but take photos now, report any problems in writing, and look for early photos on your phone that show the rooms in the background.' },
    ],
  }),
];
