import React, { useState } from 'react';
import type { Language, MenuCategory } from '../types';
import type { SiteTranslations } from '../data/translations';
import { MENU_ITEMS } from '../data/catalog';
import {
  buildProductOrderMessage,
  buildWhatsAppUrl,
  filterMenuItems,
} from '../utils/paradise';
import { WhatsAppIcon } from './BrandCrest';

interface MenuSectionProps {
  lang: Language;
  t: SiteTranslations;
}

type CategoryFilter = 'all' | MenuCategory;

export function MenuSection({ lang, t }: MenuSectionProps) {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');

  const categories: Array<{ id: CategoryFilter; label: string }> = [
    { id: 'all', label: t.menu.categories.all },
    { id: 'coffee', label: t.menu.categories.coffee },
    { id: 'crepes', label: t.menu.categories.crepes },
    { id: 'desserts', label: t.menu.categories.desserts },
  ];

  const visibleItems = filterMenuItems(MENU_ITEMS, activeCategory);

  return (
    <section
      id="menu"
      aria-labelledby="menu-heading"
      className="bg-[#F5F0E5] py-20 text-[#171717] transition-colors duration-300 dark:bg-[#071B12] dark:text-[#F5F0E5] sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Heading & Category Tabs */}
        <div className="flex flex-col justify-between gap-6 border-b border-[#07552E]/15 pb-8 dark:border-[#D4B56A]/20 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#07552E] uppercase dark:text-[#D4B56A]">
              {t.menu.kicker}
            </p>
            <h2
              id="menu-heading"
              className="mt-3 text-balance text-3xl font-bold text-[#071B12] dark:text-[#FFFDF7] sm:text-4xl"
            >
              {t.menu.title}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#171717]/75 dark:text-[#F5F0E5]/80 sm:text-base">
              {t.menu.subtitle}
            </p>
          </div>

          {/* Interactive Category Filter */}
          <div
            role="tablist"
            aria-label={t.menu.title}
            className="inline-flex flex-wrap items-center gap-1.5 self-start rounded-xl border border-[#07552E]/15 bg-[#FFFDF7] p-1.5 dark:border-[#D4B56A]/25 dark:bg-[#0B3020]"
          >
            {categories.map((cat) => {
              const selected = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`rounded-lg px-4 py-2 text-xs font-bold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B56A] sm:text-sm ${
                    selected
                      ? 'bg-[#07552E] text-[#FFFDF7] shadow-sm dark:bg-[#D4B56A] dark:text-[#071B12]'
                      : 'text-[#171717]/75 hover:text-[#07552E] dark:text-[#F5F0E5]/80 dark:hover:text-[#FFFDF7]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Menu Grid */}
        {visibleItems.length === 0 ? (
          <p className="py-16 text-center text-sm text-[#858585]">
            {t.menu.emptyState}
          </p>
        ) : (
          <div
            data-testid="menu-grid"
            className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3"
          >
            {visibleItems.map((item, idx) => {
              const productName = item.name[lang];
              const categoryLabel = t.menu.categories[item.category];
              const whatsappUrl = buildWhatsAppUrl(
                buildProductOrderMessage(productName, lang)
              );

              return (
                <article
                  key={`${activeCategory}-${item.id}`}
                  style={{ animationDelay: `${idx * 40}ms` }}
                  className="animate-ph-fade-up group flex flex-col overflow-hidden rounded-2xl border border-[#07552E]/12 bg-[#FFFDF7] shadow-[0_8px_24px_rgba(7,27,18,0.05)] transition-transform duration-200 hover:-translate-y-0.5 dark:border-[#D4B56A]/20 dark:bg-[#0B3020] dark:shadow-none"
                >
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#123D27]/10 dark:bg-[#071B12]">
                    <img
                      src={item.image}
                      alt={item.imageAlt[lang]}
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                    />
                  </div>

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#07552E] dark:text-[#D4B56A]">
                        <span>{categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#858585] dark:text-[#F5F0E5]/65 font-normal">
                          {item.price ? item.price : t.menu.priceOnInquiry}
                        </span>
                      </div>

                      <h3 className="mt-2 text-xl font-bold text-[#071B12] dark:text-[#FFFDF7]">
                        {productName}
                      </h3>

                      <p className="mt-2.5 text-sm leading-relaxed text-[#171717]/75 dark:text-[#F5F0E5]/80">
                        {item.description[lang]}
                      </p>
                    </div>

                    <div className="mt-6 border-t border-[#07552E]/10 pt-4 dark:border-[#D4B56A]/15">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex w-full min-h-[42px] items-center justify-center gap-2 rounded-xl bg-[#07552E] px-4 py-2.5 text-xs font-bold text-[#FFFDF7] transition-colors duration-200 hover:bg-[#0B3020] dark:bg-[#D4B56A] dark:text-[#071B12] dark:hover:bg-[#FFFDF7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B56A]"
                      >
                        <WhatsAppIcon className="h-4 w-4 shrink-0" />
                        <span>{t.menu.orderWhatsapp}</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        {/* Transparent Editable Menu Notice */}
        <p className="mt-8 text-center text-xs leading-relaxed text-[#858585] dark:text-[#F5F0E5]/65">
          {t.menu.note}
        </p>
      </div>
    </section>
  );
}
