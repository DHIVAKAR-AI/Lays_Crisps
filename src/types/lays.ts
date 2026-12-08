export type FlavorCategory = 'classic' | 'bold' | 'kettle';

export type FilterCategory = 'all' | FlavorCategory;

export type SlideKey = 'yellow' | 'red' | 'green' | 'orange' | 'blue';

export interface NutritionFacts {
  servingSize: string;
  calories: number;
  totalFat: string;
  sodium: string;
  carbs: string;
}

export interface Flavor {
  id: string;
  name: string;
  category: FlavorCategory;
  badge: string;
  tagline: string;
  description: string;
  crunch: number;
  spice: number;
  size: string;
  price: number;
  accentClass: string;
  lightText?: boolean;
  emoji: string;
  imageSrc: string;
  nutrition: NutritionFacts;
}

export interface BagItem {
  id: string;
  name: string;
  price: number;
  qty: number;
}

export interface SlidePackItem {
  key: SlideKey;
  packSrc: string;
  packAlt: string;
  label: string;
  pillClass: string;
}

export interface SlidePoseMeta {
  src: string;
  alt: string;
  flavorId: string;
}

export interface PairingItem {
  flavorId: string;
  tagLabel: string;
  tagClass: string;
  title: string;
  description: string;
  buttonLabel: string;
  packSrc: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  codeHighlight?: string;
}

export interface FarmPillar {
  icon: string;
  iconBgClass: string;
  title: string;
  description: string;
}

export interface SuperFanReview {
  id: string;
  fanName: string;
  headline: string;
  quote: string;
  rating: number;
  flavorTag: string;
  poseSrc: string;
  backdropClass: string;
}
