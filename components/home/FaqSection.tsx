'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { ChevronDown } from 'lucide-react';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { SplitReveal } from '@/components/motion/SplitReveal';

export function FaqSection() {
  const t = useTranslations('faq');
  const [openIndex, setOpenIndex] = useState<string | null>('0');
  const faqKeys = ['0', '1', '2', '3'] as const;

  const toggle = (key: string) => {
    setOpenIndex((prev) => (prev === key ? null : key));
  };

  return (
    <section className="bg-[#F6F9FB] border-t border-[#0A2540]/8 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4 space-y-3">
            <RevealOnScroll>
              <p className="text-xs sm:text-sm font-semibold text-[#158C9B]">
                {t('kicker')}
              </p>
            </RevealOnScroll>
            <SplitReveal
              as="h2"
              text={t('headline')}
              className="font-heading text-3xl font-bold tracking-tight text-[#0A2540] text-balance"
            />
          </div>

          <RevealOnScroll className="lg:col-span-8 divide-y divide-[#0A2540]/12 border-t border-b border-[#0A2540]/12">
            {faqKeys.map((key) => {
              const isOpen = openIndex === key;
              return (
                <div
                  key={key}
                  className={`py-1 transition-colors duration-200 ${
                    isOpen ? 'bg-[#EDF3F7]/55 -mx-3 px-3 rounded-lg' : ''
                  }`}
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggle(key)}
                    className="flex min-h-[56px] w-full items-center justify-between gap-4 py-4 text-start font-heading text-base sm:text-lg font-semibold text-[#0A2540] transition-colors duration-150 hover:text-[#158C9B]"
                  >
                    <span>{t(`items.${key}.question`)}</span>
                    <span
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200 ${
                        isOpen
                          ? 'border-[#2EC4D6] bg-[#2EC4D6]/15 text-[#0A2540]'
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
                    className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div
                        className={`pb-5 pe-10 text-sm sm:text-base leading-relaxed text-[#0A2540]/75 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          isOpen
                            ? 'opacity-100 translate-y-0'
                            : 'opacity-0 -translate-y-1.5'
                        }`}
                      >
                        {t(`items.${key}.answer`)}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
