import React from 'react';
import { Moon, Sun } from 'lucide-react';
import type { Language, Theme } from '../types';
import type { SiteTranslations } from '../data/translations';
import {
  buildGeneralInquiryMessage,
  buildWhatsAppUrl,
  PARADISE_FACEBOOK_URL,
  PARADISE_INSTAGRAM_URL,
  PARADISE_PHONE_DISPLAY,
  PARADISE_TEL_URL,
} from '../utils/paradise';
import { BrandCrest, WhatsAppIcon } from './BrandCrest';

interface FooterProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  theme: Theme;
  onChangeTheme: (theme: Theme) => void;
  t: SiteTranslations;
}

const LANG_OPTIONS: Array<{ code: Language; label: string }> = [
  { code: 'ar', label: 'العربية' },
  { code: 'fr', label: 'Français' },
  { code: 'en', label: 'English' },
];

export function Footer({ lang, onChangeLang, theme, onChangeTheme, t }: FooterProps) {
  const whatsappUrl = buildWhatsAppUrl(buildGeneralInquiryMessage(lang));

  return (
    <footer className="border-t border-[#D4B56A]/25 bg-[#071B12] pb-24 text-[#F5F0E5] md:pb-10">
      <div className="mx-auto max-w-[1280px] px-5 pt-14 pb-8 sm:px-8">
        <div className="grid grid-cols-1 gap-10 border-b border-[#D4B56A]/15 pb-10 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <BrandCrest className="h-10 w-10 shrink-0" />
              <div>
                <p className="font-editorial text-2xl font-bold text-[#FFFDF7]">
                  {t.brandName}
                </p>
                <p className="font-latin text-[11px] tracking-[0.2em] text-[#D4B56A] uppercase">
                  {t.brandSubtitle}
                </p>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F5F0E5]/75">
              {t.footer.tagline}
            </p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#D4B56A] uppercase">
              {t.footer.quickLinks}
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#hero" className="text-[#F5F0E5]/80 transition-colors hover:text-[#D4B56A]">
                  {t.nav.home}
                </a>
              </li>
              <li>
                <a href="#menu" className="text-[#F5F0E5]/80 transition-colors hover:text-[#D4B56A]">
                  {t.nav.menu}
                </a>
              </li>
              <li>
                <a href="#about" className="text-[#F5F0E5]/80 transition-colors hover:text-[#D4B56A]">
                  {t.nav.about}
                </a>
              </li>
              <li>
                <a href="#gallery" className="text-[#F5F0E5]/80 transition-colors hover:text-[#D4B56A]">
                  {t.nav.gallery}
                </a>
              </li>
              <li>
                <a href="#location" className="text-[#F5F0E5]/80 transition-colors hover:text-[#D4B56A]">
                  {t.nav.location}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Languages */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#D4B56A] uppercase">
              {t.footer.visitUs}
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-[#F5F0E5]/80">
              <p>{t.location.addressValue}</p>
              <p>
                <a
                  href={PARADISE_TEL_URL}
                  dir="ltr"
                  className="font-latin font-semibold tabular-nums text-[#FFFDF7] hover:text-[#D4B56A]"
                >
                  {PARADISE_PHONE_DISPLAY}
                </a>
              </p>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#D4B56A] hover:text-[#FFFDF7]"
                >
                  <WhatsAppIcon className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={PARADISE_INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#F5F0E5]/80 hover:text-[#D4B56A]"
                >
                  Instagram
                </a>
                <a
                  href={PARADISE_FACEBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#F5F0E5]/80 hover:text-[#D4B56A]"
                >
                  Facebook
                </a>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-6">
              <div>
                <span className="text-xs font-semibold text-[#D4B56A] uppercase">
                  {t.footer.languageLabel}
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {LANG_OPTIONS.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => onChangeLang(item.code)}
                      aria-pressed={lang === item.code}
                      className={`rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                        lang === item.code
                          ? 'border-[#D4B56A] bg-[#D4B56A] text-[#071B12]'
                          : 'border-[#D4B56A]/25 text-[#F5F0E5]/80 hover:border-[#D4B56A]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <span className="text-xs font-semibold text-[#D4B56A] uppercase">
                  {t.footer.themeLabel}
                </span>
                <div
                  role="group"
                  aria-label={t.footer.themeLabel}
                  className="mt-2 flex items-center gap-2"
                >
                  <button
                    type="button"
                    onClick={() => onChangeTheme('light')}
                    aria-label={t.theme.toLight}
                    aria-pressed={theme === 'light'}
                    className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                      theme === 'light'
                        ? 'border-[#FFFDF7] bg-[#FFFDF7] text-[#071B12]'
                        : 'border-[#D4B56A]/25 text-[#F5F0E5]/80 hover:border-[#D4B56A]'
                    }`}
                  >
                    <Sun className="h-3.5 w-3.5 shrink-0" />
                    <span>{t.theme.lightLabel}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onChangeTheme('dark')}
                    aria-label={t.theme.toDark}
                    aria-pressed={theme === 'dark'}
                    className={`inline-flex items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                      theme === 'dark'
                        ? 'border-[#D4B56A] bg-[#D4B56A] text-[#071B12]'
                        : 'border-[#D4B56A]/25 text-[#F5F0E5]/80 hover:border-[#D4B56A]'
                    }`}
                  >
                    <Moon className="h-3.5 w-3.5 shrink-0" />
                    <span>{t.theme.darkLabel}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-6 text-center text-xs text-[#F5F0E5]/60">
          {t.footer.rights}
        </div>
      </div>
    </footer>
  );
}
