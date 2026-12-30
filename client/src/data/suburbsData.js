// One page per suburb, at /bond-cleaning-<suburb>. Each page must stay genuinely different and
// true to that suburb: search engines ignore (or mark down) pages that only swap the name.
// To add a suburb, copy one entry and rewrite it. The page, sitemap and map link appear by themselves.
const photo = (n) => `/images/BondEnd of lease/cda-bond-${n}.jpg`;

const PAGES = [
  // ── Brisbane and Logan ──────────────────────────────────────────────────────
  {
    name: 'Brisbane CBD',
    region: 'Brisbane',
    image: photo('10'),
    description: 'Bond cleaning in the Brisbane CBD for studios and high-rise apartments. We plan around lifts, parking and building rules. From $450 incl. GST.',
    intro: 'We bond clean studios, one-bedroom units and high-rise apartments in the city centre, and plan each visit around your building’s access rules.',
    localTitle: 'Bond cleaning a city apartment',
    local: [
      { title: 'Access comes first', text: 'Many city towers need a lift booking, a visitor parking space or a sign-in at the front desk. Tell us your building’s rules when you book and we’ll allow for them.' },
      { title: 'Small kitchens work hard', text: 'In a compact apartment, cooking grease travels. We clean the range hood, splashback and cupboard tops as well as the oven and stovetop.' },
      { title: 'Glass and balcony doors', text: 'City dust settles in sliding door tracks and on the inside of large windows. Both show up quickly in an inspection with the blinds open.' },
    ],
    faqs: [
      { question: 'Do I need to book the lift for a bond clean in the CBD?', answer: 'Some buildings ask for it. Check with your building manager, then tell us the booking time and we will plan the clean around it.' },
      { question: 'Where do your cleaners park in the city?', answer: 'Visitor parking in your building is easiest. If there isn’t any, let us know when you book so we can work out the closest option together.' },
    ],
    nearby: ['Fortitude Valley', 'South Brisbane', 'Kangaroo Point', 'Spring Hill', 'Petrie Terrace', 'Milton'],
  },
  {
    name: 'New Farm',
    region: 'Brisbane',
    image: photo('12'),
    description: 'Bond cleaning in New Farm for older brick flats, Queenslanders and riverside apartments. Free re-clean guarantee. From $450 incl. GST.',
    intro: 'From older brick flats to riverside apartments, we get New Farm rentals ready for the final inspection.',
    localTitle: 'Bond cleaning New Farm’s older homes and flats',
    local: [
      { title: 'Character flats', text: 'New Farm has many older brick apartment blocks. Decorative cornices, timber window frames and original tiles hold dust, so we work from the top of each room down.' },
      { title: 'Queenslanders', text: 'Timber walls, breezeways and high ceilings mean more ledges and more cobwebs. We allow extra time for them when you tell us the home is a Queenslander.' },
      { title: 'Close to the river', text: 'Shaded units near the river can be damp. We check bathroom silicone, window seals and the backs of cupboards for mould.' },
    ],
    faqs: [
      { question: 'Can you clean original timber windows and floors?', answer: 'Yes. We use a lightly damp cloth or mop and a mild product, because too much water can lift old paint and swell timber.' },
      { question: 'My flat has no lift. Is that a problem?', answer: 'No. Just tell us which floor you’re on so we bring the right gear, especially if you’re adding carpet steam cleaning.' },
    ],
    nearby: ['Teneriffe', 'Fortitude Valley', 'Newstead', 'Kangaroo Point', 'Brisbane CBD'],
  },
  {
    name: 'Fortitude Valley',
    region: 'Brisbane',
    image: photo('14'),
    description: 'Bond cleaning in Fortitude Valley for modern apartments and converted warehouses. Lift and parking friendly. From $450 incl. GST.',
    intro: 'We bond clean modern apartments, studios and converted warehouse units in the Valley, seven days a week.',
    localTitle: 'What Valley apartments need',
    local: [
      { title: 'Main-road dust', text: 'Units facing busy streets collect fine dark dust on balconies, sills and sliding tracks. We vacuum the tracks first, then wash them.' },
      { title: 'Built-in laundries', text: 'Laundry cupboards are easy to forget at move-out. We clean the tub, the shelf, the floor under it and the exhaust vent.' },
      { title: 'Open-plan living', text: 'When the kitchen, dining and lounge share one room, cooking residue reaches the walls, fan and air-con filter too. We clean them as part of the job.' },
    ],
    faqs: [
      { question: 'Can you clean on a weekend in Fortitude Valley?', answer: 'Yes, we’re open 7 days. Weekend dates are popular, so book early and check whether your building limits weekend move-outs.' },
      { question: 'Do you clean furnished apartments?', answer: 'Yes. Furnished homes take longer, so tell us when you ask for a quote and we’ll price it properly.' },
    ],
    nearby: ['New Farm', 'Teneriffe', 'Newstead', 'Bowen Hills', 'Spring Hill', 'Brisbane CBD'],
  },
  {
    name: 'West End',
    region: 'Brisbane',
    image: photo('16'),
    description: 'Bond cleaning in West End for share houses, workers’ cottages and new riverside apartments. Free re-clean guarantee. From $450 incl. GST.',
    intro: 'West End mixes old timber cottages, busy share houses and new apartment towers. We bond clean all three.',
    localTitle: 'Bond cleaning in West End',
    local: [
      { title: 'Share houses', text: 'With several tenants moving at different times, jobs fall through the cracks. One bond clean at the end covers every room, including the ones nobody claims.' },
      { title: 'Timber cottages', text: 'Tongue-and-groove walls and old casement windows need careful wiping rather than soaking. We do the grooves, ledges and picture rails too.' },
      { title: 'New apartments', text: 'Newer units have stone benchtops, matte tapware and large shower screens. We use gentle products so nothing gets scratched or dulled.' },
    ],
    faqs: [
      { question: 'We’re a share house. Can we split the cost?', answer: 'You can split it any way you like between you. We just need one person to book, share the access details and make the payment.' },
      { question: 'Can you clean after everyone has moved out?', answer: 'Yes, that’s the best time. We can clean properly once the rooms, cupboards and wardrobes are empty.' },
    ],
    nearby: ['South Brisbane', 'Highgate Hill', 'Dutton Park', 'Woolloongabba', 'Toowong'],
  },
  {
    name: 'South Brisbane',
    region: 'Brisbane',
    image: photo('08'),
    description: 'Bond cleaning in South Brisbane and South Bank for apartments of every size. Planned around lifts and parking. From $450 incl. GST.',
    intro: 'We clean apartments around South Bank and the hospital precinct, ready for your property manager’s final check.',
    localTitle: 'Bond cleaning near South Bank',
    local: [
      { title: 'High-rise living', text: 'We ask about lift bookings, loading areas and building hours before the day, so your clean isn’t held up at the front door.' },
      { title: 'Two-bathroom units', text: 'Many two-bedroom apartments here have two bathrooms. Our 2 bedroom price already covers one or two.' },
      { title: 'Short handovers', text: 'Leases in busy buildings often turn over fast. Book your clean for the day after the furniture goes, with a day spare before keys are due.' },
    ],
    faqs: [
      { question: 'Is a second bathroom extra?', answer: 'No. Our 1 to 4 bedroom prices cover one or two bathrooms. Homes with three or more bathrooms get a custom quote.' },
      { question: 'Do you clean balconies in South Brisbane high-rises?', answer: 'Yes. We sweep and mop the balcony and clean the doors and tracks, plus any glass we can reach safely.' },
    ],
    nearby: ['West End', 'Highgate Hill', 'Woolloongabba', 'Kangaroo Point', 'Brisbane CBD'],
  },
  {
    name: 'Toowong',
    region: 'Brisbane',
    image: photo('18'),
    description: 'Bond cleaning in Toowong for student rentals, hillside units and family homes near UQ. Free re-clean guarantee. From $450 incl. GST.',
    intro: 'Toowong is a popular base for students and staff from the University of Queensland. We help tenants here hand back a spotless home.',
    localTitle: 'Bond cleaning for Toowong rentals',
    local: [
      { title: 'Student moves', text: 'Lots of leases finish around the end of the university year. Book two to three weeks ahead if you’re leaving in November, December or January.' },
      { title: 'Older walk-up units', text: 'Louvres, tiled bathrooms and older ovens take patience. We clean louvre blades individually and scrub tiles by hand.' },
      { title: 'Leafy streets', text: 'Trees close to the building mean leaf litter on balconies, cobwebs under eaves and insects in light fittings.' },
    ],
    faqs: [
      { question: 'I’m going overseas straight after my lease. Can you still help?', answer: 'Yes. Leave access details and your property manager’s contact with us before you fly, so any cleaning issue can be reported within the 7 days.' },
      { question: 'Do you clean single rooms?', answer: 'Our prices are for whole homes. If you only need one room and shared areas done, call us and we’ll tell you what’s possible.' },
    ],
    nearby: ['Auchenflower', 'Taringa', 'St Lucia', 'Milton', 'Indooroopilly'],
  },
  {
    name: 'Indooroopilly',
    region: 'Brisbane',
    image: photo('20'),
    description: 'Bond cleaning in Indooroopilly for units, townhouses and leafy family homes in Brisbane’s west. From $450 incl. GST, open 7 days.',
    intro: 'We bond clean units near the shopping centre, townhouses and larger family homes across Indooroopilly’s leafy hills.',
    localTitle: 'Bond cleaning in Brisbane’s leafy west',
    local: [
      { title: 'Damp and shade', text: 'Homes under big trees stay humid. We scrub mould from bathrooms and wipe window frames, and tell you if a mark is permanent.' },
      { title: 'Split-level homes', text: 'Stairs, landings and high windows all collect dust. Mention them when you ask for a price so we allow enough time.' },
      { title: 'Decks and patios', text: 'Outdoor areas are swept and mopped in every bond clean. Heavy dirt or barbecue grease may need pressure cleaning, which is separate.' },
    ],
    faqs: [
      { question: 'Will you remove mould from the bathroom ceiling?', answer: 'Mould on tiles, grout and silicone is scrubbed as part of the clean. Ceilings aren’t included, so ask us to add one if yours needs it.' },
      { question: 'Can you do carpets and the bond clean together?', answer: 'Yes. Carpet steam cleaning is $33 per standard-size room when you add it to your bond clean.' },
    ],
    nearby: ['Taringa', 'St Lucia', 'Chapel Hill', 'Fig Tree Pocket', 'Toowong'],
  },
  {
    name: 'Chermside',
    region: 'Brisbane',
    image: photo('22'),
    description: 'Bond cleaning in Chermside for modern units, townhouses and post-war homes on Brisbane’s northside. From $450 incl. GST.',
    intro: 'Chermside has plenty of low-rise unit blocks and established family homes. We clean both to exit-inspection standard.',
    localTitle: 'Northside bond cleaning',
    local: [
      { title: 'Low-rise unit blocks', text: 'Many two-bedroom units here have a small balcony, a laundry cupboard and one car space. All three are on the inspection list, and on ours.' },
      { title: 'Post-war homes', text: 'Older houses often have timber floors, sash windows and an enclosed sunroom. We treat the sunroom as a full room, windows and all.' },
      { title: 'Shift workers', text: 'If you work at one of the nearby hospitals, tell us your roster. We’re open from 5:30am to 10pm, so we can usually find a time that suits.' },
    ],
    faqs: [
      { question: 'Do you clean the garage or car space?', answer: 'A garage gets a general sweep and mop. Oil stains usually need pressure cleaning, which isn’t part of a bond clean.' },
      { question: 'How long does a two-bedroom unit in Chermside take?', answer: 'Usually 3 to 4 hours, depending on its condition and any extras you add.' },
    ],
    nearby: ['Aspley', 'Kedron', 'Wavell Heights', 'Geebung', 'Chermside West', 'Stafford Heights'],
  },
  {
    name: 'Carindale',
    region: 'Brisbane',
    image: photo('24'),
    description: 'Bond cleaning in Carindale for large family homes with extra living areas, garages and patios. Free re-clean guarantee, open 7 days.',
    intro: 'Rentals in Carindale are often big family homes. We bring the time and the checklist to match.',
    localTitle: 'Bond cleaning larger Carindale homes',
    local: [
      { title: 'More rooms, more tracks', text: 'A four-bedroom house can have a lot of windows and sliding doors. We clean the tracks, sills and frames as well as the glass inside.' },
      { title: 'Two living areas', text: 'Rumpus rooms and formal lounges are common here. Mention every living area when you ask for a price, as extra ones are quoted individually.' },
      { title: 'Homes with pets', text: 'Pet hair hides along skirting boards and in carpet edges. Check your lease, as it may also ask for flea treatment, which is a job for a pest company.' },
    ],
    faqs: [
      { question: 'What does a four-bedroom bond clean cost?', answer: 'Our advertised price is $750 including GST for 4 bedrooms and 1 or 2 bathrooms. Homes with a third bathroom or extra living areas are quoted individually.' },
      { question: 'Do you clean pool areas?', answer: 'No, pools and pool equipment aren’t part of a bond clean. We do sweep and mop the patio.' },
    ],
    nearby: ['Carina', 'Carina Heights', 'Belmont', 'Mansfield', 'Mount Gravatt East', 'Coorparoo'],
  },
  {
    name: 'Sunnybank',
    region: 'Brisbane',
    image: photo('26'),
    description: 'Bond cleaning in Sunnybank and Sunnybank Hills for brick homes, townhouses and share houses. From $450 incl. GST, open 7 days.',
    intro: 'We bond clean brick family homes, townhouses and student share houses in Sunnybank and the suburbs around it.',
    localTitle: 'Southside bond cleaning',
    local: [
      { title: 'Kitchens that get used', text: 'Regular wok or deep-fry cooking leaves a film above the stove. We degrease the range hood, splashback, cupboard doors and nearby walls.' },
      { title: 'Brick homes', text: 'Low-set brick houses usually have security screens and aluminium windows. We vacuum the tracks, then wipe the sills and frames.' },
      { title: 'Townhouse complexes', text: 'Stairs, a courtyard and a garage are all part of the handover. Let us know the visitor parking rules and gate code before we arrive.' },
    ],
    faqs: [
      { question: 'My oven and range hood are very greasy. Is that included?', answer: 'The oven and range hood are included. If the grease is heavy and baked on, tell us first, because it can take extra time and change the price.' },
      { question: 'Do you clean Sunnybank Hills too?', answer: 'Yes. We cover Sunnybank, Sunnybank Hills, Runcorn, Macgregor and nearby southside suburbs.' },
    ],
    nearby: ['Sunnybank Hills', 'Robertson', 'Macgregor', 'Runcorn', 'Mount Gravatt', 'Eight Mile Plains'],
  },
  {
    name: 'Logan',
    region: 'Brisbane',
    image: photo('28'),
    description: 'Bond cleaning across Logan, from Springwood and Shailer Park to Beenleigh and Browns Plains. From $450 incl. GST, open 7 days.',
    intro: 'We clean houses, duplexes and townhouses right across Logan City, between Brisbane and the Gold Coast.',
    localTitle: 'Bond cleaning across Logan',
    local: [
      { title: 'Established suburbs', text: 'In Woodridge, Kingston and Slacks Creek, many rentals are low-set brick homes with tiled living areas. We scrub floors, edges and corners, not just the middle.' },
      { title: 'New estates', text: 'Newer homes in areas such as Yarrabilba can still carry fine building dust in cupboards and tracks. We clear it out before we wash anything.' },
      { title: 'Bigger blocks', text: 'Garages, patios and sheds add up. A garage and patio sweep is included. Tell us about sheds so we can quote them.' },
    ],
    faqs: [
      { question: 'Which Logan suburbs do you cover?', answer: 'We cover all of Logan, including Springwood, Shailer Park, Loganholme, Beenleigh, Browns Plains, Marsden, Kingston and Woodridge.' },
      { question: 'Are prices in Logan the same as Brisbane?', answer: 'Yes. Our advertised bond cleaning prices are the same in Logan and Brisbane, and include GST.' },
    ],
    nearby: ['Springwood', 'Shailer Park', 'Slacks Creek', 'Kingston', 'Browns Plains', 'Beenleigh'],
  },
  {
    name: 'Springwood',
    region: 'Brisbane',
    image: photo('30'),
    description: 'Bond cleaning in Springwood, Logan for family homes, townhouses and units near the motorway. Free re-clean guarantee. From $450 incl. GST.',
    intro: 'Springwood sits at the northern end of Logan, close to the Pacific Motorway. We bond clean its family homes, townhouses and units.',
    localTitle: 'Bond cleaning in Springwood',
    local: [
      { title: 'Hillside homes', text: 'Split-level houses here often have internal stairs, high windows and a deck. Send us a photo or two and we can price them more accurately.' },
      { title: 'Bushland close by', text: 'Homes near bush reserves collect cobwebs, leaves and insects around lights and window frames. We clear them inside and at the entry.' },
      { title: 'Road dust', text: 'Near the motorway, fine dust builds up on sills and air-con filters. We wash the filters and wipe the unit down.' },
    ],
    faqs: [
      { question: 'Do you clean air-conditioner filters?', answer: 'Yes. We wipe the unit down and clean the filters. A full internal service is a job for an air-conditioning technician.' },
      { question: 'Can you clean Daisy Hill and Rochedale South as well?', answer: 'Yes. Both are right next to Springwood and part of our regular coverage.' },
    ],
    nearby: ['Logan', 'Daisy Hill', 'Rochedale South', 'Underwood', 'Slacks Creek'],
  },

  // ── Gold Coast ──────────────────────────────────────────────────────────────
  {
    name: 'Surfers Paradise',
    region: 'Gold Coast',
    image: photo('09'),
    description: 'Bond cleaning in Surfers Paradise for high-rise units and beachside apartments. Salt, sand and balcony tracks covered. From $450 incl. GST.',
    intro: 'High-rise units by the beach need more than a quick wipe. We clean Surfers Paradise apartments ready for the exit inspection.',
    localTitle: 'Bond cleaning a Surfers high-rise',
    local: [
      { title: 'Salt on the glass', text: 'Sea spray reaches a long way up. We wash the salt off sliding doors and balcony glass we can reach, because wiping it dry only smears.' },
      { title: 'Building rules', text: 'Many towers have set hours for moving and trades. Ask your building manager early and pass the times on to us.' },
      { title: 'Holiday-style fit-outs', text: 'Furnished units have more to clean: inside drawers, under beds and behind lounges. Tell us if yours is furnished so we can quote it.' },
    ],
    faqs: [
      { question: 'Do you clean the outside of high-rise windows?', answer: 'Only glass we can reach safely, such as from the balcony. Outside windows on a tower are usually looked after by the building.' },
      { question: 'Can you work around a set move-out time?', answer: 'Yes. Give us the time the unit will be empty and the time the keys are due, and we’ll tell you honestly whether it fits.' },
    ],
    nearby: ['Main Beach', 'Broadbeach', 'Bundall', 'Benowa', 'Southport'],
  },
  {
    name: 'Broadbeach',
    region: 'Gold Coast',
    image: photo('11'),
    description: 'Bond cleaning in Broadbeach and Broadbeach Waters for apartments and canal homes. Free re-clean guarantee. From $450 incl. GST.',
    intro: 'From apartments near the light rail to canal homes in Broadbeach Waters, we leave rentals clean, fresh and ready to hand back.',
    localTitle: 'Bond cleaning in Broadbeach',
    local: [
      { title: 'Sand gets everywhere', text: 'It settles in shower drains, wardrobe runners and door tracks. We vacuum it out first so it doesn’t scratch when we wash.' },
      { title: 'Newer apartments', text: 'Stone benches, glass splashbacks and dark tapware show every fingerprint. We finish them with a clean dry cloth.' },
      { title: 'Canal homes', text: 'Waterfront houses often have big sliding doors and tiled outdoor areas. We clean the doors, tracks and frames, and sweep and mop the patio.' },
    ],
    faqs: [
      { question: 'Can you remove water spots from the shower screen?', answer: 'We scrub shower screens as part of the clean and most soap scum comes off. Glass that is already etched by hard deposits may keep some marks.' },
      { question: 'Do you service Broadbeach Waters and Mermaid Waters?', answer: 'Yes, both are part of our regular Gold Coast coverage.' },
    ],
    nearby: ['Surfers Paradise', 'Mermaid Beach', 'Broadbeach Waters', 'Mermaid Waters', 'Robina'],
  },
  {
    name: 'Southport',
    region: 'Gold Coast',
    image: photo('13'),
    description: 'Bond cleaning in Southport for Broadwater units, student rentals and older homes. Open 7 days. From $450 incl. GST.',
    intro: 'Southport has everything from Broadwater towers to older fibro houses and student rentals. We bond clean them all.',
    localTitle: 'Bond cleaning in Southport',
    local: [
      { title: 'Student and hospital staff rentals', text: 'With a university campus and a major hospital nearby, leases turn over all year. We work seven days, which helps when shifts and exams get in the way.' },
      { title: 'Older homes', text: 'Fibro and timber houses can have flaking paint and worn surfaces. We clean gently and tell you what is wear and tear rather than dirt.' },
      { title: 'Units by the Broadwater', text: 'Humidity and salty air are hard on bathrooms and balcony doors. Mould and gritty tracks are the two things we check first.' },
    ],
    faqs: [
      { question: 'What is fair wear and tear?', answer: 'It’s the normal ageing of a home, such as faded curtains or worn carpet. You aren’t expected to fix it, but the home still needs to be as clean as when you moved in.' },
      { question: 'Can I be there during the clean?', answer: 'You can, but you don’t need to be. Many tenants leave a key or a lockbox code and pick up the keys afterwards.' },
    ],
    nearby: ['Labrador', 'Main Beach', 'Ashmore', 'Molendinar', 'Parkwood', 'Surfers Paradise'],
  },
  {
    name: 'Robina',
    region: 'Gold Coast',
    image: photo('15'),
    description: 'Bond cleaning in Robina for townhouses, lakeside homes and units near Bond University. Free re-clean guarantee. From $450 incl. GST.',
    intro: 'Robina’s townhouses, lakeside homes and units are a big part of the Gold Coast rental market. We help tenants leave them inspection-ready.',
    localTitle: 'Bond cleaning in Robina',
    local: [
      { title: 'Townhouse living', text: 'Stairs, two bathrooms and an attached garage are typical. Our 3 bedroom price covers one or two bathrooms and a garage sweep.' },
      { title: 'Lakeside insects', text: 'Homes near the lakes gather spider webs and midges around lights and screens. We clear them from light fittings, frames and the entry.' },
      { title: 'Gated complexes', text: 'Many estates have a gate code and visitor bays. Send both with your booking so we can start on time.' },
    ],
    faqs: [
      { question: 'What does a three-bedroom townhouse cost?', answer: 'Our advertised price is $650 including GST for 3 bedrooms and 1 or 2 bathrooms. The final price can vary with the condition of the home.' },
      { question: 'Do you clean the inside of the garage?', answer: 'Yes, a general sweep and mop is included. Please make sure the garage is empty first.' },
    ],
    nearby: ['Varsity Lakes', 'Mudgeeraba', 'Merrimac', 'Clear Island Waters', 'Burleigh Waters'],
  },
  {
    name: 'Burleigh Heads',
    region: 'Gold Coast',
    image: photo('17'),
    description: 'Bond cleaning in Burleigh Heads for beachside units, duplexes and family homes. Sand and salt sorted. From $450 incl. GST.',
    intro: 'Beach life is great until the exit inspection. We bond clean units, duplexes and homes across Burleigh Heads and Burleigh Waters.',
    localTitle: 'Bond cleaning by the beach',
    local: [
      { title: 'Older beach units', text: 'Walk-up blocks near the beach often have original tiles, louvres and rusty screens. We clean what we can and note anything that’s past cleaning.' },
      { title: 'Surf gear marks', text: 'Wax, sand and wetsuit drips end up on walls, garage floors and laundry tubs. Point them out and we’ll give them extra attention.' },
      { title: 'Steep streets', text: 'Homes on the hill can have tricky stairs and limited parking. A quick note about access saves time on the day.' },
    ],
    faqs: [
      { question: 'Can you get surfboard wax off carpet?', answer: 'Often, but it depends on the carpet and how long it’s been there. Add carpet steam cleaning and show us the spot. We can’t promise that a permanent stain will lift.' },
      { question: 'Do you cover Burleigh Waters, Miami and Palm Beach?', answer: 'Yes. We clean along the southern Gold Coast down to Coolangatta.' },
    ],
    nearby: ['Burleigh Waters', 'Miami', 'Palm Beach', 'Varsity Lakes', 'Tallebudgera'],
  },
  {
    name: 'Coomera',
    region: 'Gold Coast',
    image: photo('19'),
    description: 'Bond cleaning in Coomera, Upper Coomera and Pimpama for new estate homes and townhouses. Open 7 days. From $450 incl. GST.',
    intro: 'The northern Gold Coast is full of new estates. We bond clean modern family homes and townhouses in Coomera and nearby.',
    localTitle: 'Bond cleaning newer homes in Coomera',
    local: [
      { title: 'Four-bedroom homes', text: 'Many rentals here have four bedrooms, an ensuite and a double garage. Our 4 bedroom price covers one or two bathrooms and the garage sweep.' },
      { title: 'Building next door', text: 'Where streets are still going up, construction dust gets into tracks, screens and vents. We vacuum it out before washing.' },
      { title: 'Newer finishes', text: 'White cabinets and light grout show marks fast. We choose mild products that won’t yellow or strip them.' },
    ],
    faqs: [
      { question: 'Do you also do builders’ cleans in Coomera?', answer: 'Yes. Our post construction clean removes building dust, paint specks and stickers after a new build or renovation.' },
      { question: 'Is a study or media room extra?', answer: 'It can be, as it’s an extra room to clean. Tell us about it when you ask for a price and we’ll confirm.' },
    ],
    nearby: ['Upper Coomera', 'Pimpama', 'Oxenford', 'Hope Island', 'Helensvale'],
  },

  // ── Sunshine Coast ──────────────────────────────────────────────────────────
  {
    name: 'Maroochydore',
    region: 'Sunshine Coast',
    image: photo('21'),
    description: 'Bond cleaning in Maroochydore for riverside units, new city-centre apartments and family homes. From $450 incl. GST, open 7 days.',
    intro: 'We clean riverside units, newer apartments and family homes across Maroochydore, ready for handover.',
    localTitle: 'Bond cleaning in Maroochydore',
    local: [
      { title: 'Units near the river', text: 'Moist air and closed-up bathrooms lead to mould on silicone and grout. We scrub it and clean the exhaust fan so air can move again.' },
      { title: 'City-centre apartments', text: 'Newer buildings have secure entry and shared parking. Pass on the access steps when you book so we can get straight to work.' },
      { title: 'Holiday-season moves', text: 'Traffic and bookings both pick up over the school holidays. If your lease ends then, lock in a date as early as you can.' },
    ],
    faqs: [
      { question: 'How far ahead should I book in Maroochydore?', answer: 'Two to three weeks is ideal. If your move is sooner, call us and we’ll check the calendar.' },
      { question: 'Do you clean Alexandra Headland too?', answer: 'Yes. We cover Alexandra Headland, Mooloolaba, Kuluin and the rest of the central Sunshine Coast.' },
    ],
    nearby: ['Alexandra Headland', 'Mooloolaba', 'Buderim', 'Kuluin', 'Bli Bli'],
  },
  {
    name: 'Mooloolaba',
    region: 'Sunshine Coast',
    image: photo('23'),
    description: 'Bond cleaning in Mooloolaba for beachside units and canal homes. Salt, sand and mould covered. From $450 incl. GST.',
    intro: 'Living steps from the beach leaves its mark. We bond clean Mooloolaba units, townhouses and canal homes.',
    localTitle: 'Bond cleaning beachside Mooloolaba',
    local: [
      { title: 'Sea air', text: 'Salt settles on fans, screens and metal door frames. We wipe down the fans and door frames, and let you know where corrosion has already set in.' },
      { title: 'Compact kitchens', text: 'Beach units often have small kitchens with little ventilation. We degrease the range hood, cupboard tops and the wall behind the stove.' },
      { title: 'Balconies', text: 'Outdoor living means sauce, sand and sunscreen on tiles. The balcony is swept and mopped in every bond clean.' },
    ],
    faqs: [
      { question: 'Rust marks are showing on the screens. Can you fix that?', answer: 'We can clean the surface, but rust itself won’t come off with cleaning. Take a dated photo and check it against your entry condition report.' },
      { question: 'Do you clean couches in furnished units?', answer: 'Yes. Couch steam cleaning is $33 per standard-size seat and can be done on the same visit.' },
    ],
    nearby: ['Maroochydore', 'Alexandra Headland', 'Buderim', 'Minyama', 'Mountain Creek'],
  },
  {
    name: 'Caloundra',
    region: 'Sunshine Coast',
    image: photo('25'),
    description: 'Bond cleaning in Caloundra, Kings Beach, Golden Beach and Aura for beach units and new homes. From $450 incl. GST.',
    intro: 'We cover Caloundra from the beachside units at Kings Beach to the new family homes in Aura.',
    localTitle: 'Bond cleaning around Caloundra',
    local: [
      { title: 'Classic beach houses', text: 'Older homes with louvres, timber floors and enclosed verandahs need a careful hand. We do louvres blade by blade.' },
      { title: 'New homes in Aura', text: 'Recently built rentals should come up close to new. We focus on light grout, shower glass and the fine dust in window tracks.' },
      { title: 'Windy days', text: 'Coastal wind blows sand and grit under doors and into tracks. We leave the entry and patio until last so they stay clean for the inspection.' },
    ],
    faqs: [
      { question: 'Do you service Aura and Baringa?', answer: 'Yes. We cover Aura, Baringa, Nirimba, Pelican Waters, Golden Beach and Currimundi.' },
      { question: 'Can you clean a house with a verandah?', answer: 'Yes. A verandah or deck gets a general sweep and mop. If it’s enclosed and used as a room, let us know so we can price it.' },
    ],
    nearby: ['Kings Beach', 'Golden Beach', 'Currimundi', 'Pelican Waters', 'Aura (Caloundra South)'],
  },
  {
    name: 'Noosa Heads',
    region: 'Sunshine Coast',
    image: photo('27'),
    description: 'Bond cleaning in Noosa Heads, Noosaville and Sunshine Beach for units and family homes. Free re-clean guarantee. From $450 incl. GST.',
    intro: 'We bond clean apartments, townhouses and homes in Noosa Heads and nearby, with extra care for better finishes.',
    localTitle: 'Bond cleaning in Noosa',
    local: [
      { title: 'Homes in the trees', text: 'Low-rise units set among bushland attract geckos, spiders and leaf litter. We clean light fittings, sills and door frames where it all collects.' },
      { title: 'Quality finishes', text: 'Natural stone, timber and brass can be marked by the wrong product. Tell us about any special surfaces and we’ll test gently first.' },
      { title: 'Furnished rentals', text: 'Many homes here are leased with furniture. We quote these individually, because there’s more to move around, dust and wipe out.' },
    ],
    faqs: [
      { question: 'Do you travel to Noosaville, Tewantin and Sunshine Beach?', answer: 'Yes. All three are part of our Sunshine Coast coverage, along with Peregian Springs and Coolum Beach.' },
      { question: 'Do you clean holiday homes before a sale?', answer: 'Yes. Our pre sale clean gets a home ready for listing photos and open homes.' },
    ],
    nearby: ['Noosaville', 'Sunshine Beach', 'Sunrise Beach', 'Tewantin', 'Peregian Springs'],
  },
];

export const SUBURB_PAGES = PAGES.map((p) => ({
  ...p,
  path: `/bond-cleaning-${p.name.toLowerCase().replace(/\s+/g, '-')}`,
}));

/** The page for a suburb, or undefined when it has none. */
export const suburbPath = (name) => SUBURB_PAGES.find((s) => s.name === name)?.path;
