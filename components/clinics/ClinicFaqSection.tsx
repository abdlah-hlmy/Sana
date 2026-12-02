'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { ChevronDown } from 'lucide-react';
import type { ClinicPageConfig } from '@/data/clinics/types';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { SplitReveal } from '@/components/motion/SplitReveal';

interface ClinicFaqSectionProps {
  config: ClinicPageConfig;
}

export function ClinicFaqSection({ config }: ClinicFaqSectionProps) {
  const t = useTranslations();
  const items = config.faq.items;
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? '0');

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="scroll-mt-28 md:scroll-mt-32 bg-[#EDF3F7]/55 border-b border-[#0A2540]/8 py-16 md:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-3 text-start sm:text-center max-w-2xl sm:mx-auto">
          <RevealOnScroll>
            <p
              className="text-xs sm:text-sm font-semibold"
              style={{ color: config.accentDeepText }}
            >
              {t(config.faq.kickerKey)}
            </p>
          </RevealOnScroll>
          <SplitReveal
            as="h2"
            text={t(config.faq.headlineKey)}
            className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A2540] text-balance"
          />
          <RevealOnScroll delay={0.08}>
            <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/75">
              {t(config.faq.subtitleKey)}
            </p>
          </RevealOnScroll>
        </div>

        <RevealOnScroll className="rounded-2xl border border-[#0A2540]/10 bg-[#F6F9FB] divide-y divide-[#0A2540]/10 px-4 sm:px-8 py-2">
          {items.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `clinic-faq-panel-${item.id}`;
            return (
              <div key={item.id} className="py-1">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggle(item.id)}
                  className="flex min-h-[58px] w-full items-center justify-between gap-4 py-4 text-start font-heading text-base sm:text-lg font-semibold text-[#0A2540] transition-colors duration-150 hover:text-[#0A2540]/75"
                >
                  <span>{t(item.questionKey)}</span>
                  <span
                    style={
                      isOpen
                        ? {
                            borderColor: config.accent,
                            backgroundColor: config.accentSoft,
                          }
                        : undefined
                    }
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200 ${
                      isOpen
                        ? 'text-[#0A2540]'
                        : 'border-[#0A2540]/12 text-[#0A2540]'
                    }`}
                  >
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                    />
                  </span>
                </button>

                <div
                  id={panelId}
                  className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div
                      className={`pb-5 pe-8 text-sm sm:text-base leading-relaxed text-[#0A2540]/78 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen
                          ? 'opacity-100 translate-y-0'
                          : 'opacity-0 -translate-y-1.5'
                      }`}
                    >
                      {t(item.answerKey)}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </RevealOnScroll>
      </div>
    </section>
  );
}
