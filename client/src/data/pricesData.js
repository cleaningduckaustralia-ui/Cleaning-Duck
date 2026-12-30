// All advertised prices live here. Change a number once and every page that shows it updates.
const BATHROOMS = '1 or 2 bathrooms';

export const HOME_PRICES = [
  { id: '1', beds: 1, title: '1 Bedroom', detail: BATHROOMS, price: 450 },
  { id: '2', beds: 2, title: '2 Bedroom', detail: BATHROOMS, price: 550 },
  { id: '3', beds: 3, title: '3 Bedroom', detail: BATHROOMS, price: 650 },
  { id: '4', beds: 4, title: '4 Bedroom', detail: BATHROOMS, price: 750 },
  { id: '5', beds: 5, title: '5 Bedroom', detail: 'Priced for your home', price: null },
  { id: '6', beds: 6, title: '6 Bedroom', detail: 'Priced for your home', price: null },
];

// Homes with more bathrooms than this get a custom quote.
export const BATHROOMS_INCLUDED = 2;

export const EXTRA_PRICES = [
  { id: 'carpet', icon: '🧹', title: 'Carpet steam cleaning', unit: 'room', price: 33, note: 'Standard-size room' },
  { id: 'couch', icon: '🛋️', title: 'Couch steam cleaning', unit: 'seat', price: 33, note: 'Standard-size seat' },
  { id: 'wall', icon: '🧽', title: 'Full wall wash', unit: 'wall', price: 33, note: 'Standard-size wall' },
  { id: 'blind', icon: '🪟', title: 'Blind cleaning', unit: 'blind', price: 15, note: 'Standard-size blind' },
];

export const PRICE_VARIES = 'Prices may vary according to the condition of the property.';

export const PRICE_STATEMENT =
  'All advertised prices include GST. Carpet steam cleaning, couch steam cleaning, blind cleaning and full wall wash are optional extras, priced on top of your clean.';

// "What's included" on the prices page. The full list is on the checklist page.
export const INCLUDED_GROUPS = [
  { title: 'Kitchen', items: ['Oven inside and out', 'Stovetop and range hood', 'Benchtops and splashback', 'Cupboards inside and out', 'Sink and taps shined'] },
  { title: 'Bathrooms', items: ['Shower recess and glass', 'Bath, basin and vanity', 'Toilet scrubbed and disinfected', 'Mould scrubbed', 'Mirrors and exhaust fan'] },
  { title: 'Bedrooms and living', items: ['Wardrobes and cupboards', 'Skirting boards and doors', 'Switches and power points', 'Ceiling fans and air-con filters', 'Floors vacuumed and mopped'] },
  { title: 'Windows and outside', items: ['Windows and tracks', 'Window sills', 'Balcony or deck swept and mopped', 'Garage swept and mopped', 'Cobwebs removed'] },
];

export const PRICE_FACTORS = [
  { title: 'Size of the home', text: 'Bedrooms set the starting price. One or two bathrooms are included. A third bathroom or a second living area takes longer, so we quote those homes individually.' },
  { title: 'Condition', text: 'Our prices are for a home in average condition. Baked-on oven grease, heavy mould, pet hair or very marked walls add time, and that can change the price.' },
  { title: 'Extras you choose', text: 'Carpet and couch steam cleaning, blinds and full wall washes are only added if you ask for them.' },
];

export const FIXED_VS_HOURLY = [
  { point: 'What you pay', fixed: 'Agreed before you book', hourly: 'Known once the clean is finished' },
  { point: 'If the clean takes longer', fixed: 'The agreed clean stays at the agreed price', hourly: 'You pay for the extra hours' },
  { point: 'What gets cleaned', fixed: 'Everything on the checklist', hourly: 'As much as fits in the time booked' },
  { point: 'If the agent finds an issue', fixed: 'We return and fix agreed items for free', hourly: 'Ask first, as a return visit may be charged' },
];

export const QUOTE_QUESTIONS = [
  'Does the price include GST?',
  'Are the oven, windows and tracks included, or are they extras?',
  'What happens if the property manager finds a problem?',
  'Is carpet steam cleaning included, and what does it cost if not?',
];

export const PRICE_FAQS = [
  { question: 'How much does a bond clean cost?', answer: 'Our advertised prices are $450 for 1 bedroom, $550 for 2 bedrooms, $650 for 3 bedrooms and $750 for 4 bedrooms, each with 1 or 2 bathrooms and including GST. Homes with 5 or 6 bedrooms get a custom quote. Prices may vary according to the condition of the property.' },
  { question: 'Do your prices include GST?', answer: 'Yes. All advertised prices include GST.' },
  { question: 'Is carpet steam cleaning included?', answer: 'Carpets are vacuumed as part of a bond clean. Steam cleaning is an optional extra at $33 per standard-size room.' },
  { question: 'What if my home doesn’t match a listed size?', answer: 'Send us your bedrooms, bathrooms and suburb and we will quote it for you. A third bathroom, extra living areas and larger homes are quoted individually.' },
  { question: 'Could my price be different?', answer: 'Yes. Our prices are based on a property in average condition. Heavy grease, mould or very marked walls can take extra work, so tell us about them when you ask for a quote and we will confirm your price before you book.' },
  { question: 'What happens if the property manager finds a problem?', answer: 'If your property manager or owner reports a cleaning issue in writing within 7 days of the clean, we return within 3 days and fix items in your agreed clean free of charge.' },
];
