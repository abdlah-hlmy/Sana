'use client';

import React, { useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Moon, Sun } from 'lucide-react';
import type { ClinicPageConfig } from '@/data/clinics/types';
import { dermatologyExtraConfig, type DermatologySkinTypeItem } from '@/data/clinics/dermatology';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { SplitReveal } from '@/components/motion/SplitReveal';

interface DermatologySkincareSectionProps {
  config: ClinicPageConfig;
}

export function DermatologySkincareSection({
  config,
}: DermatologySkincareSectionProps) {
  const t = useTranslations();
  const locale = useLocale();
  const isRtl = locale === 'ar';

  const { skincare } = dermatologyExtraConfig;
  const [selectedSkin, setSelectedSkin] =
    useState<DermatologySkinTypeItem['id']>('combination');
  const [routinePeriod, setRoutinePeriod] = useState<'am' | 'pm'>('am');
  const tileRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeSkinType =
    skincare.types.find((item) => item.id === selectedSkin) ?? skincare.types[0];
  const routineSteps =
    routinePeriod === 'am' ? skincare.amSteps : skincare.pmSteps;

  const handleTileKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    const len = skincare.types.length;
    let nextIdx: number | null = null;
    if (e.key === (isRtl ? 'ArrowLeft' : 'ArrowRight') || e.key === 'ArrowDown') {
      nextIdx = (idx + 1) % len;
    } else if (e.key === (isRtl ? 'ArrowRight' : 'ArrowLeft') || e.key === 'ArrowUp') {
      nextIdx = (idx - 1 + len) % len;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = len - 1;
    }
    if (nextIdx !== null) {
      e.preventDefault();
      setSelectedSkin(skincare.types[nextIdx].id);
      tileRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      id="skincare"
      className="relative z-20 shrink-0 scroll-mt-28 md:scroll-mt-32 bg-[#FBF0EC]/60 border-b border-[#0A2540]/8 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10 md:space-y-12">
        <div className="max-w-2xl space-y-3">
          <RevealOnScroll>
            <p
              className="text-xs sm:text-sm font-semibold"
              style={{ color: config.accentDeepText }}
            >
              {t(skincare.kickerKey)}
            </p>
          </RevealOnScroll>
          <SplitReveal
            as="h2"
            text={t(skincare.headlineKey)}
            className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A2540] text-balance"
          />
          <RevealOnScroll delay={0.08}>
            <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/75">
              {t(skincare.subtitleKey)}
            </p>
          </RevealOnScroll>
        </div>

        {/* Asymmetric Split: Left Skin-Type Selector / Right AM-PM Staggered Routine */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Start Column: 4 Skin-Type Tiles + Calm Guide Summary */}
          <RevealOnScroll direction="start" className="lg:col-span-5 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-heading text-lg font-bold text-[#0A2540]">
                {t(skincare.guideTitleKey)}
              </h3>
              <span className="text-xs text-[#0A2540]/60">
                {t(skincare.guideDisclaimerKey)}
              </span>
            </div>

            <div
              role="radiogroup"
              aria-label={t(skincare.guideTitleKey)}
              className="grid grid-cols-2 gap-3"
            >
              {skincare.types.map((item, idx) => {
                const selected = item.id === selectedSkin;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      tileRefs.current[idx] = el;
                    }}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setSelectedSkin(item.id)}
                    onKeyDown={(e) => handleTileKeyDown(e, idx)}
                    className={`min-h-[58px] rounded-2xl border px-4 py-3.5 text-start transition-colors focus-visible:outline-2 focus-visible:outline-[#0A2540] ${
                      selected
                        ? 'border-[#0A2540] bg-[#0A2540] text-[#F6F9FB]'
                        : 'border-[#0A2540]/12 bg-[#FFFFFF] text-[#0A2540] hover:border-[#E29A86]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-heading text-sm sm:text-base font-bold">
                        {t(item.labelKey)}
                      </span>
                      <span
                        className="h-2 w-2 rounded-full shrink-0"
                        style={{
                          backgroundColor: selected
                            ? config.accent
                            : 'rgba(10,37,64,0.18)',
                        }}
                        aria-hidden="true"
                      />
                    </div>
                  </button>
                );
              })}
            </div>

            <div
              key={activeSkinType.id}
              aria-live="polite"
              className="sana-panel-enter rounded-2xl border border-[#0A2540]/12 bg-[#FFFFFF] p-5 sm:p-6 space-y-2"
            >
              <p
                className="text-xs font-bold"
                style={{ color: config.accentDeepText }}
              >
                {t(activeSkinType.labelKey)}
              </p>
              <p className="text-sm leading-relaxed text-[#0A2540]/82">
                {t(activeSkinType.summaryKey)}
              </p>
            </div>
          </RevealOnScroll>

          {/* End Column: AM / PM Switcher + 3 Vertical Steps */}
          <RevealOnScroll delay={0.08} className="lg:col-span-7 rounded-3xl border border-[#0A2540]/12 bg-[#FFFFFF] p-6 sm:p-8 space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#0A2540]/10 pb-5">
              <h3 className="font-heading text-xl font-bold text-[#0A2540]">
                {t(skincare.routineTitleKey)}
              </h3>

              <div
                role="tablist"
                aria-label={t(skincare.routineTitleKey)}
                className="inline-flex rounded-xl border border-[#0A2540]/12 bg-[#F6F9FB] p-1 gap-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={routinePeriod === 'am'}
                  onClick={() => setRoutinePeriod('am')}
                  className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    routinePeriod === 'am'
                      ? 'bg-[#0A2540] text-[#F6F9FB]'
                      : 'text-[#0A2540]/75 hover:text-[#0A2540]'
                  }`}
                >
                  <Sun
                    className="h-3.5 w-3.5"
                    style={{
                      color:
                        routinePeriod === 'am'
                          ? config.accent
                          : config.accentDeepText,
                    }}
                  />
                  <span>{t(skincare.amTabKey)}</span>
                </button>

                <button
                  type="button"
                  role="tab"
                  aria-selected={routinePeriod === 'pm'}
                  onClick={() => setRoutinePeriod('pm')}
                  className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    routinePeriod === 'pm'
                      ? 'bg-[#0A2540] text-[#F6F9FB]'
                      : 'text-[#0A2540]/75 hover:text-[#0A2540]'
                  }`}
                >
                  <Moon
                    className="h-3.5 w-3.5"
                    style={{
                      color:
                        routinePeriod === 'pm'
                          ? config.accent
                          : config.accentDeepText,
                    }}
                  />
                  <span>{t(skincare.pmTabKey)}</span>
                </button>
              </div>
            </div>

            <ol key={routinePeriod} className="sana-panel-enter space-y-4">
              {routineSteps.map((step, idx) => (
                <li
                  key={step.stepKey}
                  className={`rounded-2xl border p-4 sm:p-5 space-y-1.5 ${
                    routinePeriod === 'am' && idx === 2
                      ? 'border-[#E29A86]/55 bg-[#FBF0EC]/65'
                      : 'border-[#0A2540]/10 bg-[#F6F9FB]/75'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="text-xs font-bold tabular-nums"
                      style={{ color: config.accentDeepText }}
                    >
                      {t(step.stepKey)}
                    </span>
                  </div>
                  <h4 className="font-heading text-base sm:text-lg font-bold text-[#0A2540]">
                    {t(step.titleKey)}
                  </h4>
                  <p className="text-sm leading-relaxed text-[#0A2540]/78">
                    {t(step.noteKey)}
                  </p>
                </li>
              ))}
            </ol>

            <p className="text-xs text-[#0A2540]/62 border-t border-[#0A2540]/10 pt-4">
              {t(skincare.routineFootnoteKey)}
            </p>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
