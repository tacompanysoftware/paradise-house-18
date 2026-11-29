import React, { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import type { Language } from '../types';
import type { SiteTranslations } from '../data/translations';
import { GALLERY_ITEMS } from '../data/catalog';
import { getNextGalleryIndex } from '../utils/paradise';

interface GallerySectionProps {
  lang: Language;
  t: SiteTranslations;
}

type GalleryFilter = 'all' | 'interior' | 'exterior' | 'creations';

export function GallerySection({ lang, t }: GallerySectionProps) {
  const [filter, setFilter] = useState<GalleryFilter>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filteredItems =
    filter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  useEffect(() => {
    if (lightboxIndex === null) {
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxIndex(null);
      } else if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : getNextGalleryIndex(prev, 1, filteredItems.length)
        );
      } else if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : getNextGalleryIndex(prev, -1, filteredItems.length)
        );
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxIndex, filteredItems.length]);

  const activeItem =
    lightboxIndex !== null && filteredItems[lightboxIndex]
      ? filteredItems[lightboxIndex]
      : null;

  const filterButtons: Array<{ id: GalleryFilter; label: string }> = [
    { id: 'all', label: t.gallery.filters.all },
    { id: 'interior', label: t.gallery.filters.interior },
    { id: 'exterior', label: t.gallery.filters.exterior },
    { id: 'creations', label: t.gallery.filters.creations },
  ];

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-[#F5F0E5] py-20 text-[#171717] transition-colors duration-300 dark:bg-[#0B3020] dark:text-[#F5F0E5] sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Header & Filter Bar */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#07552E]/15 pb-8 dark:border-[#D4B56A]/20 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#07552E] uppercase dark:text-[#D4B56A]">
              {t.gallery.kicker}
            </p>
            <h2
              id="gallery-heading"
              className="mt-3 text-balance text-3xl font-bold text-[#071B12] dark:text-[#FFFDF7] sm:text-4xl"
            >
              {t.gallery.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#171717]/75 dark:text-[#F5F0E5]/80 sm:text-base">
              {t.gallery.subtitle}
            </p>
          </div>

          <div
            role="tablist"
            aria-label={t.gallery.title}
            className="inline-flex flex-wrap items-center gap-1.5 self-start rounded-xl border border-[#07552E]/15 bg-[#FFFDF7] p-1.5 dark:border-[#D4B56A]/25 dark:bg-[#071B12]"
          >
            {filterButtons.map((btn) => {
              const active = filter === btn.id;
              return (
                <button
                  key={btn.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(btn.id);
                    setLightboxIndex(null);
                  }}
                  className={`rounded-lg px-3.5 py-2 text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B56A] sm:text-sm ${
                    active
                      ? 'bg-[#07552E] text-[#FFFDF7] dark:bg-[#D4B56A] dark:text-[#071B12]'
                      : 'text-[#171717]/75 hover:text-[#07552E] dark:text-[#F5F0E5]/80 dark:hover:text-[#FFFDF7]'
                  }`}
                >
                  {btn.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Gallery Grid */}
        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, idx) => {
            const isTall = filter === 'all' && item.span === 'tall';
            const isWide = filter === 'all' && item.span === 'wide';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setLightboxIndex(idx)}
                aria-label={`${t.gallery.viewPhoto}: ${item.title[lang]}`}
                className={`group relative overflow-hidden rounded-2xl border border-[#07552E]/12 bg-[#071B12] text-start focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B56A] cursor-pointer dark:border-[#D4B56A]/20 ${
                  isTall ? 'sm:row-span-2 min-h-[380px] sm:min-h-[540px]' : 'aspect-[4/3]'
                } ${isWide ? 'sm:col-span-2 lg:aspect-[16/9]' : ''}`}
              >
                <img
                  src={item.image}
                  alt={item.title[lang]}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />

                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#071B12]/90 via-[#071B12]/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
                />

                <span className="absolute top-4 end-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#D4B56A]/45 bg-[#071B12]/75 text-[#FFFDF7] opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </span>

                <div className="absolute inset-x-5 bottom-5">
                  <h3 className="text-base font-bold text-[#FFFDF7] sm:text-lg">
                    {item.title[lang]}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[#F5F0E5]/80">
                    {item.caption[lang]}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      {activeItem && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title[lang]}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#071B12]/95 p-4 backdrop-blur-md sm:p-8"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-[#D4B56A]/35 bg-[#0B3020] text-[#FFFDF7] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#D4B56A]/20 px-5 py-3.5">
              <div className="min-w-0">
                <h3 className="truncate text-base font-bold text-[#FFFDF7] sm:text-lg">
                  {activeItem.title[lang]}
                </h3>
                <p className="truncate text-xs text-[#F5F0E5]/75">
                  {activeItem.caption[lang]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={t.gallery.closeLightbox}
                className="ms-4 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#D4B56A]/30 text-[#FFFDF7] transition-colors hover:bg-[#123D27] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B56A]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative flex flex-1 items-center justify-center bg-[#071B12] p-3 sm:p-6">
              <img
                src={activeItem.image}
                alt={activeItem.title[lang]}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-auto rounded-lg object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    getNextGalleryIndex(lightboxIndex, -1, filteredItems.length)
                  )
                }
                aria-label={t.gallery.prevPhoto}
                className="absolute start-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4B56A]/40 bg-[#071B12]/80 text-[#FFFDF7] transition-colors hover:bg-[#D4B56A] hover:text-[#071B12] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B56A]"
              >
                <ChevronRight className="h-5 w-5 rtl:rotate-0 ltr:rotate-180" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    getNextGalleryIndex(lightboxIndex, 1, filteredItems.length)
                  )
                }
                aria-label={t.gallery.nextPhoto}
                className="absolute end-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-[#D4B56A]/40 bg-[#071B12]/80 text-[#FFFDF7] transition-colors hover:bg-[#D4B56A] hover:text-[#071B12] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B56A]"
              >
                <ChevronLeft className="h-5 w-5 rtl:rotate-0 ltr:rotate-180" />
              </button>
            </div>

            <div className="border-t border-[#D4B56A]/20 px-5 py-2.5 text-center font-latin text-xs tabular-nums text-[#D4B56A]">
              {lightboxIndex + 1} / {filteredItems.length}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
