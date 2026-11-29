import React from 'react';
import { ArrowUpRight, MapPin, Phone } from 'lucide-react';
import type { Language } from '../types';
import type { SiteTranslations } from '../data/translations';
import {
  buildGeneralInquiryMessage,
  buildWhatsAppUrl,
  PARADISE_FACEBOOK_URL,
  PARADISE_INSTAGRAM_URL,
  PARADISE_MAPS_SEARCH_URL,
  PARADISE_PHONE_DISPLAY,
  PARADISE_TEL_URL,
} from '../utils/paradise';
import { WhatsAppIcon } from './BrandCrest';

interface LocationAndSocialProps {
  lang: Language;
  t: SiteTranslations;
}

export function LocationAndSocial({ lang, t }: LocationAndSocialProps) {
  const whatsappUrl = buildWhatsAppUrl(buildGeneralInquiryMessage(lang));

  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="bg-[#FFFDF7] py-20 text-[#171717] transition-colors duration-300 dark:bg-[#071B12] dark:text-[#F5F0E5] sm:py-24"
    >
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Location & Direct Contact Panel */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#07552E]/15 bg-[#F5F0E5] p-6 dark:border-[#D4B56A]/25 dark:bg-[#0B3020] sm:p-10 lg:col-span-7">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#07552E] uppercase dark:text-[#D4B56A]">
                {t.location.kicker}
              </p>
              <h2
                id="location-heading"
                className="mt-3 text-balance text-3xl font-bold text-[#071B12] dark:text-[#FFFDF7] sm:text-4xl"
              >
                {t.location.title}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#171717]/80 dark:text-[#F5F0E5]/80 sm:text-base">
                {t.location.subtitle}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 border-y border-[#07552E]/15 py-6 dark:border-[#D4B56A]/20 sm:grid-cols-2">
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#07552E] uppercase dark:text-[#D4B56A]">
                    <MapPin className="h-4 w-4 shrink-0" />
                    <span>{t.location.addressLabel}</span>
                  </div>
                  <p className="mt-2 text-base font-bold text-[#071B12] dark:text-[#FFFDF7]">
                    {t.location.addressValue}
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wider text-[#07552E] uppercase dark:text-[#D4B56A]">
                    <Phone className="h-4 w-4 shrink-0" />
                    <span>{t.location.phoneLabel}</span>
                  </div>
                  <a
                    href={PARADISE_TEL_URL}
                    dir="ltr"
                    className="mt-2 inline-block font-latin text-lg font-bold tabular-nums text-[#071B12] transition-colors hover:text-[#07552E] dark:text-[#FFFDF7] dark:hover:text-[#D4B56A]"
                  >
                    {PARADISE_PHONE_DISPLAY}
                  </a>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div
              id="contact"
              className="mt-8 flex flex-wrap items-center gap-3.5"
            >
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-xl bg-[#07552E] px-5 py-3 text-sm font-bold text-[#FFFDF7] whitespace-nowrap transition-colors hover:bg-[#0B3020] dark:bg-[#D4B56A] dark:text-[#071B12] dark:hover:bg-[#FFFDF7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B56A]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>{t.location.whatsappDirectCta}</span>
              </a>

              <a
                href={PARADISE_TEL_URL}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-[#07552E]/30 bg-[#FFFDF7] px-5 py-3 text-sm font-bold text-[#071B12] whitespace-nowrap transition-colors hover:border-[#07552E] dark:border-[#D4B56A]/45 dark:bg-[#071B12] dark:text-[#FFFDF7] dark:hover:border-[#D4B56A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B56A]"
              >
                <Phone className="h-4 w-4 shrink-0 text-[#07552E] dark:text-[#D4B56A]" />
                <span>{t.location.callDirectCta}</span>
              </a>

              <a
                href={PARADISE_MAPS_SEARCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl border border-transparent px-4 py-3 text-sm font-semibold text-[#07552E] underline-offset-4 hover:underline dark:text-[#D4B56A] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B56A]"
              >
                <span>{t.location.directionsCta}</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>
            </div>
          </div>

          {/* Official Social Channels + Storefront Visual */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#D4B56A]/30 bg-[#0B3020] p-6 text-[#FFFDF7] sm:p-10 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#D4B56A] uppercase">
                {t.location.socialKicker}
              </p>
              <h3 className="mt-3 text-2xl font-bold text-[#FFFDF7] sm:text-3xl">
                {t.location.socialTitle}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#F5F0E5]/80">
                {t.location.socialSubtitle}
              </p>
            </div>

            <div className="mt-8 space-y-4">
              {/* Instagram Link */}
              <a
                href={PARADISE_INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-[#D4B56A]/25 bg-[#071B12] p-4 transition-colors hover:border-[#D4B56A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B56A]"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#123D27] text-[#D4B56A]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#D4B56A] uppercase">
                      {t.location.instagramLabel}
                    </p>
                    <p dir="ltr" className="font-latin text-sm font-bold text-[#FFFDF7]">
                      {t.location.instagramHandle}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-[#D4B56A]/75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>

              {/* Facebook Link */}
              <a
                href={PARADISE_FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between rounded-xl border border-[#D4B56A]/25 bg-[#071B12] p-4 transition-colors hover:border-[#D4B56A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B56A]"
              >
                <div className="flex items-center gap-3.5">
                  <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#123D27] text-[#D4B56A]">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      className="h-5 w-5"
                      aria-hidden="true"
                    >
                      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-xs font-semibold text-[#D4B56A] uppercase">
                      {t.location.facebookLabel}
                    </p>
                    <p className="text-sm font-bold text-[#FFFDF7]">
                      {t.location.facebookAction}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-5 w-5 text-[#D4B56A]/75 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
