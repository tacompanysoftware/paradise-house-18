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

interface MobileFloatingBarProps {
  lang: Language;
  t: SiteTranslations;
}

export function MobileFloatingBar({ lang, t }: MobileFloatingBarProps) {
  const whatsappUrl = buildWhatsAppUrl(buildGeneralInquiryMessage(lang));

  return (
    <div className="fixed inset-x-3 bottom-3 z-40 flex items-center gap-2 rounded-2xl border border-[#D4B56A]/35 bg-[#071B12]/95 p-1.5 shadow-[0_14px_34px_rgba(0,0,0,0.45)] backdrop-blur-md md:hidden">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="flex flex-1 min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#D4B56A] px-4 py-2 text-xs font-bold text-[#071B12] whitespace-nowrap"
      >
        <WhatsAppIcon className="h-4 w-4 shrink-0" />
        <span>{t.mobileBar.whatsapp}</span>
      </a>
      <a
        href={PARADISE_TEL_URL}
        className="flex flex-1 min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#D4B56A]/35 bg-[#0B3020] px-4 py-2 text-xs font-bold text-[#FFFDF7] whitespace-nowrap"
      >
        <Phone className="h-4 w-4 shrink-0 text-[#D4B56A]" />
        <span>{t.mobileBar.call}</span>
      </a>
    </div>
  );
}
