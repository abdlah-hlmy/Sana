'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { ClinicPageConfig } from '@/data/clinics/types';
import {
  dentistryExtraConfig,
  type DentistryConcernItem,
} from '@/data/clinics/dentistry';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { SplitReveal } from '@/components/motion/SplitReveal';

interface DentistryConcernsSectionProps {
  config: ClinicPageConfig;
}

const CONCERN_MEDIA: Record<
  DentistryConcernItem['id'],
  {
    src: string;
    filter?: string;
    focusCircle?: { cx: string; cy: string; r: string };
  }
> = {
  cavity: {
    src: '/images/dentistry-molar-before.jpg',
    focusCircle: { cx: '50%', cy: '47%', r: '18%' },
  },
  chipped: {
    src: '/images/dentistry-incisor-chipped.jpg',
    focusCircle: { cx: '45%', cy: '63%', r: '15%' },
  },
  sensitivity: {
    src: '/images/dentistry-molar-prep.jpg',
    focusCircle: { cx: '50%', cy: '50%', r: '22%' },
  },
  stains: {
    src: '/images/dentistry-smile-natural.jpg',
    filter: 'sepia(0.30) saturate(1.24) brightness(0.91)',
  },
  gaps: {
    src: '/images/braces-gaps-before.webp',
  },
  'lost-filling': {
    src: '/images/dentistry-molar-prep.jpg',
    focusCircle: { cx: '50%', cy: '49%', r: '18%' },
  },
};

function ConcernPhoto({
  id,
  label,
}: {
  id: DentistryConcernItem['id'];
  label: string;
}) {
  const media = CONCERN_MEDIA[id];

  return (
    <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#0A2540]/12 bg-[#0A2540]">
      <Image
        src={media.src}
        alt={label}
        fill
        sizes="(max-width: 768px) 100vw, 320px"
        referrerPolicy="no-referrer"
        className="object-cover object-center transition-[filter] duration-300"
        style={media.filter ? { filter: media.filter } : undefined}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{ boxShadow: 'inset 0 0 28px rgba(10,37,64,0.42)' }}
      />
      {media.focusCircle && (
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full"
        >
          <circle
            cx={media.focusCircle.cx}
            cy={media.focusCircle.cy}
            r={media.focusCircle.r}
            fill="none"
            stroke="#2BB8C9"
            strokeWidth="1.75"
            strokeDasharray="5 4"
            strokeOpacity="0.9"
          />
        </svg>
      )}
    </div>
  );
}

export function DentistryConcernsSection({
  config,
}: DentistryConcernsSectionProps) {
  const t = useTranslations();
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const { concerns } = dentistryExtraConfig;
  const items = concerns.items;
  const [activeId, setActiveId] = useState<DentistryConcernItem['id']>(
    items[0]?.id ?? 'cavity'
  );
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeItem = items.find((i) => i.id === activeId) ?? items[0];

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    let nextIdx: number | null = null;
    if (e.key === 'ArrowDown') {
      nextIdx = (idx + 1) % items.length;
    } else if (e.key === 'ArrowUp') {
      nextIdx = (idx - 1 + items.length) % items.length;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = items.length - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      setActiveId(items[nextIdx].id);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      id="concerns"
      className="relative z-20 shrink-0 scroll-mt-28 md:scroll-mt-32 bg-[#F6F9FB] border-b border-[#0A2540]/8 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl space-y-3">
          <RevealOnScroll>
            <p
              className="text-xs sm:text-sm font-semibold"
              style={{ color: config.accentDeepText }}
            >
              {t(concerns.kickerKey)}
            </p>
          </RevealOnScroll>
          <SplitReveal
            as="h2"
            text={t(concerns.headlineKey)}
            className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A2540] text-balance"
          />
          <RevealOnScroll delay={0.08}>
            <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/75">
              {t(concerns.subtitleKey)}
            </p>
          </RevealOnScroll>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* 6 Vertical Tappable Rows (roving tabindex + arrow-key accessible) */}
          <div
            role="tablist"
            aria-orientation="vertical"
            aria-label={t(concerns.headlineKey)}
            className="lg:col-span-5 divide-y divide-[#0A2540]/10 border-t border-b border-[#0A2540]/10"
          >
            {items.map((item, idx) => {
              const isSelected = item.id === activeId;
              return (
                <button
                  key={item.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`concern-tab-${item.id}`}
                  aria-selected={isSelected}
                  aria-controls={`concern-panel-${item.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  onClick={() => setActiveId(item.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`group w-full min-h-[54px] flex items-center justify-between gap-4 py-3.5 px-3 text-start transition-[background-color,color] duration-150 focus-visible:outline-2 ${
                    isSelected
                      ? 'bg-[#E1F6F8]/75 text-[#0A2540]'
                      : 'text-[#0A2540]/72 hover:bg-[#EDF3F7]/70 hover:text-[#0A2540]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="text-xs font-bold tabular-nums shrink-0"
                      style={{
                        color: isSelected
                          ? config.accentDeepText
                          : 'rgba(10,37,64,0.45)',
                      }}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className={`text-sm sm:text-base truncate ${
                        isSelected ? 'font-bold text-[#0A2540]' : 'font-medium'
                      }`}
                    >
                      {t(item.labelKey)}
                    </span>
                  </div>

                  <ArrowIcon
                    className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                      isSelected
                        ? 'opacity-100 translate-x-0.5 rtl:-translate-x-0.5'
                        : 'opacity-0 group-hover:opacity-60'
                    }`}
                    style={{ color: config.accentDeepText }}
                  />
                </button>
              );
            })}
          </div>

          {/* Real Photo Preview + Plain-Language Panel */}
          <div className="lg:col-span-7 space-y-6">
            <div
              key={activeItem.id}
              id={`concern-panel-${activeItem.id}`}
              role="tabpanel"
              aria-labelledby={`concern-tab-${activeItem.id}`}
              className="sana-panel-enter rounded-2xl border border-[#0A2540]/12 bg-[#FFFFFF] p-6 sm:p-8 space-y-6"
            >
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                <div className="sm:col-span-6">
                  <ConcernPhoto
                    id={activeItem.id}
                    label={t(activeItem.titleKey)}
                  />
                </div>

                <div className="sm:col-span-6 space-y-2.5">
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0A2540]">
                    {t(activeItem.titleKey)}
                  </h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/78">
                    {t(activeItem.descriptionKey)}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#0A2540]/10 pt-5 space-y-3">
                <p
                  className="text-xs font-bold tracking-wide"
                  style={{ color: config.accentDeepText }}
                >
                  {t(activeItem.lookAtTitleKey)}
                </p>
                <ul className="space-y-2">
                  {activeItem.lookAtKeys.map((key, idx) => (
                    <li
                      key={key}
                      className="flex items-start gap-2.5 text-sm text-[#0A2540]/80 leading-relaxed"
                    >
                      <span
                        className="text-xs font-bold tabular-nums mt-0.5 shrink-0"
                        style={{ color: config.accentDeepText }}
                      >
                        0{idx + 1}
                      </span>
                      <span>{t(key)}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Soft CTA */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="text-sm text-[#0A2540]/72">
                {t(concerns.softCtaPromptKey)}
              </span>
              <a
                href="#book"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#0A2540]/18 bg-[#F6F9FB] px-4 py-2 text-sm font-semibold text-[#0A2540] transition-[background-color,border-color,transform] duration-150 hover:border-[#2BB8C9] hover:bg-[#E1F6F8]/70 active:scale-[0.98]"
              >
                <span>{t(concerns.softCtaButtonKey)}</span>
                <ArrowIcon
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                  style={{ color: config.accentDeepText }}
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
