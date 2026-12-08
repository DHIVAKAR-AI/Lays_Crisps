import type {
  FaqItem,
  FarmPillar,
  Flavor,
  PairingItem,
  SlideKey,
  SlidePackItem,
  SlidePoseMeta,
  SuperFanReview,
} from '@/types/lays';

export const FLAVORS_DATA: Flavor[] = [
  {
    id: 'magic-masala',
    name: "India's Magic Masala",
    category: 'kettle',
    badge: 'Masala Hit',
    tagline: 'Roasted cumin, coriander & bold chili',
    description:
      'Iconic deep-ridged potato chips bursting with aromatic spice blends and bold savory crunch.',
    crunch: 4,
    spice: 3,
    size: '170g Bag',
    price: 4.29,
    accentClass: 'from-blue-600 to-indigo-700',
    lightText: true,
    emoji: '✨',
    imageSrc: "/Lay's%20Pack/blue.png",
    nutrition: { servingSize: '28g (~15 chips)', calories: 150, totalFat: '9g', sodium: '180mg', carbs: '15g' },
  },
  {
    id: 'spanish-tomato-tango',
    name: 'Spanish Tomato Tango',
    category: 'classic',
    badge: 'Tangy Zest',
    tagline: 'Juicy ripe tomato tang & savory spice',
    description:
      'Sun-ripened tomato sweetness layered with zesty herbs and light pepper warmth on crisp golden slices.',
    crunch: 4,
    spice: 2,
    size: '170g Bag',
    price: 4.09,
    accentClass: 'from-red-500 to-rose-600',
    lightText: true,
    emoji: '🍅',
    imageSrc: "/Lay's%20Pack/red.png",
    nutrition: { servingSize: '28g (~15 chips)', calories: 150, totalFat: '9g', sodium: '170mg', carbs: '16g' },
  },
  {
    id: 'sour-cream-onion',
    name: 'Sour Cream & Onion',
    category: 'classic',
    badge: 'Fan Favorite',
    tagline: 'Tangy cream meets savory garden onion',
    description:
      'Creamy sour cream flavor balanced with aromatic chives and roasted onion seasoning on every crisp.',
    crunch: 3,
    spice: 0,
    size: '184g Bag',
    price: 4.19,
    accentClass: 'from-emerald-500 to-green-600',
    lightText: true,
    emoji: '🌿',
    imageSrc: "/Lay's%20Pack/green.png",
    nutrition: { servingSize: '28g (~15 chips)', calories: 160, totalFat: '10g', sodium: '160mg', carbs: '15g' },
  },
  {
    id: 'classic',
    name: 'Classic Salted',
    category: 'classic',
    badge: 'Original Crisp',
    tagline: 'Light, crisp & sun-kissed sea salt',
    description:
      'Thin-sliced golden potatoes lightly seasoned with crisp sea salt for an unmistakable, clean crunch.',
    crunch: 3,
    spice: 0,
    size: '184g Bag',
    price: 3.99,
    accentClass: 'from-lays-yellow to-amber-400',
    emoji: '🥔',
    imageSrc: "/Lay's%20Pack/yellow.png",
    nutrition: { servingSize: '28g (~15 chips)', calories: 160, totalFat: '10g', sodium: '170mg', carbs: '15g' },
  },
  {
    id: 'hot-n-sweet-chilli',
    name: "West Indies' Hot 'n' Sweet Chilli",
    category: 'bold',
    badge: 'Sweet Heat',
    tagline: 'Caramelized chili glaze & fiery crunch',
    description:
      'Deep-ridged crisps coated in sweet chili warmth balanced with a lively red pepper kick.',
    crunch: 4,
    spice: 3,
    size: '170g Bag',
    price: 4.29,
    accentClass: 'from-orange-500 to-orange-600',
    lightText: true,
    emoji: '🌶️',
    imageSrc: "/Lay's%20Pack/orange.png",
    nutrition: { servingSize: '28g (~14 chips)', calories: 150, totalFat: '9g', sodium: '175mg', carbs: '16g' },
  },
  {
    id: 'barbecue',
    name: 'Sweet & Smoky BBQ',
    category: 'classic',
    badge: 'Smoky Hit',
    tagline: 'Hickory smoke, brown sugar & tangy spice',
    description:
      'Rich barbecue seasoning blending sweet molasses, paprika, and smoky notes with classic potato crunch.',
    crunch: 3,
    spice: 1,
    size: '184g Bag',
    price: 4.19,
    accentClass: 'from-amber-700 to-orange-800',
    lightText: true,
    emoji: '🍖',
    imageSrc: "/Lay's%20Pack/bbq.png",
    nutrition: { servingSize: '28g (~15 chips)', calories: 150, totalFat: '9g', sodium: '150mg', carbs: '16g' },
  },
  {
    id: 'flamin-hot',
    name: "Flamin' Hot",
    category: 'bold',
    badge: 'Fiery Kick',
    tagline: 'Bold chili heat with a tangy finish',
    description:
      'Turn up the heat with fiery red chili pepper seasoning crafted for serious spice seekers.',
    crunch: 4,
    spice: 4,
    size: '170g Bag',
    price: 4.29,
    accentClass: 'from-lays-red to-rose-700',
    lightText: true,
    emoji: '🌶️',
    imageSrc: "/Lay's%20Pack/flamin-hot.png",
    nutrition: { servingSize: '28g (~15 chips)', calories: 160, totalFat: '10g', sodium: '190mg', carbs: '15g' },
  },
  {
    id: 'cheddar-jalapeno',
    name: 'Cheddar Jalapeño',
    category: 'bold',
    badge: 'Zesty Cheese',
    tagline: 'Sharp cheddar warmth & green jalapeño zip',
    description:
      'Savory aged cheddar meets bright, zesty jalapeño pepper for a lively cheesy crunch.',
    crunch: 4,
    spice: 2,
    size: '170g Bag',
    price: 4.29,
    accentClass: 'from-amber-400 to-orange-500',
    emoji: '🧀',
    imageSrc: "/Lay's%20Pack/cheddar-jalapeno.png",
    nutrition: { servingSize: '28g (~15 chips)', calories: 160, totalFat: '10g', sodium: '180mg', carbs: '15g' },
  },
  {
    id: 'kettle-jalapeno',
    name: 'Kettle Cooked Jalapeño',
    category: 'kettle',
    badge: 'Extra Crunch',
    tagline: 'Small-batch kettle snap & pepper heat',
    description:
      'Batch-cooked for a hearty, extra-crunchy bite paired with bold jalapeño seasoning.',
    crunch: 5,
    spice: 3,
    size: '198g Bag',
    price: 4.59,
    accentClass: 'from-emerald-700 to-teal-800',
    lightText: true,
    emoji: '🔥',
    imageSrc: "/Lay's%20Pack/kettle-jalapeno.png",
    nutrition: { servingSize: '28g (~12 chips)', calories: 140, totalFat: '8g', sodium: '165mg', carbs: '16g' },
  },
];

