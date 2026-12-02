'use client';

import React, { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowLeft, ArrowRight, ChevronDown } from 'lucide-react';
import type { ClinicPageConfig } from '@/data/clinics/types';
import { dermatologyExtraConfig } from '@/data/clinics/dermatology';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { SplitReveal } from '@/components/motion/SplitReveal';

interface DermatologyTreatmentsSectionProps {
  config: ClinicPageConfig;
}

function TreatmentDiagramSvg({
  variantIndex,
  accent,
}: {
  variantIndex: number;
  accent: string;
}) {
  const mode = variantIndex % 4;
  return (
    <svg
      viewBox="0 0 120 76"
      className="h-14 w-24 shrink-0"
      fill="none"
      aria-hidden="true"
    >
      <rect
        x="1"
        y="1"
        width="118"
        height="74"
        rx="10"
        fill="#FBF0EC"
        stroke="#0A2540"
        strokeOpacity="0.1"
      />
      {mode === 0 && (
        <>
          <path d="M 18 46 Q 60 28 102 46" stroke="#0A2540" strokeOpacity="0.3" strokeWidth="1.5" />
          <circle cx="60" cy="36" r="10" fill={accent} fillOpacity="0.28" stroke={accent} strokeWidth="1.4" />
          <circle cx="60" cy="36" r="3" fill="#0A2540" />
        </>
      )}
      {mode === 1 && (
        <>
          <path d="M 22 44 C 42 36 78 36 98 44" stroke="#0A2540" strokeOpacity="0.35" strokeWidth="1.5" />
          <path d="M 28 32 C 48 25 72 25 92 32" stroke={accent} strokeWidth="2" strokeLinecap="round" />
          <path d="M 38 54 L 82 54" stroke="#8E3E2E" strokeOpacity="0.35" strokeDasharray="3 4" />
        </>
      )}
      {mode === 2 && (
        <>
          <path d="M 60 14 L 60 58" stroke="#0A2540" strokeOpacity="0.38" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="60" cy="24" r="5" fill={accent} fillOpacity="0.5" />
          <path d="M 40 46 Q 60 36 80 46" stroke={accent} strokeWidth="1.6" strokeLinecap="round" />
        </>
      )}
      {mode === 3 && (
        <>
          <path d="M 34 18 L 52 44 L 68 24" stroke={accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M 24 46 L 96 46" stroke="#0A2540" strokeOpacity="0.32" strokeWidth="1.6" />
          <circle cx="78" cy="46" r="4" fill="#0A2540" fillOpacity="0.25" />
        </>
      )}
    </svg>
  );
}

export function DermatologyTreatmentsSection({
  config,
}: DermatologyTreatmentsSectionProps) {
  const t = useTranslations();
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const { treatments } = dermatologyExtraConfig;
  const [activeTab, setActiveTab] = useState<'medical' | 'aesthetic'>('medical');
  const [activeIdx, setActiveIdx] = useState(0);

  const activeList =
    activeTab === 'medical' ? treatments.medical : treatments.aesthetic;
  const currentItem = activeList[activeIdx] ?? activeList[0];

  const handleTabSwitch = (nextTab: 'medical' | 'aesthetic') => {
    setActiveTab(nextTab);
    setActiveIdx(0);
  };

  return (
    <section
      id="treatments"
      className="relative z-20 shrink-0 scroll-mt-28 md:scroll-mt-32 bg-[#FFFFFF] border-b border-[#0A2540]/8 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Row: Editorial Heading + Medical/Aesthetic Switcher */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <RevealOnScroll>
              <p
                className="text-xs sm:text-sm font-semibold"
                style={{ color: config.accentDeepText }}
              >
                {t(treatments.kickerKey)}
              </p>
            </RevealOnScroll>
            <SplitReveal
              as="h2"
              text={t(treatments.headlineKey)}
              className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A2540] text-balance"
            />
            <RevealOnScroll delay={0.08}>
              <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/75">
                {t(treatments.subtitleKey)}
              </p>
            </RevealOnScroll>
          </div>

          {/* Two-tab switcher */}
          <div
            role="tablist"
            aria-label={t(treatments.headlineKey)}
            className="inline-flex self-start lg:self-auto rounded-xl border border-[#0A2540]/12 bg-[#EDF3F7]/75 p-1.5 gap-1.5"
          >
            {(['medical', 'aesthetic'] as const).map((tabId) => {
              const selected = activeTab === tabId;
              return (
                <button
                  key={tabId}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => handleTabSwitch(tabId)}
                  className={`min-h-[42px] rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                    selected
                      ? 'bg-[#0A2540] text-[#F6F9FB]'
                      : 'text-[#0A2540]/75 hover:text-[#0A2540]'
                  }`}
                >
                  {t(
                    tabId === 'medical'
                      ? treatments.medicalTabKey
                      : treatments.aestheticTabKey
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Desktop: Horizontal Row of Expanding Vertical Strips */}
        <div className="hidden lg:flex items-stretch gap-2.5 h-[430px]">
          {activeList.map((item, idx) => {
            const expanded = idx === activeIdx;
            return (
              <div
                key={item.id}
                className={`relative flex overflow-hidden rounded-2xl border transition-[flex-grow,background-color,border-color] duration-300 ease-out ${
                  expanded
                    ? 'flex-[5] border-[#0A2540]/16 bg-[#FBF0EC]/45'
                    : 'flex-[0.85] border-[#0A2540]/10 bg-[#EDF3F7]/60 hover:bg-[#FBF0EC]/50 hover:border-[#E29A86]/65'
                }`}
              >
                {!expanded ? (
                  <button
                    type="button"
                    onClick={() => setActiveIdx(idx)}
                    aria-expanded={false}
                    className="flex h-full w-full flex-col items-center justify-between py-6 px-2 text-center focus-visible:outline-2"
                  >
                    <span
                      className="text-xs font-bold tabular-nums"
                      style={{ color: config.accentDeepText }}
                    >
                      {item.index}
                    </span>
                    <span
                      className="font-heading text-sm font-bold text-[#0A2540]/85 whitespace-nowrap"
                      style={{
                        writingMode: 'vertical-rl',
                        transform: isRtl ? undefined : 'rotate(180deg)',
                      }}
                    >
                      {t(item.shortLabelKey)}
                    </span>
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: config.accent }}
                      aria-hidden="true"
                    />
                  </button>
                ) : (
                  <div className="flex flex-col justify-between p-7 w-full h-full">
                    <div className="flex items-start justify-between gap-4 border-b border-[#0A2540]/10 pb-5">
                      <div className="space-y-1.5">
                        <span
                          className="text-xs font-bold tabular-nums"
                          style={{ color: config.accentDeepText }}
                        >
                          {item.index} ·{' '}
                          {t(
                            activeTab === 'medical'
                              ? treatments.medicalTabKey
                              : treatments.aestheticTabKey
                          )}
                        </span>
                        <h3 className="font-heading text-2xl font-bold text-[#0A2540]">
                          {t(item.titleKey)}
                        </h3>
                      </div>
                      <TreatmentDiagramSvg
                        variantIndex={idx}
                        accent={config.accent}
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 py-2">
                      <div className="space-y-1">
                        <p
                          className="text-xs font-bold"
                          style={{ color: config.accentDeepText }}
                        >
                          {t(treatments.whatItIsLabelKey)}
                        </p>
                        <p className="text-sm leading-relaxed text-[#0A2540]/85">
                          {t(item.whatItIsKey)}
                        </p>
                      </div>

                      <div className="grid grid-cols-2 gap-5 pt-1">
                        <div className="space-y-1">
                          <p
                            className="text-xs font-bold"
                            style={{ color: config.accentDeepText }}
                          >
                            {t(treatments.whoItSuitsLabelKey)}
                          </p>
                          <p className="text-sm leading-relaxed text-[#0A2540]/80">
                            {t(item.whoItSuitsKey)}
                          </p>
                        </div>

                        <div className="space-y-1">
                          <p
                            className="text-xs font-bold"
                            style={{ color: config.accentDeepText }}
                          >
                            {t(treatments.considerLabelKey)}
                          </p>
                          <p className="text-sm leading-relaxed text-[#0A2540]/80">
                            {t(item.considerKey)}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-[#0A2540]/10 pt-4 text-xs text-[#0A2540]/65">
                      {activeTab === 'aesthetic' ? (
                        <span className="font-semibold text-[#8E3E2E]">
                          {t('clinics.dermatology.treatments.suitabilityNote')}
                        </span>
                      ) : (
                        <span>{t(item.shortLabelKey)}</span>
                      )}
                      <span className="tabular-nums">
                        {item.index} / 0{activeList.length}
                      </span>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Mobile / Tablet: Vertical Tap-to-Expand Panels */}
        <div className="lg:hidden space-y-3">
          {activeList.map((item, idx) => {
            const expanded = idx === activeIdx;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-colors ${
                  expanded
                    ? 'border-[#0A2540]/16 bg-[#FBF0EC]/50'
                    : 'border-[#0A2540]/10 bg-[#F6F9FB]'
                }`}
              >
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setActiveIdx(idx)}
                  className="flex w-full min-h-[54px] items-center justify-between gap-3 px-4 py-3.5 text-start"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span
                      className="text-xs font-bold tabular-nums shrink-0"
                      style={{ color: config.accentDeepText }}
                    >
                      {item.index}
                    </span>
                    <span className="font-heading text-base font-bold text-[#0A2540] truncate">
                      {t(item.titleKey)}
                    </span>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-[#0A2540]/65 transition-transform duration-200 ${
                      expanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {expanded && (
                  <div className="px-4 pb-5 pt-1 space-y-4 border-t border-[#0A2540]/10">
                    <div className="flex items-center justify-between gap-3 pt-2">
                      <TreatmentDiagramSvg
                        variantIndex={idx}
                        accent={config.accent}
                      />
                      {activeTab === 'aesthetic' && (
                        <p className="text-xs font-semibold text-[#8E3E2E]">
                          {t('clinics.dermatology.treatments.suitabilityNote')}
                        </p>
                      )}
                    </div>

                    <div className="space-y-3">
                      <div>
                        <p
                          className="text-xs font-bold"
                          style={{ color: config.accentDeepText }}
                        >
                          {t(treatments.whatItIsLabelKey)}
                        </p>
                        <p className="text-sm leading-relaxed text-[#0A2540]/82">
                          {t(item.whatItIsKey)}
                        </p>
                      </div>
                      <div>
                        <p
                          className="text-xs font-bold"
                          style={{ color: config.accentDeepText }}
                        >
                          {t(treatments.whoItSuitsLabelKey)}
                        </p>
                        <p className="text-sm leading-relaxed text-[#0A2540]/80">
                          {t(item.whoItSuitsKey)}
                        </p>
                      </div>
                      <div>
                        <p
                          className="text-xs font-bold"
                          style={{ color: config.accentDeepText }}
                        >
                          {t(treatments.considerLabelKey)}
                        </p>
                        <p className="text-sm leading-relaxed text-[#0A2540]/80">
                          {t(item.considerKey)}
                        </p>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Restrained Bottom Consultation Note */}
        {currentItem && (
          <RevealOnScroll className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-[#0A2540]/10 bg-[#EDF3F7]/65 px-6 py-5">
            <p className="text-sm text-[#0A2540]/82 max-w-2xl leading-relaxed">
              {t(treatments.quoteLineKey)}
            </p>
            <a
              href="#book"
              className="group inline-flex min-h-[44px] shrink-0 items-center gap-2 rounded-lg bg-[#0A2540] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#F6F9FB] transition-colors hover:bg-[#133252] self-start sm:self-center whitespace-nowrap"
            >
              <span>{t(treatments.quoteCtaKey)}</span>
              <ArrowIcon
                className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                style={{ color: config.accent }}
              />
            </a>
          </RevealOnScroll>
        )}
      </div>
    </section>
  );
}
