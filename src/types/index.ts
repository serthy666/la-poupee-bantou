export type Language = 'fr' | 'en';
export type ThemeMode = 'dark' | 'light';

export type ProductCategoryId =
  | 'nettoyage'
  | 'exfoliation'
  | 'hydratation'
  | 'soins-cibles';

export type BottleShape =
  | 'pump'
  | 'shower-gold'
  | 'shower-classic'
  | 'wood-jar'
  | 'black-jar'
  | 'cream-jar'
  | 'dropper';

export type CompositionIcon = 'leaf' | 'droplet' | 'sparkles' | 'shield';

export interface BilingualText {
  fr: string;
  en: string;
}

export interface CompositionBand {
  id: string;
  icon: CompositionIcon;
  badge: BilingualText;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  highlightColor: string;
}

export interface Product {
  id: string;
  sku: string;
  name: BilingualText;
  shortName: BilingualText;
  tagline: BilingualText;
  description: BilingualText;
  usage: BilingualText;
  volume: string;
  category: ProductCategoryId;
  shelfId: 'shelf-cleanse' | 'shelf-glow' | 'shelf-signature';
  bottleShape: BottleShape;
  priceXaf: number;
  discountPercent: number;
  image: string;
  hoverMedia?: string;
  accentColor: string;
  secondaryColor: string;
  labelStyle: 'ivory-gold' | 'ebony-gold' | 'amber-gold' | 'cream-noir' | 'ebony-white' | 'ivory-noir' | 'crystal-gold';
  inStock: boolean;
  featured: boolean;
  backHeader?: BilingualText;
  composition: [CompositionBand, CompositionBand, CompositionBand, CompositionBand];
}

export interface BoutiqueShelf {
  id: 'shelf-cleanse' | 'shelf-glow' | 'shelf-signature';
  number: string;
  title: BilingualText;
  subtitle: BilingualText;
  description: BilingualText;
  woodTone: 'teak' | 'ebony' | 'mahogany';
  accentColor: string;
}

export interface VideoReel {
  id: string;
  productId: string;
  title: BilingualText;
  caption: BilingualText;
  badge: BilingualText;
  videoUrl: string;
  posterUrl: string;
  duration: string;
}

export interface BrandFilmConfig {
  videoUrl: string;
  verticalVideoUrl: string;
  posterUrl: string;
  durationLabel: string;
}

export interface PromoBannerConfig {
  enabled: boolean;
  presetName: string;
  text: BilingualText;
  promoCode: string;
  globalDiscountPercent: number;
  theme: 'gold-obsidian' | 'terracotta-fire' | 'emerald-royal';
  countdownEnd: string;
  speedSeconds: number;
}

export interface CustomSocialLink {
  id: string;
  name: string;
  url: string;
}

export interface SocialLinks {
  whatsappNumber: string;
  email: string;
  tiktok: string;
  instagram: string;
  youtube: string;
  linkedin: string;
  facebook: string;
  customLinks?: CustomSocialLink[];
}

export interface StoreSettings {
  brandName: string;
  city: string;
  country: string;
  deliveryNote: BilingualText;
  social: SocialLinks;
  adminPin: string;
  currencySymbol: string;
}

export interface ReviewItem {
  id: string;
  author: string;
  city: string;
  productId: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
}

export interface FaqItem {
  id: string;
  question: BilingualText;
  answer: BilingualText;
}

export interface CartItem {
  productId: string;
  quantity: number;
}

export interface OrderRecord {
  id: string;
  date: string;
  customerName: string;
  customerPhone: string;
  customerEmail: string;
  city: string;
  channel: string;
  items: { productId: string; name: string; quantity: number; unitPrice: number }[];
  promoCodeApplied?: string;
  totalXaf: number;
  note?: string;
}
