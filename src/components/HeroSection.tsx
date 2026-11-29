import React from 'react';
import { Phone } from 'lucide-react';
import type { Language } from '../types';
import type { SiteTranslations } from '../data/translations';
import {
  buildGeneralInquiryMessage,
  buildWhatsAppUrl,
  PARADISE_TEL_URL,
} from '../utils/paradise';
import { WhatsAppIcon } from './BrandCrest';

interface HeroSectionProps {
  lang: Language;
  t: SiteTranslations;
}

export function HeroSection({ lang, t }: HeroSectionProps) {
  const whatsappUrl = buildWhatsAppUrl(buildGeneralInquiryMessage(lang));

  return (
    <section
      id="hero"
      className="relative isolate flex min-h-screen flex-col justify-center overflow-hidden bg-[#0E110F] pt-24 pb-24 text-[#FFFDF7] sm:pt-28 sm:pb-20"
    >
      {/* Real Café Interior Background with Neutral Contrast Scrim (Minimal Green Overlay) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <img
          src="/assets/aistudio/image_9831df7c.png"
          alt=""
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-center opacity-88"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,14,13,0.62)_0%,rgba(12,14,13,0.22)_42%,rgba(12,14,13,0.42)_78%,rgba(12,14,13,0.78)_100%)]" />
        {/* Soft Local Contrast Vignette Behind Display Headline */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_56%_46%_at_50%_50%,rgba(12,14,13,0.56)_0%,transparent_72%)]" />
      </div>

      {/* Architectural Gold Ornamental Frame */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-3 top-18 bottom-3 sm:inset-6 sm:top-20 sm:bottom-5 lg:inset-8 lg:top-22"
      >
        <div className="relative h-full w-full rounded-t-[40px] sm:rounded-t-[64px] border border-[#D4B56A]/50">
          <div className="absolute inset-1.5 sm:inset-2.5 rounded-t-[34px] sm:rounded-t-[56px] border border-[#D4B56A]/25" />
          {/* Top Crest Dot */}
          <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rotate-45 border border-[#D4B56A]/75 bg-[#0E110F]" />
          {/* Side Minimal Gold Nodes */}
          <span className="hidden sm:block absolute top-1/2 -left-1 h-2 w-2 -translate-y-1/2 rounded-full border border-[#D4B56A]/70 bg-[#0E110F]" />
          <span className="hidden sm:block absolute top-1/2 -right-1 h-2 w-2 -translate-y-1/2 rounded-full border border-[#D4B56A]/70 bg-[#0E110F]" />
        </div>
      </div>

      <div className="relative mx-auto flex max-w-[1200px] flex-col items-center px-6 pt-8 text-center sm:px-10 sm:pt-12 lg:pt-14">
        {/* Eyebrow */}
        <div
          style={{ animationDelay: '0ms' }}
          className="animate-ph-fade-up mb-5 flex items-center gap-3 text-[11px] font-semibold tracking-[0.22em] text-[#D4B56A] uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.65)] sm:text-xs"
        >
          <span className="h-1 w-1 rounded-full bg-[#D4B56A]" aria-hidden="true" />
          <span className="font-latin">{t.hero.eyebrow}</span>
          <span className="h-1 w-1 rounded-full bg-[#D4B56A]" aria-hidden="true" />
        </div>

        {/* Central Display Headline */}
        <h1
          style={{ animationDelay: '60ms' }}
          className="animate-ph-fade-up max-w-3xl text-balance text-4xl font-extrabold leading-[1.2] tracking-tight text-[#FFFDF7] drop-shadow-[0_4px_20px_rgba(0,0,0,0.75)] sm:text-5xl md:text-6xl lg:text-[4.25rem]"
        >
          {t.hero.headlinePrefix}
          <span className="text-[#D4B56A]">{t.hero.headlineAccent}</span>
        </h1>

        {/* Short Supporting Copy */}
        <p
          style={{ animationDelay: '130ms' }}
          className="animate-ph-fade-up mt-5 max-w-xl text-base leading-relaxed text-[#FFFDF7]/95 drop-shadow-[0_2px_10px_rgba(0,0,0,0.75)] sm:text-lg"
        >
          {t.hero.description}
        </p>

        {/* Balanced Dual CTAs */}
        <div
          style={{ animationDelay: '190ms' }}
          className="animate-ph-fade-up relative z-20 mt-8 flex flex-wrap items-center justify-center gap-3.5 sm:mt-10 sm:gap-4"
        >
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-xl bg-[#FFFDF7] px-6 py-3 text-sm font-bold text-[#071B12] shadow-[0_12px_32px_rgba(0,0,0,0.42)] whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#D4B56A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B56A]"
          >
            <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#07552E]" />
            <span>{t.hero.whatsappCta}</span>
          </a>

          <a
            href={PARADISE_TEL_URL}
            className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-xl border border-[#D4B56A]/65 bg-[#071B12]/75 px-6 py-3 text-sm font-semibold text-[#FFFDF7] backdrop-blur-md whitespace-nowrap shrink-0 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D4B56A] hover:bg-[#0B3020] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B56A]"
          >
            <Phone className="h-4 w-4 shrink-0 text-[#D4B56A]" />
            <span>{t.hero.callCta}</span>
          </a>
        </div>
      </div>
    </section>
  );
}
