import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Language } from '../types';
import type { SiteTranslations } from '../data/translations';
import { FEATURED_PRODUCTS } from '../data/catalog';
import { buildProductOrderMessage, buildWhatsAppUrl } from '../utils/paradise';
import { WhatsAppIcon } from './BrandCrest';

interface FeaturedSignaturesProps {
  lang: Language;
  t: SiteTranslations;
}

export function FeaturedSignatures({ lang, t }: FeaturedSignaturesProps) {
  const [primaryItem, ...secondaryItems] = FEATURED_PRODUCTS;

  return (
    <section
      aria-labelledby="featured-heading"
      className="relative bg-[#EAE3D2] py-20 text-[#171717] transition-colors duration-300 dark:bg-[#0B3020] dark:text-[#FFFDF7] sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#07552E]/15 pb-8 dark:border-[#D4B56A]/20 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#07552E] uppercase dark:text-[#D4B56A]">
              {t.featured.kicker}
            </p>
            <h2
              id="featured-heading"
              className="mt-3 text-balance text-3xl font-bold leading-tight text-[#071B12] dark:text-[#FFFDF7] sm:text-4xl"
            >
              {t.featured.title}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#171717]/75 dark:text-[#F5F0E5]/80 sm:text-base">
            {t.featured.subtitle}
          </p>
        </div>

        {/* Editorial 1 Large + 2 Secondary Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          {/* Primary Spotlight */}
          {primaryItem && (
            <article className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#07552E]/15 bg-[#FFFDF7] shadow-[0_10px_28px_rgba(7,27,18,0.06)] dark:border-[#D4B56A]/25 dark:bg-[#071B12] dark:shadow-none lg:col-span-7">
              <div className="relative aspect-[16/11] w-full overflow-hidden bg-[#071B12] sm:aspect-[16/10] lg:aspect-auto lg:h-[380px]">
                <img
                  src={primaryItem.image}
                  alt={primaryItem.imageAlt[lang]}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#071B12]/65 via-transparent to-transparent"
                />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
                <div>
                  <span className="text-xs font-semibold tracking-wider text-[#07552E] uppercase dark:text-[#D4B56A]">
                    {primaryItem.subtitle[lang]}
                  </span>
                  <h3 className="mt-2 text-2xl font-bold text-[#071B12] dark:text-[#FFFDF7] sm:text-3xl">
                    {primaryItem.name[lang]}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#171717]/78 dark:text-[#F5F0E5]/80 sm:text-base">
                    {primaryItem.description[lang]}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#07552E]/12 pt-5 dark:border-[#D4B56A]/15">
                  <a
                    href={buildWhatsAppUrl(
                      buildProductOrderMessage(primaryItem.name[lang], lang)
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#07552E] px-4 py-2.5 text-xs font-bold text-[#FFFDF7] transition-colors hover:bg-[#0B3020] dark:bg-[#D4B56A] dark:text-[#071B12] dark:hover:bg-[#FFFDF7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B56A]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>{t.featured.orderItem}</span>
                  </a>
                  <ArrowUpRight className="h-5 w-5 text-[#07552E]/70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:text-[#D4B56A]/70" />
                </div>
              </div>
            </article>
          )}

          {/* Secondary Stack (2 Items) */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {secondaryItems.map((item) => (
              <article
                key={item.id}
                className="group flex flex-1 flex-col overflow-hidden rounded-2xl border border-[#07552E]/15 bg-[#FFFDF7] shadow-[0_8px_22px_rgba(7,27,18,0.05)] dark:border-[#D4B56A]/20 dark:bg-[#071B12] dark:shadow-none sm:flex-row"
              >
                <div className="relative h-52 w-full shrink-0 overflow-hidden bg-[#123D27] sm:h-auto sm:w-44 md:w-48">
                  <img
                    src={item.image}
                    alt={item.imageAlt[lang]}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                  <div>
                    <span className="text-[11px] font-semibold tracking-wider text-[#07552E] uppercase dark:text-[#D4B56A]">
                      {item.subtitle[lang]}
                    </span>
                    <h3 className="mt-1.5 text-lg font-bold text-[#071B12] dark:text-[#FFFDF7] sm:text-xl">
                      {item.name[lang]}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#171717]/75 dark:text-[#F5F0E5]/78">
                      {item.description[lang]}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#07552E]/12 dark:border-[#D4B56A]/15">
                    <a
                      href={buildWhatsAppUrl(
                        buildProductOrderMessage(item.name[lang], lang)
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold text-[#07552E] transition-colors hover:text-[#0B3020] dark:text-[#D4B56A] dark:hover:text-[#FFFDF7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B56A] rounded"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      <span>{t.featured.orderItem}</span>
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