export const SLIDER_PACKS: SlidePackItem[] = [
  {
    key: 'blue',
    packSrc: "/Lay's%20Pack/blue.png",
    packAlt: "Lay's India's Magic Masala potato chips pack",
    label: 'Magic Masala',
    pillClass: 'bg-blue-600 text-white',
  },
  {
    key: 'red',
    packSrc: "/Lay's%20Pack/red.png",
    packAlt: "Lay's Spanish Tomato Tango potato chips pack",
    label: 'Spanish Tomato Tango',
    pillClass: 'bg-lays-red text-white',
  },
  {
    key: 'green',
    packSrc: "/Lay's%20Pack/green.png",
    packAlt: "Lay's American Style Cream & Onion potato chips pack",
    label: 'Cream & Onion',
    pillClass: 'bg-lays-herb text-white',
  },
  {
    key: 'yellow',
    packSrc: "/Lay's%20Pack/yellow.png",
    packAlt: "Lay's Classic Salted potato chips pack",
    label: 'Classic Salted',
    pillClass: 'bg-lays-yellow text-lays-dark border border-amber-500/40',
  },
  {
    key: 'orange',
    packSrc: "/Lay's%20Pack/orange.png",
    packAlt: "Lay's West Indies Hot 'n' Sweet Chilli potato chips pack",
    label: "Hot 'n' Sweet Chilli",
    pillClass: 'bg-orange-500 text-white',
  },
];

