/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import type { Language, Theme } from './types';
import { TRANSLATIONS } from './data/translations';
import { getDirectionForLanguage } from './utils/paradise';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturedSignatures } from './components/FeaturedSignatures';
import { MenuSection } from './components/MenuSection';
import { AboutAndInterior } from './components/AboutAndInterior';
import { GallerySection } from './components/GallerySection';
import { LocationAndSocial } from './components/LocationAndSocial';
import { Footer } from './components/Footer';
import { MobileFloatingBar } from './components/MobileFloatingBar';

const THEME_STORAGE_KEY = 'paradise-house-theme';
const LANG_STORAGE_KEY = 'paradise-house-lang';

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') {
    return 'dark';
  }
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  if (stored === 'light' || stored === 'dark') {
    return stored;
  }
  return 'dark';
}

function getInitialLang(): Language {
  if (typeof window === 'undefined') {
    return 'ar';
  }
  const stored = window.localStorage.getItem(LANG_STORAGE_KEY);
  if (stored === 'ar' || stored === 'fr' || stored === 'en') {
    return stored;
  }
  return 'ar';
}

export default function App() {
  const [lang, setLang] = useState<Language>(getInitialLang);
  const [theme, setTheme] = useState<Theme>(getInitialTheme);

  const t = TRANSLATIONS[lang];
  const dir = getDirectionForLanguage(lang);

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = dir;
    window.localStorage.setItem(LANG_STORAGE_KEY, lang);

    if (lang === 'ar') {
      document.title = 'Paradise House — Coffee · Crêpes · Desserts | تاسوست، جيجل';
    } else if (lang === 'fr') {
      document.title = 'Paradise House — Café, Crêpes & Desserts | Tassoust, Jijel';
    } else {
      document.title = 'Paradise House — Coffee, Crêpes & Desserts | Tassoust, Jijel';
    }
  }, [lang, dir]);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  }, [theme]);

  return (
    <div
      dir={dir}
      className="min-h-screen bg-[#F5F0E5] text-[#171717] transition-colors duration-300 dark:bg-[#071B12] dark:text-[#F5F0E5]"
    >
      <Navbar
        lang={lang}
        onChangeLang={setLang}
        theme={theme}
        onChangeTheme={setTheme}
        t={t}
      />

      <main>
        <HeroSection lang={lang} t={t} />
        <FeaturedSignatures lang={lang} t={t} />
        <MenuSection lang={lang} t={t} />
        <AboutAndInterior t={t} />
        <GallerySection lang={lang} t={t} />
        <LocationAndSocial lang={lang} t={t} />
      </main>

      <Footer
        lang={lang}
        onChangeLang={setLang}
        theme={theme}
        onChangeTheme={setTheme}
        t={t}
      />
      <MobileFloatingBar lang={lang} t={t} />
    </div>
  );
}
