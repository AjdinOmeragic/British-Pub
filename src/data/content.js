// ─── BEER CARDS (home page featured section) ───────────────────────────────
export const featuredBeers = [
  { id: 1, emoji: '🍺', name: 'Guinness Draught',    style: 'Ireland · Stout',              desc: 'The iconic black stout with its creamy nitrogen-poured head. Rich, roasted, utterly unmistakable.', price: '4.50 KM', badge: 'Nitro Tap' },
  { id: 2, emoji: '🍻', name: 'London Pride',        style: "Fuller's, London · Bitter",    desc: 'A classic London bitter with malty richness, Goldings hop aroma, and a satisfying dry finish.', price: '4.00 KM' },
  { id: 3, emoji: '🍺', name: 'Stella Artois',       style: 'Belgium · Lager',              desc: 'Crisp, clean lager with a delicate hop character. The pub staple — reassuringly excellent.', price: '3.50 KM', badge: 'Most Popular' },
  { id: 4, emoji: '🍻', name: 'Old Speckled Hen',    style: 'Greene King · Pale Ale',       desc: 'Amber ale with caramel sweetness, biscuit malt, and a gentle nuttiness. A proper English classic.', price: '4.00 KM' },
  { id: 5, emoji: '🍺', name: 'Boddingtons',         style: 'Manchester · Cream Ale',       desc: 'The Cream of Manchester — pale gold with a velvety, widget-poured foam and a sweet, gentle taste.', price: '3.80 KM' },
  { id: 6, emoji: '🍻', name: 'Hobgoblin Gold',      style: 'Wychwood · Golden Ale',        desc: 'Bright golden ale with citrus hop notes, a light body, and a refreshingly fruity finish.', price: '4.20 KM' },
]

// ─── FULL MENU ──────────────────────────────────────────────────────────────
export const menuSections = [
  {
    id: 'draft',
    label: '🍺 Draft Beer',
    items: [
      { name: 'Guinness Draught',     desc: 'Nitrogen-poured Irish stout, velvety and dark',             price: '4.50 KM', badge: 'Nitro Tap' },
      { name: "Fuller's London Pride",desc: 'Classic English bitter, malty with Goldings hops',           price: '4.00 KM' },
      { name: 'Stella Artois',        desc: 'Premium Belgian lager, crisp and refreshing',                price: '3.50 KM', badge: 'Most Popular' },
      { name: 'Boddingtons',          desc: 'The Cream of Manchester — pale and velvety',                 price: '3.80 KM' },
      { name: 'Old Speckled Hen',     desc: 'Amber ale with caramel and biscuit notes',                   price: '4.00 KM' },
      { name: 'Hobgoblin Gold',       desc: 'Golden ale, citrus hop aroma, fruity finish',                price: '4.20 KM' },
    ],
  },
  {
    id: 'bottled',
    label: '🍻 Bottled',
    items: [
      { name: 'Newcastle Brown Ale',  desc: 'Smooth, nutty brown ale from the north of England',         price: '3.50 KM' },
      { name: 'Magners Irish Cider',  desc: 'Over ice — crisp, fresh apple cider from Clonmel',          price: '4.00 KM', badge: 'Over Ice' },
      { name: 'Corona Extra',         desc: 'Mexican lager, served with a wedge of lime',                price: '3.50 KM' },
      { name: 'Peroni Nastro Azzurro',desc: 'Italian premium lager — light, elegant, dry',               price: '3.80 KM' },
      { name: 'Erdinger Weissbrau',   desc: 'Bavarian wheat beer with banana and clove notes',           price: '4.00 KM' },
      { name: 'San Miguel',           desc: 'Spanish premium lager, well-balanced and refreshing',       price: '3.30 KM' },
    ],
  },
  {
    id: 'whiskey',
    label: '🥃 Whiskey',
    items: [
      { name: 'Glenfiddich 12yr',     desc: 'Speyside single malt — fresh pear, oak, creamy vanilla',   price: '6.00 KM', badge: 'Single Malt' },
      { name: 'Laphroaig 10yr',       desc: 'Islay — peaty, smoky, seawater and iodine',                price: '7.00 KM', badge: 'Peated' },
      { name: 'Jameson Irish Whiskey',desc: 'Triple distilled, smooth, floral with sherry sweetness',   price: '5.00 KM' },
      { name: "Jack Daniel's Old No.7",desc: 'Tennessee sour mash — charcoal filtered, vanilla oak',    price: '5.00 KM' },
      { name: 'The Macallan 12yr',    desc: 'Sherried Speyside malt — dried fruit, spice, chocolate',   price: '8.00 KM', badge: 'Sherry Oak' },
      { name: 'Bushmills Black Bush', desc: 'Irish whiskey — rich oloroso sherry maturation',           price: '5.50 KM' },
    ],
  },
  {
    id: 'snacks',
    label: '🍟 Snacks',
    items: [
      { name: 'Fish & Chips',         desc: 'Beer-battered cod, hand-cut chips, mushy peas, tartar sauce', price: '12.00 KM', badge: 'Pub Classic' },
      { name: "Ploughman's Board",    desc: 'Cheddar, Stilton, crusty bread, Branston pickle, apple slices', price: '10.00 KM' },
      { name: 'Loaded Nachos',        desc: 'Tortilla chips, cheddar sauce, jalapeños, sour cream, guacamole', price: '8.00 KM' },
      { name: 'Scotch Eggs (2)',      desc: 'Soft-boiled, wrapped in herbed sausage meat, mustard mayo', price: '6.00 KM' },
      { name: 'Classic Beef Burger',  desc: '180g patty, aged cheddar, bacon, lettuce, tomato, brioche, fries', price: '11.00 KM' },
      { name: 'Mixed Nuts & Crisps', desc: 'Roasted mixed nuts + proper British crisps (Salt & Vinegar / Ready Salted)', price: '3.00 KM' },
    ],
  },
]

// ─── ABOUT INFO CARDS ───────────────────────────────────────────────────────
export const infoCards = [
  { icon: '🍺', title: 'Authentic British Ales',    body: 'Imported draught beers and bottled ales sourced directly from British and Irish breweries.' },
  { icon: '📺', title: 'Live Sport on Big Screens', body: 'Premier League, Champions League, Six Nations rugby, Formula 1 — all live, all the time.' },
  { icon: '🎵', title: 'Live Music Weekends',       body: 'Acoustic sets Friday evenings, local and visiting bands on Saturdays. No cover charge.' },
  { icon: '🥃', title: 'Whiskey Selection',         body: 'Over 30 single malts, Irish whiskeys, and Bourbons. Our whiskey list is a journey in a glass.' },
  { icon: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', title: 'British Culture Nights',   body: 'Quiz nights, pub games, Bonfire Night, and the full FA Cup final experience.' },
]

// ─── OPENING HOURS ──────────────────────────────────────────────────────────
export const openingHours = [
  { day: 'Monday – Thursday', time: '14:00 – 00:00' },
  { day: 'Friday',            time: '12:00 – 02:00' },
  { day: 'Saturday',          time: '12:00 – 02:00' },
  { day: 'Sunday',            time: '14:00 – 23:00' },
]
