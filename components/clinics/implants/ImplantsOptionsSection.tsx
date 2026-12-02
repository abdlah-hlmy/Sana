'use client';

import React, { useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import { ChevronDown } from 'lucide-react';
import type { ClinicPageConfig } from '@/data/clinics/types';
import { implantsExtraConfig } from '@/data/clinics/implants';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { SplitReveal } from '@/components/motion/SplitReveal';

interface ImplantsOptionsSectionProps {
  config: ClinicPageConfig;
}

type ColumnId = 'single' | 'bridge' | 'arch' | 'denture';

export function ImplantsOptionsSection({ config }: ImplantsOptionsSectionProps) {
  const t = useTranslations();
  const { options } = implantsExtraConfig;

  const [activeCol, setActiveCol] = useState<ColumnId | null>(null);
  const [mobileIdx, setMobileIdx] = useState(0);
  const [openPrepId, setOpenPrepId] = useState<string | null>(
    options.prep.items[0]?.id ?? 'prep-0'
  );
  const carouselRef = useRef<HTMLDivElement>(null);

  const handleMobileScroll = () => {
    const el = carouselRef.current;
    if (!el || el.clientWidth === 0) return;
    const rawIdx = Math.round(Math.abs(el.scrollLeft) / el.clientWidth);
    const bounded = Math.max(0, Math.min(options.columns.length - 1, rawIdx));
    if (bounded !== mobileIdx) setMobileIdx(bounded);
  };

  const scrollToCard = (idx: number) => {
    const el = carouselRef.current;
    if (!el) return;
    const child = el.children[idx] as HTMLElement | undefined;
    if (child) {
      child.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' });
    }
    setMobileIdx(idx);
  };

  return (
    <section
      id="options"
      className="relative z-20 shrink-0 scroll-mt-28 md:scroll-mt-32 bg-[#F6F9FB] border-b border-[#0A2540]/8 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-3 max-w-2xl">
          <RevealOnScroll>
            <p
              className="text-xs sm:text-sm font-semibold"
              style={{ color: config.accentDeepText }}
            >
              {t(options.kickerKey)}
            </p>
          </RevealOnScroll>
          <SplitReveal
            as="h2"
            text={t(options.headlineKey)}
            className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A2540] text-balance"
          />
          <RevealOnScroll delay={0.08}>
            <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/75">
              {t(options.subtitleKey)}
            </p>
          </RevealOnScroll>
        </div>

        {/* Desktop Accessible Sticky-First-Column Comparison Table */}
        <RevealOnScroll className="hidden md:block">
          <div className="overflow-x-auto rounded-2xl border border-[#0A2540]/12 bg-[#FFFFFF] shadow-[0_20px_50px_-28px_rgba(10,37,64,0.14)]">
            <table className="w-full min-w-[740px] border-collapse text-start">
              <thead>
                <tr className="border-b border-[#0A2540]/12 bg-[#EAF1FA]/55">
                  <th
                    scope="col"
                    className="sticky start-0 z-10 w-[20%] bg-[#EAF1FA] px-5 py-4 text-start text-xs font-bold uppercase tracking-wide text-[#2B5282]"
                  >
                    {t(options.columnsHeaderKey)}
                  </th>
                  {options.columns.map((col) => {
                    const isFocused = activeCol === col.id;
                    const isDimmed = activeCol !== null && activeCol !== col.id;
                    return (
                      <th
                        key={col.id}
                        scope="col"
                        className={`w-[20%] px-5 py-4 text-start transition-opacity duration-200 ${
                          isDimmed ? 'opacity-45' : 'opacity-100'
                        }`}
                      >
                        <button
                          type="button"
                          onMouseEnter={() => setActiveCol(col.id)}
                          onMouseLeave={() => setActiveCol(null)}
                          onFocus={() => setActiveCol(col.id)}
                          onBlur={() => setActiveCol(null)}
                          onClick={() =>
                            setActiveCol((prev) => (prev === col.id ? null : col.id))
                          }
                          aria-pressed={isFocused}
                          className={`text-start font-heading text-sm lg:text-base font-bold transition-colors ${
                            isFocused
                              ? 'text-[#2B5282]'
                              : 'text-[#0A2540] hover:text-[#2B5282]'
                          }`}
                        >
                          {t(col.labelKey)}
                        </button>
                      </th>
                    );
                  })}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#0A2540]/10">
                {options.rows.map((row) => (
                  <tr key={row.id}>
                    <th
                      scope="row"
                      className="sticky start-0 z-10 bg-[#FFFFFF] px-5 py-4 text-start text-xs sm:text-sm font-bold text-[#0A2540] align-top border-e border-[#0A2540]/8"
                    >
                      {t(row.labelKey)}
                    </th>
                    {options.columns.map((col) => {
                      const isDimmed = activeCol !== null && activeCol !== col.id;
                      const isSelected = activeCol === col.id;
                      return (
                        <td
                          key={col.id}
                          onMouseEnter={() => setActiveCol(col.id)}
                          onMouseLeave={() => setActiveCol(null)}
                          onClick={() =>
                            setActiveCol((prev) => (prev === col.id ? null : col.id))
                          }
                          className={`px-5 py-4 text-xs sm:text-sm leading-relaxed text-[#0A2540]/80 align-top transition-opacity duration-200 cursor-pointer ${
                            isDimmed ? 'opacity-40' : 'opacity-100'
                          } ${isSelected ? 'bg-[#EAF1FA]/35' : ''}`}
                        >
                          {t(row.values[col.id])}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </RevealOnScroll>

        {/* Mobile Swipeable Snap Cards */}
        <div className="md:hidden space-y-4">
          <div
            ref={carouselRef}
            onScroll={handleMobileScroll}
            className="sana-no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
          >
            {options.columns.map((col) => (
              <article
                key={col.id}
                className="w-[88%] shrink-0 snap-start rounded-2xl border border-[#0A2540]/12 bg-[#FFFFFF] p-5 space-y-4 shadow-sm"
              >
                <h3 className="font-heading text-lg font-bold text-[#0A2540] border-b border-[#0A2540]/10 pb-3">
                  {t(col.labelKey)}
                </h3>
                <dl className="space-y-3">
                  {options.rows.map((row) => (
                    <div key={row.id} className="space-y-1">
                      <dt className="text-xs font-bold text-[#2B5282]">
                        {t(row.labelKey)}
                      </dt>
                      <dd className="text-xs leading-relaxed text-[#0A2540]/80">
                        {t(row.values[col.id])}
                      </dd>
                    </div>
                  ))}
                </dl>
              </article>
            ))}
          </div>

          <div className="flex items-center justify-center gap-2">
            {options.columns.map((col, idx) => (
              <button
                key={col.id}
                type="button"
                aria-label={t(col.labelKey)}
                aria-current={idx === mobileIdx ? 'true' : undefined}
                onClick={() => scrollToCard(idx)}
                className={`h-2.5 rounded-full transition-all duration-200 ${
                  idx === mobileIdx ? 'w-7 bg-[#2B5282]' : 'w-2.5 bg-[#0A2540]/20'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Separate Slim Preparation Procedures Block */}
        <RevealOnScroll className="rounded-2xl border border-[#0A2540]/12 bg-[#FFFFFF] p-6 sm:p-8 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-[#0A2540]/10 pb-4">
            <div className="space-y-1">
              <p
                className="text-xs font-semibold"
                style={{ color: config.accentDeepText }}
              >
                {t(options.prep.kickerKey)}
              </p>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0A2540]">
                {t(options.prep.headlineKey)}
              </h3>
            </div>
            <p className="text-xs font-medium text-[#2B5282]">
              {t(options.prep.noteKey)}
            </p>
          </div>

          <div className="divide-y divide-[#0A2540]/10">
            {options.prep.items.map((item) => {
              const isOpen = openPrepId === item.id;
              return (
                <div key={item.id} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() =>
                      setOpenPrepId((prev) => (prev === item.id ? null : item.id))
                    }
                    className="flex min-h-[50px] w-full items-center justify-between gap-4 py-3 text-start font-heading text-sm sm:text-base font-semibold text-[#0A2540] hover:text-[#2B5282] transition-colors"
                  >
                    <span>{t(item.titleKey)}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-[#2B5282] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows] duration-250 ease-out ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pb-4 pe-6 text-xs sm:text-sm leading-relaxed text-[#0A2540]/78">
                        {t(item.bodyKey)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
