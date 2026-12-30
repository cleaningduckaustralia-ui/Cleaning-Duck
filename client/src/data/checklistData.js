// Content for the /checklist page. Edit the wording here; the page updates itself.

const WALLS = 'Clean all walls and remove any cobwebs from walls and ceilings. Clean any marks from walls';
const LIGHTS_ACCESSIBLE = 'Light fittings cleaned (where accessible & reasonably practical)';
const SWITCHES = 'Light switches/power points cleaned';
const DOORS = 'Clean door surfaces, frames and tracks';
const DOOR_FRAMES = 'Fingerprints wiped from door frames';
const CUPBOARDS = 'Cupboards cleaned inside and out';
const WINDOWS_SILLS = 'Windows & tracks cleaned & sills wiped down';
const FLOORS = 'Floors vacuumed and mopped';
const AIRCONS = 'Air-cons wiped and filters cleaned';

// Shown first on the page, because it applies to every room below.
export const EVERY_ROOM = [
  'Cobwebs removed from walls and ceilings',
  'Marks cleaned from walls',
  'Skirting boards wiped down',
  'Doors, frames and tracks cleaned',
  'Light switches and power points cleaned',
  'Light fittings cleaned where we can safely reach',
  'Windows, tracks and sills cleaned',
  'Floors vacuumed, and hard floors mopped',
];

export const CHECKLIST_AREAS = [
  {
    id: 'entry-hallway',
    icon: '🚪',
    title: 'Entry / Hallway',
    items: [
      'Spot clean all walls and remove any cobwebs from walls and ceilings. Clean any marks from walls',
      'Wipe down skirting boards',
      'Clean and dust lighting, switches and fixtures',
      'Vacuum and mop entryways and other hard surface floors',
      'Dust and remove cobwebs',
      'Wipe down inside and outside of doors',
    ],
  },
  {
    id: 'kitchen',
    icon: '🍳',
    title: 'Kitchen',
    items: [
      'Stove top and range-hood cleaned',
      'Clean oven inside/outside',
      'Bench tops and backsplash cleaned',
      CUPBOARDS,
      'Exterior of appliances cleaned',
      'Clean and shine sink and taps',
      'Windows & tracks cleaned',
      'Sills wiped down',
      SWITCHES,
      LIGHTS_ACCESSIBLE,
      'Tiles and fittings cleaned',
      WALLS,
      'Skirting boards cleaned',
      DOORS,
      FLOORS,
    ],
  },
  {
    id: 'bedrooms',
    icon: '🛏️',
    title: 'Bedrooms',
    items: [
      'Mirrors cleaned',
      'Windows & tracks cleaned',
      'Sills wiped down',
      DOOR_FRAMES,
      'Carpets vacuumed (we do offer a Carpet Cleaning Service at an additional cost)',
      'Non-carpeted floors vacuumed and mopped',
      WALLS,
      'Clean skirting boards',
      'Clean cupboards and built-in wardrobes',
      DOORS,
      'All light switches/power points cleaned',
      'Dust and clean ceiling fans',
      AIRCONS,
      LIGHTS_ACCESSIBLE,
    ],
  },
  {
    id: 'bathroom',
    icon: '🛁',
    title: 'Bathroom',
    items: [
      'Bath cleaned & rinsed',
      'Shower recess scrubbed, fittings and glass cleaned',
      'Mould scrubbed',
      'Basin and vanity scrubbed',
      'Toilets scrubbed and disinfected',
      'Mirrors cleaned and polished',
      'Window sills wiped down',
      FLOORS,
      'Exhaust fan cleaned',
      SWITCHES,
      'Light fittings cleaned',
      'Tiles and fittings cleaned',
      WALLS,
      'Clean skirting boards',
      DOOR_FRAMES,
      CUPBOARDS,
      WINDOWS_SILLS,
      DOORS,
    ],
  },
  {
    id: 'common-areas',
    icon: '🛋️',
    title: 'Common Areas',
    subtitle: 'Lounge rooms, family and dining rooms',
    items: [
      WALLS,
      'Clean skirting boards',
      WINDOWS_SILLS,
      LIGHTS_ACCESSIBLE,
      FLOORS,
      'Dust and clean fans',
      AIRCONS,
      DOOR_FRAMES,
      SWITCHES,
      CUPBOARDS,
      DOORS,
    ],
  },
  {
    id: 'laundry',
    icon: '🧺',
    title: 'Laundry',
    items: [
      WINDOWS_SILLS,
      FLOORS,
      'Ceiling/exhaust fan cleaned',
      SWITCHES,
      'Light fittings cleaned',
      'Tiles and fittings cleaned',
      'Cobwebs removed',
      WALLS,
      'Skirting boards cleaned',
      DOOR_FRAMES,
      CUPBOARDS,
      DOORS,
    ],
  },
  {
    id: 'air-conditioners-fans-vents',
    icon: '❄️',
    title: 'Air Conditioners / Exhaust Fans / Vents',
    items: [
      AIRCONS,
      'Fans cleaned in all internal areas',
      'Exhaust fans cleaned',
      'Vents cleaned',
    ],
  },
  {
    id: 'balcony-deck',
    icon: '🌿',
    title: 'Balcony / Deck',
    items: ['General sweep & mop'],
    note: 'If there are grease or oil marks from a BBQ, you may consider having these areas pressure cleaned. Likewise if your balcony or deck is quite dirty.',
  },
  {
    id: 'garage',
    icon: '🚗',
    title: 'Garage Area',
    items: ['General sweep & mop'],
    note: 'If there are grease or oil marks from a car, you may consider having these areas pressure cleaned.',
  },
];

