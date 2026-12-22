import { SUBURB_REGIONS } from '../utils/constants';

const suburbsFor = (name) => SUBURB_REGIONS.find((r) => r.region.startsWith(name))?.suburbs || [];

// Local bond cleaning pages. Keep each one genuinely different and true to that area.
export const AREAS = [
  {
    path: '/bond-cleaning-brisbane',
    name: 'Brisbane',
    image: '/images/BondEnd of lease/cda-bond-10.jpg',
    title: 'Bond Cleaning Brisbane | 100% Bond-Back Guarantee',
    description:
      'Bond cleaning across Brisbane, Logan and Ipswich, from inner-city apartments to Queenslanders. Free re-clean guarantee, open 7 days. Get a free quote.',
    intro:
      'We clean rental apartments, townhouses and family homes across Brisbane, Logan and Ipswich, ready for your exit inspection. If your property manager or owner reports a cleaning issue in writing within 7 days, we return within 3 days and fix it free.',
    localTitle: 'What’s different about bond cleaning in Brisbane',
    local: [
      { title: 'Inner-city apartments', text: 'In the CBD, Fortitude Valley, Newstead and South Brisbane, we plan around lift bookings, visitor parking and building hours. Balcony glass, European laundries and ducted air-con grilles need extra attention.' },
      { title: 'Queenslanders and older homes', text: 'In suburbs such as Paddington and Annerley, timber walls, casement windows and high ceilings collect dust along every ledge. We work from the top down so it doesn’t resettle.' },
      { title: 'Family homes in the suburbs', text: 'Larger homes in areas such as Carindale, Aspley and Springfield usually mean more bathrooms, more window tracks, and a garage and patio to sweep.' },
    ],
    suburbs: suburbsFor('Brisbane'),
    faqs: [
      { question: 'Do you clean apartments in the Brisbane CBD?', answer: 'Yes. Tell us about lift bookings, parking and building access when you ask for a quote, so we can plan the visit.' },
      { question: 'Do you cover Logan and Ipswich?', answer: 'Yes. Our Brisbane service includes Logan, Ipswich and Springfield.' },
      { question: 'How long does a bond clean take in Brisbane?', answer: 'A one to two-bedroom unit usually takes 3 to 4 hours. A three to four-bedroom house takes 5 to 8 hours, depending on its condition.' },
    ],
    related: [
      { to: '/blog/bond-cleaning-cost-brisbane', label: 'How much does a bond clean cost in Brisbane?' },
      { to: '/blog/brisbane-apartment-bond-cleaning-guide-cbd-west-end', label: 'Brisbane apartment bond cleaning guide' },
    ],
  },
  {
    path: '/bond-cleaning-gold-coast',
    name: 'Gold Coast',
    image: '/images/BondEnd of lease/cda-bond-12.jpg',
    title: 'Bond Cleaning Gold Coast | 100% Bond-Back Guarantee',
    description:
      'Gold Coast bond cleaning from Coomera to Coolangatta. We deal with salt film, sandy tracks and bathroom mould. Free re-clean guarantee and free quotes.',
    intro:
      'We clean high-rise units, townhouses and family homes from Coomera to Coolangatta. If your property manager or owner reports a cleaning issue in writing within 7 days, we return within 3 days and fix it free.',
    localTitle: 'What’s different about bond cleaning on the Gold Coast',
    local: [
      { title: 'Salt on glass and frames', text: 'Near the beach in Main Beach, Surfers Paradise and Palm Beach, salt leaves a film on sliding doors and balcony glass. It smears if it’s only wiped, so it needs to be washed off properly.' },
      { title: 'Sand in every track', text: 'Sand settles in sliding door and window tracks and scratches as the doors move. We vacuum tracks before wiping them.' },
      { title: 'Humidity and bathroom mould', text: 'Units with small bathrooms and little airflow often get mould around silicone and grout. We scrub what can be removed and tell you if a mark is permanent.' },
    ],
    suburbs: suburbsFor('Gold Coast'),
    faqs: [
      { question: 'Do you clean high-rise apartments on the Gold Coast?', answer: 'Yes. Let us know about parking, lift access and building rules when you request a quote.' },
      { question: 'Do you clean balcony glass?', answer: 'We clean balcony doors and glass that can be reached safely. External windows can be added as an extra where we can reach them.' },
      { question: 'Can you do carpets on the same visit?', answer: 'Yes. Carpet cleaning can be added to your bond clean at an additional cost.' },
    ],
    related: [
      { to: '/blog/end-of-lease-cleaning-gold-coast-suburbs-checklist', label: 'Gold Coast exit inspection checklist' },
      { to: '/blog/failed-exit-inspection-cleaning-what-to-do', label: 'Failed your exit inspection? What to do next' },
    ],
  },
  {
    path: '/bond-cleaning-sunshine-coast',
    name: 'Sunshine Coast',
    image: '/images/BondEnd of lease/cda-bond-19.jpg',
    title: 'Bond Cleaning Sunshine Coast | 100% Bond-Back Guarantee',
    description:
      'Bond cleaning from Caloundra and Aura to Maroochydore, Buderim and Noosa. Free re-clean guarantee, open 7 days. Get your free Sunshine Coast quote.',
    intro:
      'We clean beachside units, new estate homes and hinterland-edge properties from Caloundra to Noosa. If your property manager or owner reports a cleaning issue in writing within 7 days, we return within 3 days and fix it free.',
    localTitle: 'What’s different about bond cleaning on the Sunshine Coast',
    local: [
      { title: 'Newer estate homes', text: 'In Aura, Birtinya and Sippy Downs, many rentals are only a few years old. Light grout, stone benchtops and dark tapware show every mark, so we use gentle products on them.' },
      { title: 'Beachside units', text: 'In Mooloolaba, Coolum Beach and Noosa Heads, expect sand in the tracks, salt on the glass and insects caught in the screens and light fittings.' },
      { title: 'Greener suburbs', text: 'Around Buderim and Nambour, damp shade and trees nearby mean more cobwebs, mould and dust on patios and window frames.' },
    ],
    suburbs: suburbsFor('Sunshine Coast'),
    faqs: [
      { question: 'Which parts of the Sunshine Coast do you cover?', answer: 'We cover the coast from Caloundra to Noosa, including Aura, Kawana, Maroochydore, Buderim, Sippy Downs and Nambour.' },
      { question: 'Can you clean a newly built rental safely?', answer: 'Yes. We choose products to suit stone, coated tapware and light grout, and avoid harsh scourers on them.' },
      { question: 'How far ahead should I book?', answer: 'Two to three weeks is best, especially for end-of-month dates. Contact us if your move is sooner and we will check availability.' },
    ],
    related: [
      { to: '/blog/bond-cleaning-sunshine-coast-caloundra-maroochydore-noosa', label: 'Sunshine Coast exit inspection guide' },
      { to: '/blog/when-to-book-bond-clean-moving-out-timeline', label: 'When to book your bond clean' },
    ],
  },
];
