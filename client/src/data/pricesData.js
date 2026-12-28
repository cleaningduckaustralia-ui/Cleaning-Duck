// All advertised prices live here. Change a number once and every page that shows it updates.
export const HOME_PRICES = [
  { id: '1-1', beds: 1, title: '1 Bedroom', detail: '1 bathroom', price: 450 },
  { id: '2-1', beds: 2, title: '2 Bedroom', detail: '1 bathroom', price: 550 },
  { id: '3-2', beds: 3, title: '3 Bedroom', detail: '2 bathrooms', price: 650 },
  { id: '4-2', beds: 4, title: '4 Bedroom', detail: '2 bathrooms', price: 750 },
  { id: '5', beds: 5, title: '5 Bedroom', detail: 'Priced for your home', price: null },
  { id: '6', beds: 6, title: '6 Bedroom', detail: 'Priced for your home', price: null },
];

export const EXTRA_PRICES = [
  { id: 'carpet', icon: '🧹', title: 'Carpet steam cleaning', unit: 'room', price: 33, note: 'Standard-size room' },
  { id: 'couch', icon: '🛋️', title: 'Couch steam cleaning', unit: 'seat', price: 33, note: 'Standard-size seat' },
  { id: 'wall', icon: '🧽', title: 'Full wall wash', unit: 'wall', price: 33, note: 'Standard-size wall' },
  { id: 'blind', icon: '🪟', title: 'Blind cleaning', unit: 'blind', price: 15, note: 'Standard-size blind' },
];

export const PRICE_STATEMENT =
  'All advertised prices include GST. Additional services such as carpet steam cleaning, couch steam cleaning, blind cleaning, full wall wash and other optional services are quoted separately.';

export const PRICE_FAQS = [
  { question: 'How much does a bond clean cost?', answer: 'Our advertised prices are $450 for 1 bedroom and 1 bathroom, $550 for 2 bedrooms and 1 bathroom, $650 for 3 bedrooms and 2 bathrooms, and $750 for 4 bedrooms and 2 bathrooms, including GST. Homes with 5 or 6 bedrooms get a custom quote.' },
  { question: 'Do your prices include GST?', answer: 'Yes. All advertised prices include GST.' },
  { question: 'Is carpet steam cleaning included?', answer: 'Carpets are vacuumed as part of a bond clean. Steam cleaning is an optional extra at $33 per standard-size room.' },
  { question: 'What if my home doesn’t match a listed size?', answer: 'Send us your bedrooms, bathrooms and suburb and we will quote it for you. Extra bathrooms, extra living areas and larger homes are quoted individually.' },
  { question: 'Could my price be different?', answer: 'Our prices are based on a property in average condition. Heavy grease, mould or very marked walls can take extra work, so tell us about them when you ask for a quote.' },
  { question: 'What happens if the property manager finds a problem?', answer: 'If your property manager or owner reports a cleaning issue in writing within 7 days of the clean, we return within 3 days and fix items in your agreed clean free of charge.' },
];
