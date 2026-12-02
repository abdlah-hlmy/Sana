'use client';

import React, { useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { ClinicPageConfig } from '@/data/clinics/types';
import { dermatologyExtraConfig, type DermatologyHotspotItem } from '@/data/clinics/dermatology';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { SplitReveal } from '@/components/motion/SplitReveal';

interface DermatologyConcernsSectionProps {
  config: ClinicPageConfig;
}

const HOTSPOT_COORDS: Record<
  DermatologyHotspotItem['id'],
  { leftPct: number; topPct: number }
> = {
  scalp: { leftPct: 50, topPct: 16 },
  forehead: { leftPct: 50, topPct: 30 },
  eyes: { leftPct: 62, topPct: 45 },
  cheeks: { leftPct: 33, topPct: 56 },
  chin: { leftPct: 50, topPct: 71 },
};

export function DermatologyConcernsSection({
  config,
}: DermatologyConcernsSectionProps) {
  const t = useTranslations();
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const { concerns } = dermatologyExtraConfig;
  const items = concerns.items;
  const [selectedId, setSelectedId] = useState<DermatologyHotspotItem['id']>('forehead');
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const activeItem = items.find((item) => item.id === selectedId) ?? items[0];

  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    const len = items.length;
    let nextIdx: number | null = null;
    if (e.key === 'ArrowDown' || e.key === (isRtl ? 'ArrowLeft' : 'ArrowRight')) {
      nextIdx = (idx + 1) % len;
    } else if (e.key === 'ArrowUp' || e.key === (isRtl ? 'ArrowRight' : 'ArrowLeft')) {
      nextIdx = (idx - 1 + len) % len;
    } else if (e.key === 'Home') {
      nextIdx = 0;
    } else if (e.key === 'End') {
      nextIdx = len - 1;
    }

    if (nextIdx !== null) {
      e.preventDefault();
      setSelectedId(items[nextIdx].id);
      buttonRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      id="concerns"
      className="relative z-20 shrink-0 scroll-mt-28 md:scroll-mt-32 bg-[#F6F9FB] border-b border-[#0A2540]/8 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10 md:space-y-12">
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

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Interactive Face & Scalp Map */}
          <RevealOnScroll direction="start" className="lg:col-span-5 space-y-4">
            <div className="relative mx-auto w-full max-w-[380px] aspect-square rounded-3xl border border-[#0A2540]/12 bg-[#FBF0EC]/65 p-4 overflow-hidden">
              <svg
                viewBox="0 0 340 340"
                className="h-full w-full select-none"
                aria-hidden="true"
              >
                {/* Soft architectural crosshair lines */}
                <g stroke="#0A2540" strokeOpacity="0.06" strokeWidth="1">
                  <line x1="170" y1="16" x2="170" y2="324" />
                  <line x1="20" y1="154" x2="320" y2="154" />
                </g>

                {/* Natural adult ears */}
                <path
                  d="M 85 144 C 74 144 72 162 76 176 C 79 187 86 190 91 187 M 255 144 C 266 144 268 162 264 176 C 261 187 254 190 249 187"
                  fill="#FDF9F7"
                  stroke="#0A2540"
                  strokeOpacity="0.24"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />

                {/* Neck & gentle shoulder contour */}
                <path
                  d="M 136 244 L 132 282 C 102 292 68 306 50 326 M 204 244 L 208 282 C 238 292 272 306 290 326"
                  fill="none"
                  stroke="#0A2540"
                  strokeOpacity="0.22"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />

                {/* Natural balanced human head & facial silhouette (~1 : 1.29 proportion) */}
                <path
                  d="M 85 118 C 85 60 124 34 170 34 C 216 34 255 60 255 118 C 255 148 252 178 242 204 C 230 234 202 256 170 256 C 138 256 110 234 98 204 C 88 178 85 148 85 118 Z"
                  fill="#FDF9F7"
                  stroke="#0A2540"
                  strokeOpacity="0.28"
                  strokeWidth="1.7"
                />

                {/* Natural hairline curve */}
                <path
                  d="M 90 116 C 98 76 130 60 170 60 C 210 60 242 76 250 116"
                  fill="none"
                  stroke="#E29A86"
                  strokeOpacity="0.65"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />

                {/* Proportional brow, eye, nose & lip guides */}
                <g stroke="#0A2540" strokeOpacity="0.34" strokeWidth="1.4" fill="none" strokeLinecap="round">
                  {/* Brows */}
                  <path d="M 114 136 Q 132 128 152 135" />
                  <path d="M 188 135 Q 208 128 226 136" />
                  {/* Eyes */}
                  <path d="M 117 152 Q 134 143 151 152 Q 134 160 117 152 Z" />
                  <path d="M 189 152 Q 206 143 223 152 Q 206 160 189 152 Z" />
                  <circle cx="134" cy="152" r="3.5" fill="#0A2540" fillOpacity="0.28" stroke="none" />
                  <circle cx="206" cy="152" r="3.5" fill="#0A2540" fillOpacity="0.28" stroke="none" />
                  {/* Nose */}
                  <path d="M 170 148 L 170 184 Q 161 192 170 194 Q 179 192 170 184" />
                  {/* Lips */}
                  <path d="M 146 216 Q 158 211 170 215 Q 182 211 194 216" />
                  <path d="M 150 218 Q 170 227 190 218" strokeOpacity="0.24" />
                </g>
              </svg>

              {/* 5 Accessible Hotspot Buttons (>= 44x44px hit target) */}
              {items.map((item, idx) => {
                const coords = HOTSPOT_COORDS[item.id];
                const isSelected = item.id === selectedId;
                return (
                  <button
                    key={item.id}
                    ref={(el) => {
                      buttonRefs.current[idx] = el;
                    }}
                    type="button"
                    aria-pressed={isSelected}
                    aria-controls="derm-concern-panel"
                    aria-label={t(item.titleKey)}
                    onClick={() => setSelectedId(item.id)}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    style={{
                      left: `${coords.leftPct}%`,
                      top: `${coords.topPct}%`,
                    }}
                    className="group absolute -translate-x-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0A2540]"
                  >
                    <span
                      className={`flex h-6 w-6 items-center justify-center rounded-full border-2 transition-[transform,background-color,border-color] duration-200 ${
                        isSelected
                          ? 'scale-110 border-[#0A2540] bg-[#E29A86] shadow-md'
                          : 'border-[#8E3E2E]/65 bg-[#FFFFFF]/90 group-hover:scale-110 group-hover:border-[#0A2540]'
                      }`}
                    >
                      <span
                        className={`h-2 w-2 rounded-full ${
                          isSelected ? 'bg-[#0A2540]' : 'bg-[#E29A86]'
                        }`}
                      />
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Compact Area Selector List (always reachable on touch & keyboard) */}
            <div className="flex flex-wrap justify-center gap-2">
              {items.map((item) => {
                const active = item.id === selectedId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedId(item.id)}
                    className={`min-h-[40px] rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? 'border-[#0A2540] bg-[#0A2540] text-[#F6F9FB]'
                        : 'border-[#0A2540]/15 bg-[#FFFFFF] text-[#0A2540]/80 hover:border-[#0A2540]/40'
                    }`}
                  >
                    {t(item.labelKey)}
                  </button>
                );
              })}
            </div>
          </RevealOnScroll>

          {/* Swapping Detail Panel */}
          <div className="lg:col-span-7">
            <div
              id="derm-concern-panel"
              role="region"
              aria-live="polite"
              key={activeItem.id}
              className="sana-panel-enter rounded-3xl border border-[#0A2540]/12 bg-[#FFFFFF] p-6 sm:p-8 lg:p-10 space-y-6"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#0A2540]/10 pb-4">
                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#0A2540]">
                  {t(activeItem.titleKey)}
                </h3>
                <span
                  className="h-2.5 w-10 rounded-full shrink-0"
                  style={{ backgroundColor: config.accent }}
                  aria-hidden="true"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <p
                    className="text-xs font-bold"
                    style={{ color: config.accentDeepText }}
                  >
                    {t(concerns.commonLabelKey)}
                  </p>
                  <p className="text-sm leading-relaxed text-[#0A2540]/82">
                    {t(activeItem.concernsKey)}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <p
                    className="text-xs font-bold"
                    style={{ color: config.accentDeepText }}
                  >
                    {t(concerns.explainLabelKey)}
                  </p>
                  <p className="text-sm leading-relaxed text-[#0A2540]/82">
                    {t(activeItem.explanationKey)}
                  </p>
                </div>
              </div>

              <div className="rounded-2xl bg-[#FBF0EC]/65 p-5 space-y-3">
                <p
                  className="text-xs font-bold"
                  style={{ color: config.accentDeepText }}
                >
                  {t(concerns.lookAtLabelKey)}
                </p>
                <ol className="space-y-2.5">
                  {activeItem.lookAtKeys.map((lookKey, idx) => (
                    <li
                      key={lookKey}
                      className="flex items-start gap-3 text-sm text-[#0A2540]/85"
                    >
                      <span
                        className="text-xs font-bold tabular-nums pt-0.5 shrink-0"
                        style={{ color: config.accentDeepText }}
                      >
                        0{idx + 1}
                      </span>
                      <span>{t(lookKey)}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#0A2540]/10 pt-5">
                <p className="text-xs sm:text-sm text-[#0A2540]/72">
                  {t(concerns.softCtaPromptKey)}
                </p>
                <a
                  href="#book"
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0A2540] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#F6F9FB] transition-colors hover:bg-[#133252]"
                >
                  <span>{t(concerns.softCtaButtonKey)}</span>
                  <ArrowIcon
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                    style={{ color: config.accent }}
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
