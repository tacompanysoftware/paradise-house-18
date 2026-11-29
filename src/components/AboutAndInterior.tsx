import React from 'react';
import type { SiteTranslations } from '../data/translations';

interface AboutAndInteriorProps {
  t: SiteTranslations;
}

export function AboutAndInterior({ t }: AboutAndInteriorProps) {
  return (
    <>
      {/* About Paradise House */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="bg-[#FFFDF7] py-20 text-[#171717] transition-colors duration-300 dark:bg-[#0B3020] dark:text-[#F5F0E5] sm:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Editorial Copy */}
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.18em] text-[#07552E] uppercase dark:text-[#D4B56A]">
                {t.about.kicker}
              </p>
              <h2
                id="about-heading"
                className="mt-3 text-balance text-3xl font-bold leading-tight text-[#071B12] dark:text-[#FFFDF7] sm:text-4xl"
              >
                {t.about.title}
              </h2>
              <p className="mt-5 text-base font-medium leading-relaxed text-[#07552E] dark:text-[#D4B56A]/95 sm:text-lg">
                {t.about.lead}
              </p>
              <div className="mt-4 space-y-4 text-sm leading-relaxed text-[#171717]/80 dark:text-[#F5F0E5]/82 sm:text-base">
                {t.about.paragraphs.map((p, index) => (
                  <p key={index}>{p}</p>
                ))}
              </div>

              {/* Clean Editorial Pillars */}
              <div className="mt-10 grid grid-cols-1 gap-6 border-t border-[#07552E]/15 pt-8 dark:border-[#D4B56A]/20 sm:grid-cols-3">
                {t.about.pillars.map((pillar) => (
                  <div key={pillar.number}>
                    <span className="font-latin text-xs font-bold tracking-widest text-[#B99A54] dark:text-[#D4B56A]">
                      {pillar.number}.
                    </span>
                    <h3 className="mt-1.5 text-base font-bold text-[#071B12] dark:text-[#FFFDF7]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#171717]/75 dark:text-[#F5F0E5]/75">
                      {pillar.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Real Storefront Photograph */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[380px] overflow-hidden rounded-2xl border border-[#07552E]/15 bg-[#071B12] dark:border-[#D4B56A]/25">
                <img
                  src="/assets/aistudio/image_dad516f7.png"
                  alt={t.interior.storefrontDay}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-center lg:h-full"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#071B12]/85 via-[#071B12]/35 to-transparent"
                />
                <p className="absolute inset-x-6 bottom-5 text-sm font-semibold text-[#FFFDF7]">
                  {t.interior.storefrontDay}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interior Experience Section */}
      <section
        aria-labelledby="interior-heading"
        className="bg-[#071B12] py-20 text-[#FFFDF7] sm:py-24"
      >
        <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#D4B56A] uppercase">
              {t.interior.kicker}
            </p>
            <h2
              id="interior-heading"
              className="mt-3 text-balance text-3xl font-bold text-[#FFFDF7] sm:text-4xl"
            >
              {t.interior.title}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#F5F0E5]/80 sm:text-base">
              {t.interior.description}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Real Interior Salle Familiale */}
            <div className="relative overflow-hidden rounded-2xl border border-[#D4B56A]/25 bg-[#0B3020] lg:col-span-7">
              <img
                src="/assets/aistudio/image_9831df7c.png"
                alt={t.interior.familyLounge}
                referrerPolicy="no-referrer"
                className="h-[380px] w-full object-cover object-center sm:h-[460px] lg:h-full"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#071B12]/90 via-[#071B12]/25 to-transparent"
              />
              <div className="absolute inset-x-6 bottom-6 max-w-lg">
                <h3 className="text-xl font-bold text-[#FFFDF7] sm:text-2xl">
                  {t.interior.familyLounge}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#F5F0E5]/85">
                  {t.interior.familyLoungeDesc}
                </p>
              </div>
            </div>

            {/* Real Evening Exterior & Brand Atmosphere */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <div className="relative flex-1 overflow-hidden rounded-2xl border border-[#D4B56A]/20 bg-[#0B3020]">
                <img
                  src="/assets/aistudio/image_0c578f14.png"
                  alt={t.interior.storefrontNight}
                  referrerPolicy="no-referrer"
                  className="h-64 w-full object-cover object-center sm:h-72 lg:h-full"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#071B12]/85 via-transparent to-transparent"
                />
                <p className="absolute inset-x-5 bottom-4 text-sm font-semibold text-[#FFFDF7]">
                  {t.interior.storefrontNight}
                </p>
              </div>

              <div className="relative flex-1 overflow-hidden rounded-2xl border border-[#D4B56A]/20 bg-[#0B3020]">
                <img
                  src="/assets/aistudio/image_40733f38.png"
                  alt="Paradise House Cappuccino"
                  referrerPolicy="no-referrer"
                  className="h-64 w-full object-cover object-center sm:h-72 lg:h-full"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#071B12]/85 via-transparent to-transparent"
                />
                <p className="absolute inset-x-5 bottom-4 text-sm font-semibold text-[#D4B56A]">
                  {t.brandName} · {t.brandSubtitle}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