export const HERO_POSE_IMAGES: Record<string, string> = {
  classic: "/Lay's%20Pose/yellowlays.png",
  'sour-cream-onion': "/Lay's%20Pose/greenlays.png",
  barbecue: "/Lay's%20Pose/orangelays.png",
  'flamin-hot': "/Lay's%20Pose/redlays.png",
  'cheddar-jalapeno': "/Lay's%20Pose/orangelays.png",
  'kettle-jalapeno': "/Lay's%20Pose/bluelays.png",
  'spanish-tomato-tango': "/Lay's%20Pose/redlays.png",
  'hot-n-sweet-chilli': "/Lay's%20Pose/orangelays.png",
  'magic-masala': "/Lay's%20Pose/bluelays.png",
};

export const SLIDE_POSE_MAP: Record<SlideKey, SlidePoseMeta> = {
  yellow: {
    src: "/Lay's%20Pose/yellowlays.png",
    alt: "Enjoying Lay's Classic Salted crisps",
    flavorId: 'classic',
  },
  red: {
    src: "/Lay's%20Pose/redlays.png",
    alt: "Enjoying Lay's Spanish Tomato Tango crisps",
    flavorId: 'spanish-tomato-tango',
  },
  green: {
    src: "/Lay's%20Pose/greenlays.png",
    alt: "Enjoying Lay's Cream & Onion crisps",
    flavorId: 'sour-cream-onion',
  },
  orange: {
    src: "/Lay's%20Pose/orangelays.png",
    alt: "Enjoying Lay's Hot 'n' Sweet Chilli crisps",
    flavorId: 'hot-n-sweet-chilli',
  },
  blue: {
    src: "/Lay's%20Pose/bluelays.png",
    alt: "Enjoying Lay's Magic Masala crisps",
    flavorId: 'magic-masala',
  },
};

export const FARM_PILLARS: FarmPillar[] = [
  {
    icon: '🌱',
    iconBgClass: 'bg-lays-yellow text-lays-dark',
    title: 'Selected Harvest Potatoes',
    description:
      'Harvested for high solids and low sugar balance so every slice fries evenly to a warm, golden crunch without excess oil.',
  },
  {
    icon: '⚡',
    iconBgClass: 'bg-lays-red text-white',
    title: 'Precision Slicing & Seasoning',
    description:
      'Paper-thin classic cuts, deep-ridged wave textures, and kettle batches tumble-coated while warm for edge-to-edge flavor.',
  },
  {
    icon: '🛡️',
    iconBgClass: 'bg-lays-herb text-white',
    title: 'Sealed Freshness Cushion',
    description:
      'Nitrogen-flushed foil bags protect delicate crisps from crushing and humidity until you tear the bag open.',
  },
];

export const PAIRINGS_DATA: PairingItem[] = [
  {
    flavorId: 'classic',
    tagLabel: 'French Onion Dip',
    tagClass: 'text-amber-800 bg-amber-100',
    title: 'Classic + Chilled Onion',
    description: 'Cool, savory dip balances clean sea salt and delicate potato sweetness.',
    buttonLabel: '+ Add Classic Bag',
    packSrc: "/Lay's%20Pack/yellow.png",
  },
  {
    flavorId: 'sour-cream-onion',
    tagLabel: 'Citrus & Herb',
    tagClass: 'text-green-800 bg-green-100',
    title: 'Sour Cream & Onion + Lime',
    description: 'A squeeze of fresh lime brightens tangy chive and roasted onion notes.',
    buttonLabel: '+ Add Sour Cream & Onion',
    packSrc: "/Lay's%20Pack/green.png",
  },
  {
    flavorId: 'flamin-hot',
    tagLabel: 'Cheddar Queso',
    tagClass: 'text-red-800 bg-red-100',
    title: "Flamin' Hot + Warm Queso",
    description: 'Rich melted cheese rounds out fiery chili kick with creamy contrast.',
    buttonLabel: "+ Add Flamin' Hot Bag",
    packSrc: "/Lay's%20Pack/flamin-hot.png",
  },
  {
    flavorId: 'kettle-jalapeno',
    tagLabel: 'Avocado Mash',
    tagClass: 'text-orange-800 bg-orange-100',
    title: 'Kettle Jalapeño + Guac',
    description: 'Thick kettle ridges scoop chunky guacamole and hold zippy pepper heat.',
    buttonLabel: '+ Add Kettle Jalapeño',
    packSrc: "/Lay's%20Pack/kettle-jalapeno.png",
  },
];