export const EXTRA_TASKS = [
  'External windows (reachable only)',
  'Spot wall cleaning (extra scrubbing if the walls are very dirty and mouldy)',
  'Blind detail cleaning',
  'Furnished property',
  'Extra kitchen appliances which are not included in the above checklist',
];

export const IMPORTANT_NOTES = [
  {
    title: 'Quotes and property condition',
    text: 'All phone and quote estimates are based on the property being in average condition. Please be advised that permanent marks/stains on the carpet are not guaranteed.',
  },
  {
    title: 'Items that don’t apply to your property',
    text: 'We understand that every property is unique. If certain items listed above are not relevant to your property, rest assured, there will be no charge for those services. Your satisfaction is our priority.',
  },
  {
    title: 'Reporting an issue',
    text: 'If there is any issue regarding our services, we must receive written notice from the property manager or home owner stating the defects within 7 days of work completion (the defects must fall within the scope of agreed work). We have 3 days to return to the property (in most cases we can be there the following day) and rectify the issues.',
  },
  {
    title: 'Heavy objects',
    text: 'Cleaners are not responsible for lifting or moving heavy objects such as dishwashers, refrigerators, or washing machines during cleaning sessions. Clients must arrange for qualified professionals to assist with such tasks to ensure safety and prevent accidents.',
  },
];

export const NOT_COVERED = [
  {
    title: 'Removal of stickers or removable hooks',
    text: 'We do not remove stickers or removable hooks from walls as there is a chance that we could damage your wall or paint work. If you specifically request us to remove these, we will not accept any liability resulting from such damage.',
  },
  {
    title: 'Removal or shifting of furniture',
    text: 'Our cleaners are not trained in how to correctly lift furniture; therefore, in the interests of safety and protection of your property, we do not encourage our cleaners to lift or move furniture.',
  },
  {
    title: 'Ceiling cleaning',
    text: 'Unless you specifically request us to clean your ceiling/s, we do not clean ceilings as part of a bond clean. Should you require your ceiling or specific area/s of your ceiling cleaned, additional charges may apply dependent on the time needed to complete this task.',
  },
  {
    title: 'Tile & grout cleaning',
    text: 'Although our cleaners will manually scrub tiled areas as part of a bond clean, we do not specialise in tile and grout cleaning. A professional tile and grout clean may be warranted dependent on the condition of your tiles and/or grout, which is a service separate to that of our bond clean.',
  },
];

export const GUARANTEE_STEPS = [
  { title: 'We clean to this checklist', text: 'Your clean covers the items on this page, plus any extras you have added.' },
  { title: 'Your property manager inspects', text: 'If they find a cleaning issue, send it to us in writing within 7 days of the clean.' },
  { title: 'We come back and fix it', text: 'We return within 3 days and fix items from your agreed clean, free of charge.' },
];

export const BEFORE_CLEAN = [
  'Take everything out, including rubbish and items inside cupboards.',
  'Leave the power and water connected until after the clean.',
  'Empty the fridge and move large appliances if you want the floor behind them cleaned.',
  'Send us access details, such as keys, gate codes, lift bookings and parking.',
  'Check your lease for carpet cleaning or pest treatment, so there are no surprises.',
  'Take dated photos once the clean is done.',
];

export const RETURN_VISIT = [
  'While we strive to achieve a certain cleaning standard on our initial attempt, it’s important to note that certain factors, such as the property’s condition or additional cleaning requirements from the real estate’s perspective, may result in some oversights. However, we offer a solution: we will return free of cost to address any overlooked items.',
  'However, if you fail to provide us with sufficient notice or access for the return visit and cleanup, no refund or compensation will be provided. Therefore, we kindly ask that you ensure ample time is allocated for the cleaning to be finalised with your real estate.',
];
