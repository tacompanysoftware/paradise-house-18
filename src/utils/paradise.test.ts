import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildGeneralInquiryMessage,
  buildProductOrderMessage,
  buildWhatsAppUrl,
  filterMenuItems,
  getDirectionForLanguage,
  getNextGalleryIndex,
  PARADISE_PHONE_INTL,
} from './paradise';
import type { MenuItem } from '../types';

const SAMPLE_ITEMS: MenuItem[] = [
  {
    id: '1',
    category: 'coffee',
    name: { ar: 'كابتشينو', fr: 'Cappuccino', en: 'Cappuccino' },
    description: { ar: 'وصف', fr: 'Desc', en: 'Desc' },
    image: '/a.png',
    imageAlt: { ar: 'صورة', fr: 'Photo', en: 'Photo' },
  },
  {
    id: '2',
    category: 'crepes',
    name: { ar: 'كريب', fr: 'Crêpe', en: 'Crêpe' },
    description: { ar: 'وصف', fr: 'Desc', en: 'Desc' },
    image: '/b.png',
    imageAlt: { ar: 'صورة', fr: 'Photo', en: 'Photo' },
  },
  {
    id: '3',
    category: 'desserts',
    name: { ar: 'تشيز كيك', fr: 'Cheesecake', en: 'Cheesecake' },
    description: { ar: 'وصف', fr: 'Desc', en: 'Desc' },
    image: '/c.png',
    imageAlt: { ar: 'صورة', fr: 'Photo', en: 'Photo' },
  },
];

test('getDirectionForLanguage maps Arabic to rtl and Latin languages to ltr', () => {
  assert.equal(getDirectionForLanguage('ar'), 'rtl');
  assert.equal(getDirectionForLanguage('fr'), 'ltr');
  assert.equal(getDirectionForLanguage('en'), 'ltr');
});

test('buildWhatsAppUrl encodes Arabic product inquiry cleanly', () => {
  const msg = buildProductOrderMessage('تشيز كيك الشوكولاتة', 'ar');
  const url = buildWhatsAppUrl(msg);
  assert.ok(url.startsWith(`https://wa.me/${PARADISE_PHONE_INTL}?text=`));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.equal(
    decoded,
    'السلام عليكم Paradise House، أريد طلب تشيز كيك الشوكولاتة. يرجى التواصل معي لتأكيد الطلب.'
  );
});

test('buildGeneralInquiryMessage supports ar, fr, and en', () => {
  assert.ok(buildGeneralInquiryMessage('ar').includes('Paradise House'));
  assert.ok(buildGeneralInquiryMessage('fr').includes('Paradise House'));
  assert.ok(buildGeneralInquiryMessage('en').includes('Paradise House'));
});

test('filterMenuItems filters accurately by category or returns all', () => {
  assert.equal(filterMenuItems(SAMPLE_ITEMS, 'all').length, 3);
  const crepes = filterMenuItems(SAMPLE_ITEMS, 'crepes');
  assert.equal(crepes.length, 1);
  assert.equal(crepes[0].id, '2');
});

test('getNextGalleryIndex wraps forward and backward around total', () => {
  assert.equal(getNextGalleryIndex(0, -1, 5), 4);
  assert.equal(getNextGalleryIndex(4, 1, 5), 0);
  assert.equal(getNextGalleryIndex(2, 1, 5), 3);
  assert.equal(getNextGalleryIndex(0, 1, 0), 0);
});
