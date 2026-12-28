import type { Product, ProductCategory } from '../types';

export const proxyUrl = (raw: string, w: number) =>
  `https://images.higgs.ai/?default=1&output=webp&url=${encodeURIComponent(raw)}&w=${w}&q=85`;

export const HIGGSFIELD_ASSETS = {
  ring: proxyUrl(
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261203_071306_db0908c5-9821-4167-acdf-c83d10a63c3b.png',
    1600
  ),
  box: proxyUrl(
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261203_071309_48ab428b-3416-4c44-b14b-0cf58fcfcc3c.png',
    1200
  ),
  oval: proxyUrl(
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261203_071344_adcfb36a-362a-4055-8277-1497721376cd.png',
    1600
  ),
  hand: proxyUrl(
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261203_071347_bbfb938c-c447-4a02-9eb5-1a5c3faf6864.png',
    1360
  ),
  handBare: proxyUrl(
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261203_072005_b65b9504-1e43-4aca-8734-403785619939.png',
    1360
  ),
  cards: proxyUrl(
    'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20261203_071159_67ccb5a0-ad81-4e9b-a597-00b76afd2120.png',
    2048
  ),
};

export const STUDIO_ASSETS = {
  pendant: '/src/assets/images/sapphire_pendant_1798439469194.jpg',
  studs: '/src/assets/images/sapphire_studs_1798439469346.jpg',
  bracelet: '/src/assets/images/sapphire_tennis_bracelet_1798439469555.jpg',
  bridalBand: '/src/assets/images/sapphire_bridal_band_1798439470064.jpg',
  cushionRing: '/src/assets/images/sapphire_cushion_ring_1798439470260.jpg',
  atelier: '/src/assets/images/sapphire_atelier_1798439470968.jpg',
};

