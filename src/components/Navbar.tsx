import React, { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import type { Language, Theme } from '../types';
import type { SiteTranslations } from '../data/translations';
import { buildGeneralInquiryMessage, buildWhatsAppUrl } from '../utils/paradise';
import { BrandCrest, WhatsAppIcon } from './BrandCrest';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  theme: Theme;
  onChangeTheme: (theme: Theme) => void;
  t: SiteTranslations;
}

const LANGUAGES: Array<{ code: Language; label: string; name: string }> = [
  { code: 'ar', label: 'AR', name: 'العربية' },
  { code: 'fr', label: 'FR', name: 'Français' },
  { code: 'en', label: 'EN', name: 'English' },
];

export function Navbar({
  lang,
  onChangeLang,
  theme,
  onChangeTheme,
  t,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 28);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileOpen(false);
      }
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const navLinks = [
    { href: '#hero', label: t.nav.home },
    { href: '#menu', label: t.nav.menu },
    { href: '#about', label: t.nav.about },
    { href: '#gallery', label: t.nav.gallery },
    { href: '#location', label: t.nav.location },
    { href: '#contact', label: t.nav.contact },
  ];

  const whatsappUrl = buildWhatsAppUrl(buildGeneralInquiryMessage(lang));
  const nextLang: Language = lang === 'ar' ? 'fr' : lang === 'fr' ? 'en' : 'ar';

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#071B12]/94 backdrop-blur-md border-b border-[#D4B56A]/20 shadow-[0_10px_30px_rgba(0,0,0,0.22)]'
          : 'bg-gradient-to-b from-[#0C0E0D]/90 via-[#0C0E0D]/62 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex max-w-[1360px] items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Zone */}
        <a
          href="#hero"
          className="flex items-center gap-2.5 text-[#FFFDF7] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B56A] rounded-lg px-1 py-0.5"
        >
          <BrandCrest className="h-9 w-9 shrink-0" />
          <span className="font-editorial text-lg font-bold tracking-wide text-[#FFFDF7] sm:text-2xl">
            {t.brandName}
          </span>
        </a>

        {/* Center Navigation */}
        <nav
          aria-label="Primary"
          className="hidden lg:flex items-center gap-4 xl:gap-6 text-sm font-medium text-[#F5F0E5]/90"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-200 hover:text-[#D4B56A] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B56A] rounded after:absolute after:inset-x-0 after:bottom-0 after:h-[1.5px] after:origin-center after:scale-x-0 after:bg-[#D4B56A] after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions Zone */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
          {/* Quick Mobile Language Cycle Button */}
          <button
            type="button"
            onClick={() => onChangeLang(nextLang)}
            aria-label={t.footer.languageLabel}
            className="flex sm:hidden h-9 px-2.5 items-center justify-center rounded-lg border border-[#D4B56A]/25 bg-[#0B3020]/70 font-latin text-xs font-bold text-[#D4B56A] cursor-pointer shrink-0"
          >
            {lang.toUpperCase()}
          </button>

          {/* Language Selector */}
          <div
            role="group"
            aria-label={t.footer.languageLabel}
            className="hidden sm:flex items-center rounded-lg border border-[#D4B56A]/25 bg-[#0B3020]/70 p-0.5"
          >
            {LANGUAGES.map((item) => {
              const active = lang === item.code;
              return (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => onChangeLang(item.code)}
                  aria-label={item.name}
                  aria-pressed={active}
                  className={`px-2.5 py-1 text-xs font-semibold rounded-md whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B56A] ${
                    active
                      ? 'bg-[#D4B56A] text-[#071B12]'
                      : 'text-[#F5F0E5]/85 hover:text-[#FFFDF7]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Distributed Light / Dark Mode Switcher */}
          <div
            role="group"
            aria-label={t.footer.themeLabel}
            className="flex items-center rounded-lg border border-[#D4B56A]/25 bg-[#0B3020]/75 p-0.5 shrink-0"
          >
            <button
              type="button"
              onClick={() => onChangeTheme('light')}
              aria-label={t.theme.toLight}
              aria-pressed={theme === 'light'}
              title={t.theme.toLight}
              className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B56A] ${
                theme === 'light'
                  ? 'bg-[#FFFDF7] text-[#071B12]'
                  : 'text-[#F5F0E5]/80 hover:text-[#FFFDF7]'
              }`}
            >
              <Sun className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden xl:inline">{t.theme.lightLabel}</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeTheme('dark')}
              aria-label={t.theme.toDark}
              aria-pressed={theme === 'dark'}
              title={t.theme.toDark}
              className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B56A] ${
                theme === 'dark'
                  ? 'bg-[#D4B56A] text-[#071B12]'
                  : 'text-[#F5F0E5]/80 hover:text-[#FFFDF7]'
              }`}
            >
              <Moon className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden xl:inline">{t.theme.darkLabel}</span>
            </button>
          </div>

          {/* Direct WhatsApp CTA (Desktop) */}
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:inline-flex items-center gap-2 rounded-lg bg-[#D4B56A] px-3.5 py-2 text-xs font-bold text-[#071B12] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#FFFDF7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFFDF7]"
          >
            <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
            <span>{t.nav.orderCta}</span>
          </a>

          {/* Mobile Drawer Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D4B56A]/30 bg-[#0B3020]/80 text-[#FFFDF7] lg:hidden cursor-pointer shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D4B56A]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#D4B56A]/20 bg-[#071B12]/98 backdrop-blur-lg lg:hidden">
          <div className="mx-auto max-w-[1360px] space-y-4 px-5 py-5">
            <nav aria-label="Mobile" className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg px-3 py-2.5 text-base font-medium text-[#F5F0E5] transition-colors hover:bg-[#123D27]/70 hover:text-[#D4B56A]"
                >
                  {link.label}
                </a>
              ))}
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#D4B56A]/15 pt-4">
              {/* Language Switcher (Mobile Drawer) */}
              <div
                role="group"
                aria-label={t.footer.languageLabel}
                className="flex items-center gap-1 rounded-lg border border-[#D4B56A]/25 bg-[#0B3020] p-1"
              >
                {LANGUAGES.map((item) => {
                  const active = lang === item.code;
                  return (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => onChangeLang(item.code)}
                      aria-pressed={active}
                      className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer transition-colors ${
                        active
                          ? 'bg-[#D4B56A] text-[#071B12]'
                          : 'text-[#F5F0E5]/85 hover:text-[#FFFDF7]'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Distributed Light / Dark Buttons (Mobile Drawer) */}
              <div
                role="group"
                aria-label={t.footer.themeLabel}
                className="flex items-center gap-1 rounded-lg border border-[#D4B56A]/25 bg-[#0B3020] p-1"
              >
                <button
                  type="button"
                  onClick={() => onChangeTheme('light')}
                  aria-pressed={theme === 'light'}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                    theme === 'light'
                      ? 'bg-[#FFFDF7] text-[#071B12]'
                      : 'text-[#F5F0E5]/85 hover:text-[#FFFDF7]'
                  }`}
                >
                  <Sun className="h-3.5 w-3.5 shrink-0" />
                  <span>{t.theme.lightLabel}</span>
                </button>
                <button
                  type="button"
                  onClick={() => onChangeTheme('dark')}
                  aria-pressed={theme === 'dark'}
                  className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold cursor-pointer transition-colors ${
                    theme === 'dark'
                      ? 'bg-[#D4B56A] text-[#071B12]'
                      : 'text-[#F5F0E5]/85 hover:text-[#FFFDF7]'
                  }`}
                >
                  <Moon className="h-3.5 w-3.5 shrink-0" />
                  <span>{t.theme.darkLabel}</span>
                </button>
              </div>
            </div>

            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#D4B56A] px-4 py-2.5 text-xs font-bold text-[#071B12] whitespace-nowrap"
            >
              <WhatsAppIcon className="h-4 w-4" />
              <span>{t.nav.orderCta}</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
