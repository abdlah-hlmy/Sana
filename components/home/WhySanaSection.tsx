import React from 'react';
import { getTranslations } from 'next-intl/server';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { SplitReveal } from '@/components/motion/SplitReveal';
import { Stagger } from '@/components/motion/Stagger';
import { Counter } from '@/components/motion/Counter';

interface WhySanaSectionProps {
  locale: string;
}

export async function WhySanaSection({ locale }: WhySanaSectionProps) {
  const t = await getTranslations({ locale, namespace: 'whySana' });
  const itemKeys = ['0', '1', '2', '3'] as const;

  return (
    <section className="bg-[#DFF4F1]/65 border-y border-[#0A2540]/8 py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end pb-8 border-b border-[#0A2540]/12">
          <div className="lg:col-span-6 space-y-3">
            <RevealOnScroll>
              <p className="text-xs sm:text-sm font-semibold text-[#158C9B]">
                {t('kicker')}
              </p>
            </RevealOnScroll>
            <SplitReveal
              as="h2"
              text={t('headline')}
              className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A2540] text-balance"
            />
          </div>

          <RevealOnScroll delay={0.08} className="lg:col-span-6">
            <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/78 max-w-xl">
              {t('lead')}
            </p>
          </RevealOnScroll>
        </div>

        <Stagger className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-8">
          {itemKeys.map((key, idx) => (
            <div
              key={key}
              data-stagger-item
              className="pb-6 border-b border-[#0A2540]/12 flex items-start gap-5"
            >
              <span className="pt-0.5 text-lg font-bold text-[#158C9B] shrink-0">
                <Counter target={idx + 1} padZero={2} duration={0.8} />
              </span>
              <div className="space-y-1.5">
                <h3 className="font-heading text-lg sm:text-xl font-bold text-[#0A2540]">
                  {t(`items.${key}.title`)}
                </h3>
                <p className="text-sm leading-relaxed text-[#0A2540]/75">
                  {t(`items.${key}.description`)}
                </p>
              </div>
            </div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