export const CATEGORY_TABS: Array<{ id: ProductCategory; label: string }> = [
  { id: 'all', label: 'All Pieces' },
  { id: 'rings', label: 'Rings' },
  { id: 'pendants', label: 'Pendants' },
  { id: 'earrings', label: 'Earrings' },
  { id: 'bracelets', label: 'Bracelets' },
  { id: 'bridal', label: 'Bridal Bands' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'oval-cut-solitaire',
    slug: 'oval-cut-solitaire',
    name: 'Oval Cut Solitaire',
    subtitle: 'Oval Setting',
    category: 'rings',
    categoryLabel: 'Signature Ring',
    price: 14800,
    carat: '2.40 ct',
    metal: 'Platinum 950',
    origin: 'Sri Lanka (Unheated)',
    shortMeta: '2.40 ct · Platinum',
    description:
      'A rare royal-blue oval sapphire held in four hand-burnished platinum prongs above pavé diamond shoulders. Designed to let light travel freely through every facet.',
    story:
      'Each centre stone is individually selected for its velvety cornflower-to-royal saturation before our master setters sculpt the low-profile basket in solid 950 platinum.',
    image: HIGGSFIELD_ASSETS.cards,
    imageType: 'sheet',
    sheetPosition: '100% 0%',
    gallery: [
      {
        type: 'sheet',
        src: HIGGSFIELD_ASSETS.cards,
        alt: 'Oval Cut sapphire solitaire ring on reflective glass',
        sheetPosition: '100% 0%',
      },
      {
        type: 'image',
        src: HIGGSFIELD_ASSETS.oval,
        alt: 'Oval Cut sapphire ring straight-on studio detail',
      },
      {
        type: 'image',
        src: HIGGSFIELD_ASSETS.box,
        alt: 'Sapheira sapphire ring inside navy velvet presentation box',
      },
      {
        type: 'image',
        src: HIGGSFIELD_ASSETS.hand,
        alt: 'Sapheira sapphire ring worn on hand',
      },
    ],
    sizes: ['4', '5', '6', '7', '8', '9'],
    sizeLabel: 'Ring Size (US)',
    specs: [
      { label: 'Centre Stone', value: '2.40 ct Oval Royal-Blue Sapphire' },
      { label: 'Origin', value: 'Ratnapura, Sri Lanka · Unheated' },
      { label: 'Shoulder Diamonds', value: '0.42 ctw D–E VVS1 Pavé' },
      { label: 'Metal', value: 'Solid 950 Platinum' },
      { label: 'Certification', value: 'GIA & SSEF Dossier Included' },
      { label: 'Presentation', value: 'Round Navy Velvet Ring Box' },
    ],
    featured: true,
  },
  {
    id: 'royal-halo-ring',
    slug: 'royal-halo-ring',
    name: 'Royal Halo',
    subtitle: 'Halo Setting',
    category: 'rings',
    categoryLabel: 'High Jewellery Ring',
    price: 18500,
    carat: '2.80 ct',
    metal: 'Platinum 950',
    origin: 'Madagascar (Unheated)',
    shortMeta: '2.80 ct · Diamond Halo',
    description:
      'An expressive oval royal-blue sapphire framed by a scalloped halo of brilliant-cut white diamonds, intensifying the deep ocean blue at its heart.',
    story:
      'Engineered with an imperceptible gallery rail so the halo floats close to the finger while catching every glint of candle or daylight.',
    image: HIGGSFIELD_ASSETS.cards,
    imageType: 'sheet',
    sheetPosition: '0% 0%',
    gallery: [
      {
        type: 'sheet',
        src: HIGGSFIELD_ASSETS.cards,
        alt: 'Royal Halo sapphire ring with diamond surround',
        sheetPosition: '0% 0%',
      },
      {
        type: 'image',
        src: HIGGSFIELD_ASSETS.box,
        alt: 'Sapheira navy velvet ring box presentation',
      },
      {
        type: 'image',
        src: STUDIO_ASSETS.atelier,
        alt: 'Sapheira loose royal-blue sapphires in the atelier',
      },
    ],
    sizes: ['4', '5', '6', '7', '8', '9'],
    sizeLabel: 'Ring Size (US)',
    specs: [
      { label: 'Centre Stone', value: '2.80 ct Oval Royal-Blue Sapphire' },
      { label: 'Origin', value: 'Ilakaka, Madagascar · Unheated' },
      { label: 'Diamond Halo', value: '0.68 ctw F–G VVS2 Brilliants' },
      { label: 'Metal', value: 'Solid 950 Platinum' },
      { label: 'Certification', value: 'GIA Report Included' },
      { label: 'Presentation', value: 'Round Navy Velvet Ring Box' },
    ],
    featured: true,
  },
  {
    id: 'heritage-pave-ring',
    slug: 'heritage-pave-ring',
    name: 'Heritage Pavé',
    subtitle: 'White Gold Solitaire',
    category: 'rings',
    categoryLabel: 'Engagement Setting',
    price: 13900,
    carat: '2.10 ct',
    metal: '18k White Gold',
    origin: 'Sri Lanka (Unheated)',
    shortMeta: '2.10 ct · 18k White Gold',
    description:
      'Our iconic straight-on silhouette in lustrous 18k white gold, pairing a luminous royal-blue sapphire with tapered pavé diamond shoulders.',
    story:
      'Created for quiet permanence, this balanced solitaire echoes mid-century Parisian proportion with contemporary comfort-fit ergonomics.',
    image: HIGGSFIELD_ASSETS.ring,
    imageType: 'image',
    gallery: [
      {
        type: 'image',
        src: HIGGSFIELD_ASSETS.ring,
        alt: 'Heritage Pavé white gold sapphire ring',
      },
      {
        type: 'image',
        src: HIGGSFIELD_ASSETS.box,
        alt: 'Sapphire ring seated inside navy velvet box',
      },
      {
        type: 'image',
        src: HIGGSFIELD_ASSETS.hand,
        alt: 'Sapphire ring worn on hand',
      },
    ],
    sizes: ['4', '5', '6', '7', '8', '9'],
    sizeLabel: 'Ring Size (US)',
    specs: [
      { label: 'Centre Stone', value: '2.10 ct Oval Royal-Blue Sapphire' },
      { label: 'Origin', value: 'Sri Lanka · Unheated' },
      { label: 'Shoulder Diamonds', value: '0.36 ctw E–F VS1 Pavé' },
      { label: 'Metal', value: '18k Rhodium-Finished White Gold' },
      { label: 'Certification', value: 'GIA Dossier Included' },
      { label: 'Presentation', value: 'Round Navy Velvet Ring Box' },
    ],
    featured: true,
  },
  {
    id: 'baguette-cushion-ring',
    slug: 'baguette-cushion-ring',
    name: 'Vendôme Cushion',
    subtitle: 'Baguette Setting',
    category: 'rings',
    categoryLabel: 'Engagement Setting',
    price: 16200,
    carat: '2.60 ct',
    metal: 'Platinum 950',
    origin: 'Sri Lanka (Unheated)',
    shortMeta: '2.60 ct · Baguettes',
    description:
      'A crisp cushion-cut royal-blue sapphire flanked by matched tapered diamond baguettes, lending architectural poise to a timeless three-stone ring.',
    story:
      'Precision-step-cut baguettes are custom-calibrated to mirror the exact shoulder slope of the central cushion sapphire.',
    image: STUDIO_ASSETS.cushionRing,
    imageType: 'image',
    gallery: [
      {
        type: 'image',
        src: STUDIO_ASSETS.cushionRing,
        alt: 'Vendôme Cushion sapphire ring with tapered diamond baguettes',
      },
      {
        type: 'image',
        src: STUDIO_ASSETS.atelier,
        alt: 'Sapphire inspection in the atelier',
      },
    ],
    sizes: ['4', '5', '6', '7', '8', '9'],
    sizeLabel: 'Ring Size (US)',
    specs: [
      { label: 'Centre Stone', value: '2.60 ct Cushion Royal-Blue Sapphire' },
      { label: 'Origin', value: 'Sri Lanka · Unheated' },
      { label: 'Side Stones', value: '0.50 ctw Tapered Baguette Diamonds' },
      { label: 'Metal', value: 'Solid 950 Platinum' },
      { label: 'Certification', value: 'GIA & Gübelin Origin Report' },
      { label: 'Presentation', value: 'Round Navy Velvet Ring Box' },
    ],
  },
  {
    id: 'ceylon-halo-pendant',
    slug: 'ceylon-halo-pendant',
    name: 'Ceylon Halo Pendant',
    subtitle: 'Fine Necklace',
    category: 'pendants',
    categoryLabel: 'Sapphire Pendants',
    price: 7400,
    carat: '1.60 ct',
    metal: 'Platinum 950',
    origin: 'Sri Lanka (Unheated)',
    shortMeta: '1.60 ct · Platinum Chain',
    description:
      'An oval royal-blue Ceylon sapphire framed in a luminous micro-pavé diamond halo, suspended cleanly from a fine cable chain in solid platinum.',
    story:
      'Balanced to rest neatly at the collarbone with a concealed lobster clasp and three discreet length adjustments.',
    image: STUDIO_ASSETS.pendant,
    imageType: 'image',
    gallery: [
      {
        type: 'image',
        src: STUDIO_ASSETS.pendant,
        alt: 'Ceylon Halo sapphire diamond pendant necklace',
      },
      {
        type: 'image',
        src: STUDIO_ASSETS.atelier,
        alt: 'Hand-selected sapphires on velvet tray',
      },
    ],
    sizes: ['16"', '18"', '20"'],
    sizeLabel: 'Chain Length',
    specs: [
      { label: 'Centre Stone', value: '1.60 ct Oval Ceylon Sapphire' },
      { label: 'Origin', value: 'Sri Lanka · Unheated' },
      { label: 'Diamond Halo', value: '0.38 ctw D–E VVS2 Pavé' },
      { label: 'Chain', value: 'Solid Platinum Fine Cable' },
      { label: 'Certification', value: 'GIA Dossier Included' },
      { label: 'Presentation', value: 'Navy Velvet Pendant Case' },
    ],
  },
  {
    id: 'royal-halo-studs',
    slug: 'royal-halo-studs',
    name: 'Royal Halo Studs',
    subtitle: 'Diamond Surround',
    category: 'earrings',
    categoryLabel: 'Halo Diamond Studs',
    price: 8900,
    carat: '2.20 ctw',
    metal: 'Platinum 950',
    origin: 'Sri Lanka (Unheated)',
    shortMeta: '2.20 ctw · Matched Pair',
    description:
      'A closely matched pair of royal-blue oval sapphires framed by radiant white diamond halos, secured with sculpted platinum La Poussette backs.',
    story:
      'Matching two unheated sapphires of identical tone, clarity, and brilliance often takes months of curating parcels directly at the source.',
    image: STUDIO_ASSETS.studs,
    imageType: 'image',
    gallery: [
      {
        type: 'image',
        src: STUDIO_ASSETS.studs,
        alt: 'Pair of Royal Halo sapphire and diamond stud earrings',
      },
      {
        type: 'image',
        src: STUDIO_ASSETS.atelier,
        alt: 'Sapphire pairing inside the Sapheira atelier',
      },
    ],
    sizes: ['Standard Back', 'Screw Back'],
    sizeLabel: 'Closure Style',
    specs: [
      { label: 'Sapphires', value: '2.20 ctw Matched Oval Royal Blue' },
      { label: 'Origin', value: 'Sri Lanka · Unheated' },
      { label: 'Diamond Halos', value: '0.62 ctw E–F VVS1 Brilliants' },
      { label: 'Metal', value: 'Solid 950 Platinum' },
      { label: 'Certification', value: 'Matched Pair GIA Reports' },
      { label: 'Presentation', value: 'Navy Velvet Earring Box' },
    ],
  },
  {
    id: 'sapphire-tennis-bracelet',
    slug: 'sapphire-tennis-bracelet',
    name: 'Azure Line Bracelet',
    subtitle: 'Tennis Bracelet',
    category: 'bracelets',
    categoryLabel: 'Tennis Bracelet',
    price: 24600,
    carat: '6.80 ctw',
    metal: 'Platinum 950',
    origin: 'Sri Lanka (Unheated)',
    shortMeta: '6.80 ctw · Platinum',
    description:
      'A supple ribbon of alternating oval royal-blue sapphires and round brilliant diamonds articulated in platinum links with a dual-safety box clasp.',
    story:
      'Over 140 hours of careful calibration and stone sorting yield a continuous rhythm of velvety blue and pure diamond light around the wrist.',
    image: STUDIO_ASSETS.bracelet,
    imageType: 'image',
    gallery: [
      {
        type: 'image',
        src: STUDIO_ASSETS.bracelet,
        alt: 'Azure Line sapphire and diamond tennis bracelet in platinum',
      },
      {
        type: 'image',
        src: STUDIO_ASSETS.atelier,
        alt: 'Sapphire atelier craftsmanship',
      },
    ],
    sizes: ['6.5"', '7.0"', '7.5"'],
    sizeLabel: 'Wrist Length',
    specs: [
      { label: 'Sapphires', value: '6.80 ctw Oval Royal-Blue Sapphires' },
      { label: 'Diamonds', value: '4.10 ctw D–E VVS2 Round Brilliants' },
      { label: 'Metal', value: 'Articulated 950 Platinum Links' },
      { label: 'Clasp', value: 'Concealed Box with Twin Safety Latches' },
      { label: 'Certification', value: 'House Appraisal & Origin Dossier' },
      { label: 'Presentation', value: 'Long Navy Velvet Bracelet Box' },
    ],
  },
  {
    id: 'channel-eternity-band',
    slug: 'channel-eternity-band',
    name: 'Eternity Band',
    subtitle: 'Bridal Band',
    category: 'bridal',
    categoryLabel: 'Bridal Bands',
    price: 5200,
    carat: '1.90 ctw',
    metal: 'Platinum 950',
    origin: 'Madagascar (Unheated)',
    shortMeta: '1.90 ctw · French-Cut',
    description:
      'A seamless full-circle band uniting channel-set square royal-blue sapphires between twin milgrain borders of micro-pavé white diamonds.',
    story:
      'Crafted to nest effortlessly beside the Oval Cut Solitaire or shine independently as a luminous anniversary emblem.',
    image: STUDIO_ASSETS.bridalBand,
    imageType: 'image',
    gallery: [
      {
        type: 'image',
        src: STUDIO_ASSETS.bridalBand,
        alt: 'Channel Eternity platinum sapphire and diamond bridal band',
      },
      {
        type: 'image',
        src: HIGGSFIELD_ASSETS.box,
        alt: 'Sapheira velvet ring box',
      },
    ],
    sizes: ['4', '5', '6', '7', '8', '9'],
    sizeLabel: 'Ring Size (US)',
    specs: [
      { label: 'Sapphires', value: '1.90 ctw Calibrated Square Sapphires' },
      { label: 'Diamonds', value: '0.54 ctw Micro-Pavé Borders' },
      { label: 'Width', value: '3.6 mm Comfort-Fit Profile' },
      { label: 'Metal', value: 'Solid 950 Platinum' },
      { label: 'Finish', value: 'Hand-Engraved Fine Milgrain' },
      { label: 'Presentation', value: 'Round Navy Velvet Ring Box' },
    ],
  },
];

export const formatPrice = (amount: number) =>
  new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(amount);

export const getProductById = (id: string) =>
  PRODUCTS.find((p) => p.id === id) || PRODUCTS[0];

export const HOME_CATEGORY_MAP: Record<string, ProductCategory | 'contact'> = {
  'Sapphire Pendants.': 'pendants',
  'Oval Solitaires.': 'rings',
  'Engagement Settings.': 'rings',
  'Tennis Bracelet.': 'bracelets',
  'Halo Diamond Studs.': 'earrings',
  'Halo Pendant.': 'pendants',
  'Bridal Bands.': 'bridal',
  'Private Viewing Rooms.': 'contact',
  'Gift Collections.': 'all',
};
