'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { ClinicConditionItem, ClinicPageConfig } from '@/data/clinics/types';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { SplitReveal } from '@/components/motion/SplitReveal';

interface ClinicSuitabilitySectionProps {
  config: ClinicPageConfig;
}

const CONDITION_IMAGE_MAP: Record<ClinicConditionItem['id'], string> = {
  crowding: '/images/braces-frame-1.webp',
  gaps: '/images/braces-gaps-before.webp',
  overbite: '/images/braces-overbite.webp',
  underbite: '/images/braces-underbite.webp',
};

export function ClinicSuitabilitySection({
  config,
}: ClinicSuitabilitySectionProps) {
  const t = useTranslations();
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const items = config.suitability.items;
  const [selectedId, setSelectedId] = useState<ClinicConditionItem['id']>(
    items[0]?.id ?? 'crowding'
  );

  const activeItem = items.find((i) => i.id === selectedId) ?? items[0];
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="suitability"
      className="relative z-20 shrink-0 scroll-mt-28 md:scroll-mt-32 bg-[#F6F9FB] border-b border-[#0A2540]/8 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Realistic Condition Macro Photo Showcase */}
          <RevealOnScroll direction="start" className="lg:col-span-5 order-2 lg:order-1">
            <div className="rounded-2xl border border-[#0A2540]/10 bg-[#EDF3F7]/80 p-4 sm:p-5 space-y-3.5">
              <div className="flex items-center justify-between text-xs font-semibold text-[#0A2540]/75 px-1">
                <span>{t(activeItem.labelKey)}</span>
                <span
                  className="h-2 w-8 rounded-full"
                  style={{ backgroundColor: config.accent }}
                  aria-hidden="true"
                />
              </div>

              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#0A2540]/12 bg-[#0E2D4C]">
                {items.map((item) => {
                  const isCurrent = item.id === activeItem.id;
                  return (
                    <div
                      key={item.id}
                      aria-hidden={!isCurrent}
                      className={`absolute inset-0 transition-[opacity,transform] duration-400 ease-out ${
                        isCurrent
                          ? 'opacity-100 scale-100 z-10'
                          : 'opacity-0 scale-[1.03] z-0 pointer-events-none'
                      }`}
                    >
                      <Image
                        src={CONDITION_IMAGE_MAP[item.id]}
                        alt={t(item.titleKey)}
                        fill
                        sizes="(max-width: 1024px) 100vw, 460px"
                        referrerPolicy="no-referrer"
                        className="object-cover object-center"
                      />
                    </div>
                  );
                })}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-16 bg-gradient-to-t from-[#0A2540]/55 to-transparent"
                />
              </div>

              <p className="px-1 text-xs font-medium text-[#0A2540]/75 leading-relaxed">
                {t(activeItem.titleKey)}
              </p>
            </div>
          </RevealOnScroll>

          {/* Tappable Chips + Plain-Language Copy + Soft CTA */}
          <div className="lg:col-span-7 space-y-6 order-1 lg:order-2">
            <div className="space-y-3">
              <RevealOnScroll>
                <p
                  className="text-xs sm:text-sm font-semibold"
                  style={{ color: config.accentDeepText }}
                >
                  {t(config.suitability.kickerKey)}
                </p>
              </RevealOnScroll>
              <SplitReveal
                as="h2"
                text={t(config.suitability.headlineKey)}
                className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A2540] text-balance"
              />
              <RevealOnScroll delay={0.08}>
                <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/75 max-w-xl">
                  {t(config.suitability.subtitleKey)}
                </p>
              </RevealOnScroll>
            </div>

            {/* Four tappable chips */}
            <div
              role="tablist"
              aria-label={t(config.suitability.headlineKey)}
              className="flex flex-wrap gap-2.5"
            >
              {items.map((item) => {
                const isActive = item.id === selectedId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedId(item.id)}
                    style={
                      isActive
                        ? {
                            backgroundColor: config.accentSoft,
                            borderColor: config.accent,
                          }
                        : undefined
                    }
                    className={`min-h-[44px] rounded-xl border px-4 py-2 text-xs sm:text-sm font-semibold transition-[background-color,border-color,transform] duration-150 active:scale-[0.97] whitespace-nowrap ${
                      isActive
                        ? 'text-[#0A2540]'
                        : 'border-[#0A2540]/14 bg-[#F6F9FB] text-[#0A2540]/75 hover:border-[#0A2540]/35 hover:text-[#0A2540]'
                    }`}
                  >
                    {t(item.labelKey)}
                  </button>
                );
              })}
            </div>

            {/* 2-line plain-language explanation */}
            <div
              key={activeItem.id}
              role="tabpanel"
              className="sana-panel-enter rounded-2xl border border-[#0A2540]/10 bg-[#FFFFFF]/70 p-5 sm:p-6 space-y-2"
            >
              <h3 className="font-heading text-lg sm:text-xl font-bold text-[#0A2540]">
                {t(activeItem.titleKey)}
              </h3>
              <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/78">
                {t(activeItem.descriptionKey)}
              </p>
            </div>

            {/* Soft CTA */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <span className="text-sm text-[#0A2540]/70">
                {t(config.suitability.softCtaPromptKey)}
              </span>
              <a
                href="#book"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#0A2540]/18 bg-[#F6F9FB] px-4 py-2 text-sm font-semibold text-[#0A2540] transition-[background-color,border-color,transform] duration-150 hover:border-[#3DD6A5] hover:bg-[#E2F8F0]/60 active:scale-[0.98]"
              >
                <span>{t(config.suitability.softCtaButtonKey)}</span>
                <ArrowIcon className="h-4 w-4 text-[#0E7D5C] transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
