'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowLeft, ArrowRight, Check, Info } from 'lucide-react';
import type { ClinicPageConfig, ClinicTreatmentTypeItem } from '@/data/clinics/types';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { SplitReveal } from '@/components/motion/SplitReveal';

interface ClinicTypesSectionProps {
  config: ClinicPageConfig;
}

const BRACES_TYPE_IMAGE_MAP: Record<ClinicTreatmentTypeItem['id'], string> = {
  metal: '/images/braces-frame-3.webp',
  ceramic: '/images/braces-type-ceramic.webp',
  aligners: '/images/braces-type-aligners.webp',
};

export function ClinicTypesSection({ config }: ClinicTypesSectionProps) {
  const t = useTranslations();
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const types = config.types.items;
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDir, setSlideDir] = useState<'next' | 'prev'>('next');
  const touchStartX = useRef<number | null>(null);

  const activeType = types[activeIndex] ?? types[0];
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const selectIndex = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(types.length - 1, nextIdx));
    if (clamped === activeIndex) return;
    setSlideDir(clamped > activeIndex ? 'next' : 'prev');
    setActiveIndex(clamped);
  };

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const dx = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(dx) < 42) return;

    // Swipe direction mirrored cleanly in RTL
    const swipedForward = isRtl ? dx > 0 : dx < 0;
    if (swipedForward && activeIndex < types.length - 1) {
      selectIndex(activeIndex + 1);
    } else if (!swipedForward && activeIndex > 0) {
      selectIndex(activeIndex - 1);
    }
  };

  return (
    <section
      id="types"
      className="scroll-mt-28 md:scroll-mt-32 bg-[#EDF3F7]/75 border-b border-[#0A2540]/8 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Row: Heading + Segmented Control */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <RevealOnScroll>
              <p
                className="text-xs sm:text-sm font-semibold"
                style={{ color: config.accentDeepText }}
              >
                {t(config.types.kickerKey)}
              </p>
            </RevealOnScroll>
            <SplitReveal
              as="h2"
              text={t(config.types.headlineKey)}
              className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A2540] text-balance"
            />
            <RevealOnScroll delay={0.08}>
              <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/75">
                {t(config.types.subtitleKey)}
              </p>
            </RevealOnScroll>
          </div>

          {/* Segmented Control */}
          <div
            role="tablist"
            aria-label={t(config.types.headlineKey)}
            className="inline-flex items-center gap-1 rounded-xl border border-[#0A2540]/12 bg-[#F6F9FB] p-1.5 self-start lg:self-auto"
          >
            {types.map((item, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => selectIndex(idx)}
                  style={
                    active
                      ? { backgroundColor: '#0A2540', color: '#F6F9FB' }
                      : undefined
                  }
                  className={`min-h-[42px] rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-[background-color,color,transform] duration-150 active:scale-[0.97] whitespace-nowrap ${
                    active
                      ? ''
                      : 'text-[#0A2540]/70 hover:text-[#0A2540]'
                  }`}
                >
                  {t(item.labelKey)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Swipeable Panel */}
        <div
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          className="rounded-2xl border border-[#0A2540]/10 bg-[#F6F9FB] p-5 sm:p-8 lg:p-10"
        >
          <div
            key={`${activeType.id}-${slideDir}`}
            role="tabpanel"
            className="sana-panel-enter grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center"
          >
            {/* Visual Side: Realistic close-up photo per orthodontic option */}
            <div className="lg:col-span-5 space-y-4">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#0A2540]/12 bg-[#0E2D4C]">
                <Image
                  src={BRACES_TYPE_IMAGE_MAP[activeType.id]}
                  alt={t(activeType.titleKey)}
                  fill
                  sizes="(max-width: 1024px) 100vw, 440px"
                  referrerPolicy="no-referrer"
                  className="object-cover object-center"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0A2540]/60 to-transparent"
                />
                <div className="absolute bottom-3 start-3 z-10 inline-flex items-center gap-2 rounded-md bg-[#0A2540]/85 backdrop-blur-sm border border-[#F6F9FB]/18 px-3 py-1 text-xs font-semibold text-[#F6F9FB]">
                  <span
                    className="h-1.5 w-1.5 rounded-full"
                    style={{ backgroundColor: config.accent }}
                    aria-hidden="true"
                  />
                  <span>{t(activeType.labelKey)}</span>
                </div>
              </div>

              <div className="rounded-xl border border-[#0A2540]/10 bg-[#E2F8F0]/55 p-4 space-y-1">
                <p className="text-xs font-bold text-[#0E7D5C]">
                  {t(config.types.suitsLabelKey)}
                </p>
                <p className="text-xs sm:text-sm leading-relaxed text-[#0A2540]/85">
                  {t(activeType.suitsKey)}
                </p>
              </div>
            </div>

            {/* Details Side */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-1.5 border-b border-[#0A2540]/10 pb-4">
                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#0A2540]">
                  {t(activeType.titleKey)}
                </h3>
                <p className="text-sm sm:text-base font-medium text-[#0E7D5C]">
                  {t(activeType.subtitleKey)}
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <p className="text-xs font-bold tracking-wide text-[#0A2540]/70">
                    {t(config.types.prosLabelKey)}
                  </p>
                  <ul className="space-y-2.5">
                    {activeType.prosKeys.map((k) => (
                      <li
                        key={k}
                        className="flex items-start gap-2.5 text-sm text-[#0A2540]/85 leading-relaxed"
                      >
                        <Check
                          className="h-4 w-4 shrink-0 mt-1"
                          style={{ color: config.accentDeepText }}
                        />
                        <span>{t(k)}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <p className="text-xs font-bold tracking-wide text-[#0A2540]/70">
                    {t(config.types.considerLabelKey)}
                  </p>
                  <ul className="space-y-2.5">
                    {activeType.considerKeys.map((k) => (
                      <li
                        key={k}
                        className="flex items-start gap-2.5 text-sm text-[#0A2540]/75 leading-relaxed"
                      >
                        <Info className="h-4 w-4 shrink-0 mt-1 text-[#0A2540]/45" />
                        <span>{t(k)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Quote line without prices */}
              <div className="pt-4 border-t border-[#0A2540]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <p className="text-xs sm:text-sm text-[#0A2540]/70 leading-relaxed max-w-md">
                  {t(config.types.quoteLineKey)}
                </p>
                <a
                  href="#book"
                  className="group inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0A2540] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#F6F9FB] transition-[background-color,transform] duration-150 hover:bg-[#133252] active:scale-[0.98] whitespace-nowrap self-start sm:self-auto"
                >
                  <span>{t(config.types.quoteCtaKey)}</span>
                  <ArrowIcon
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                    style={{ color: config.accent }}
                  />
                </a>
              </div>
            </div>
          </div>

          {/* Mobile dot indicator for swipe feedback */}
          <div className="mt-6 flex sm:hidden items-center justify-center gap-2">
            {types.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => selectIndex(idx)}
                aria-label={t(item.labelKey)}
                className="inline-flex h-7 min-w-[28px] items-center justify-center"
              >
                <span
                  className={`block h-1.5 rounded-full transition-[width,background-color] duration-200 ${
                    idx === activeIndex ? 'w-6 bg-[#0A2540]' : 'w-2 bg-[#0A2540]/25'
                  }`}
                />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
