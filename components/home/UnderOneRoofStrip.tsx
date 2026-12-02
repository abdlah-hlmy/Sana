import React from 'react';
import { getTranslations } from 'next-intl/server';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { SplitReveal } from '@/components/motion/SplitReveal';
import { Stagger } from '@/components/motion/Stagger';
import { Counter } from '@/components/motion/Counter';

interface UnderOneRoofStripProps {
  locale: string;
}

export async function UnderOneRoofStrip({ locale }: UnderOneRoofStripProps) {
  const t = await getTranslations({ locale, namespace: 'underOneRoof' });
  const pillarKeys = ['0', '1', '2'] as const;

  return (
    <section className="bg-[#0A2540] text-[#F6F9FB]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 md:py-20 space-y-10 md:space-y-12">
        <div className="max-w-3xl space-y-3 pb-8 border-b border-[#F6F9FB]/14">
          <RevealOnScroll>
            <p className="text-xs sm:text-sm font-medium text-[#2EC4D6]">
              {t('kicker')}
            </p>
          </RevealOnScroll>
          <SplitReveal
            as="h2"
            text={t('headline')}
            className="font-heading text-2xl sm:text-4xl font-bold tracking-tight text-balance"
          />
          <RevealOnScroll delay={0.08}>
            <p className="text-sm sm:text-base leading-relaxed text-[#F6F9FB]/78 max-w-2xl">
              {t('lead')}
            </p>
          </RevealOnScroll>
        </div>

        <Stagger className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x md:rtl:divide-x-reverse divide-[#F6F9FB]/14">
          {pillarKeys.map((key, idx) => (
            <div
              key={key}
              data-stagger-item
              className="py-6 md:py-0 md:px-7 first:pt-0 first:md:ps-0 last:pb-0 last:md:pe-0 space-y-3"
            >
              <div className="font-heading text-2xl sm:text-3xl font-bold text-[#2EC4D6]">
                <Counter target={idx + 1} padZero={2} duration={0.85} />
              </div>
              <h3 className="font-heading text-lg font-semibold text-[#F6F9FB]">
                {t(`pillars.${key}.title`)}
              </h3>
              <p className="text-sm leading-relaxed text-[#F6F9FB]/75">
                {t(`pillars.${key}.text`)}
              </p>
            </div>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