export const SUPERFANS_DATA: SuperFanReview[] = [
  {
    id: 'fan-masala',
    fanName: 'Kabir Sharma',
    headline: 'Magic Masala Game-Day Pick',
    quote:
      'Roasted cumin, bold spice, and deep wave crunch make Magic Masala unbeatable during cricket nights with friends. Always stocked in our snack box.',
    rating: 5,
    flavorTag: 'Magic Masala',
    poseSrc: "/Lay's%20Pose/bluelays.png",
    backdropClass: 'from-sky-200 via-blue-300 to-indigo-300',
  },
  {
    id: 'fan-tomato',
    fanName: 'Priya Nair',
    headline: 'Spanish Tomato Tango Obsession',
    quote:
      'That tangy-sweet tomato zing with crisp ridges hits different every single time. Easily my top desk snack whenever I need a quick afternoon crunch.',
    rating: 5,
    flavorTag: 'Spanish Tomato Tango',
    poseSrc: "/Lay's%20Pose/redlays.png",
    backdropClass: 'from-rose-200 via-red-300 to-rose-300',
  },
  {
    id: 'fan-cream-onion',
    fanName: 'Rohan Kapoor',
    headline: 'Cream & Onion Party Essential',
    quote:
      'Smooth garden herb aroma with roasted onion richness that pairs effortlessly with chilled lime dip. Every single bag vanishes in minutes.',
    rating: 5,
    flavorTag: 'Cream & Onion',
    poseSrc: "/Lay's%20Pose/greenlays.png",
    backdropClass: 'from-emerald-200 via-green-300 to-lime-300',
  },
  {
    id: 'fan-classic',
    fanName: 'Aarav Menon',
    headline: 'Classic Salted Every Movie Night',
    quote:
      'Nothing beats the clean golden potato crunch and just-right sea salt. Our weekend watchlist never starts without two party bags on the table.',
    rating: 5,
    flavorTag: 'Classic Salted',
    poseSrc: "/Lay's%20Pose/yellowlays.png",
    backdropClass: 'from-amber-200 via-yellow-300 to-amber-300',
  },
  {
    id: 'fan-chilli',
    fanName: 'Meera Iyer',
    headline: "Hot 'n' Sweet Chilli Crunch",
    quote:
      'Sweet glaze upfront followed by a lively red chili warmth—bold, addictive, and seriously crunchy from the very first crisp to the last crumb.',
    rating: 5,
    flavorTag: "Hot 'n' Sweet Chilli",
    poseSrc: "/Lay's%20Pose/orangelays.png",
    backdropClass: 'from-orange-200 via-amber-300 to-orange-300',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'structure',
    question: "How is this Lay's website framework structured?",
    answer:
      'It combines a yellow-and-red snack brand aesthetic with modular Next.js & TypeScript components: sticky header, interactive hero showcase, live flavor filtering & search, farm-to-bag highlights, pairing cards, a flavor detail modal, and a live Snack Bag drawer.',
  },
  {
    id: 'customize',
    question: 'Can I customize flavors, prices, or regional varieties?',
    answer:
      'Yes! All catalog items live cleanly inside the FLAVORS_DATA array in src/data/flavors.ts so you can add regional hits, update prices, or connect an external API.',
    codeHighlight: 'FLAVORS_DATA',
  },
  {
    id: 'snack-bag',
    question: 'Does the Snack Bag work without page reloads?',
    answer:
      'Yes. Adding bags, adjusting quantities, removing items, or submitting a sample bundle order updates the React state immediately with toast notifications.',
  },
];
