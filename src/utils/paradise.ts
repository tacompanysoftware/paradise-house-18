import type { Language, MenuCategory, MenuItem } from '../types';

export const PARADISE_PHONE_DISPLAY = '0551 21 28 49';
export const PARADISE_PHONE_INTL = '213551212849';
export const PARADISE_TEL_URL = `tel:+${PARADISE_PHONE_INTL}`;
export const PARADISE_INSTAGRAM_URL =
  'https://www.instagram.com/paradisehouse.18?avpt=MW1tODhzamp5azU2aQ==';
export const PARADISE_FACEBOOK_URL =
  'https://www.facebook.com/share/1AKaXGVRX2/';
export const PARADISE_MAPS_SEARCH_URL =
  'https://www.google.com/maps/search/?api=1&query=Paradise+House+Tassoust+Emir+Abdelkader+Jijel+Algeria';

export function getDirectionForLanguage(lang: Language): 'rtl' | 'ltr' {
  return lang === 'ar' ? 'rtl' : 'ltr';
}

export function buildGeneralInquiryMessage(lang: Language): string {
  switch (lang) {
    case 'ar':
      return 'السلام عليكم Paradise House، أريد الاستفسار عن قائمة المنتجات.';
    case 'fr':
      return 'Bonjour Paradise House, je souhaite me renseigner sur votre carte et vos créations.';
    case 'en':
      return 'Hello Paradise House, I would like to inquire about your menu.';
  }
}

export function buildProductOrderMessage(productName: string, lang: Language): string {
  const cleanName = productName.trim();
  switch (lang) {
    case 'ar':
      return `السلام عليكم Paradise House، أريد طلب ${cleanName}. يرجى التواصل معي لتأكيد الطلب.`;
    case 'fr':
      return `Bonjour Paradise House, je souhaite commander : ${cleanName}. Merci de me contacter pour confirmer.`;
    case 'en':
      return `Hello Paradise House, I would like to order ${cleanName}. Please contact me to confirm.`;
  }
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${PARADISE_PHONE_INTL}?text=${encodeURIComponent(message)}`;
}

export function filterMenuItems(
  items: MenuItem[],
  category: MenuCategory | 'all'
): MenuItem[] {
  if (category === 'all') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function getNextGalleryIndex(
  current: number,
  delta: 1 | -1,
  total: number
): number {
  if (total <= 0) {
    return 0;
  }
  return (current + delta + total) % total;
}
