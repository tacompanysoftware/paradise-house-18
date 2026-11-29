export type Language = 'ar' | 'fr' | 'en';
export type Theme = 'dark' | 'light';
export type MenuCategory = 'coffee' | 'crepes' | 'desserts';

export interface LocalizedText {
  ar: string;
  fr: string;
  en: string;
}

export interface MenuItem {
  id: string;
  category: MenuCategory;
  name: LocalizedText;
  description: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  isPlaceholder?: boolean;
  price?: string;
}

export interface FeaturedProduct {
  id: string;
  category: MenuCategory;
  name: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText;
  image: string;
  imageAlt: LocalizedText;
  primary?: boolean;
}

export interface GalleryItem {
  id: string;
  category: 'interior' | 'exterior' | 'creations';
  image: string;
  title: LocalizedText;
  caption: LocalizedText;
  span?: 'wide' | 'tall' | 'standard';
}
