import React from 'react';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { SplitReveal } from '@/components/motion/SplitReveal';
import { Stagger } from '@/components/motion/Stagger';
import { TestimonialsCarousel } from './TestimonialsCarousel';

const TEAM_AVATARS: Record<'0' | '1' | '2' | '3', string> = {
  '0': '/images/doctor-dentistry.jpg',
  '1': '/images/doctor-implants.jpg',
  '2': '/images/doctor-braces.jpg',
  '3': '/images/doctor-dermatology.jpg',
};

interface TeamAndStoriesSectionProps {
  locale: string;
}

export async function TeamAndStoriesSection({
  locale,
}: TeamAndStoriesSectionProps) {
  const t = await getTranslations({ locale });
  const memberKeys = ['0', '1', '2', '3'] as const;

  return (
    <section className="bg-[#F6F9FB] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Team Specialists */}
        <div className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2.5 max-w-2xl">
              <RevealOnScroll>
                <p className="text-xs sm:text-sm font-semibold text-[#158C9B]">
                  {t('team.kicker')}
                </p>
              </RevealOnScroll>
              <SplitReveal
                as="h2"
                text={t('team.headline')}
                className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A2540] text-balance"
              />
            </div>
            <RevealOnScroll delay={0.08}>
              <p className="text-xs text-[#0A2540]/60 max-w-sm">{t('team.note')}</p>
            </RevealOnScroll>
          </div>

          <Stagger className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {memberKeys.map((key) => (
              <article
                key={key}
                data-stagger-item
                tabIndex={0}
                className="h-full rounded-2xl border border-[#0A2540]/10 bg-[#EDF3F7]/55 p-6 flex flex-col justify-between gap-5 transition-[transform,border-color,background-color] duration-200 hover:-translate-y-1 hover:border-[#0A2540]/22 hover:bg-[#EDF3F7]/90 focus-visible:-translate-y-1 active:scale-[0.99]"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#0A2540]/14 bg-[#FFFFFF] shadow-sm">
                      <Image
                        src={TEAM_AVATARS[key]}
                        alt={t(`team.members.${key}.name`)}
                        fill
                        sizes="56px"
                        className="object-cover object-top scale-105"
                      />
                    </div>

                    <span className="text-xs font-medium text-[#158C9B]">
                      {t(`team.members.${key}.department`)}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-heading text-base font-bold text-[#0A2540]">
                      {t(`team.members.${key}.name`)}
                    </h3>
                    <p className="text-xs font-medium text-[#0A2540]/70">
                      {t(`team.members.${key}.role`)}
                    </p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm leading-relaxed text-[#0A2540]/70 pt-3 border-t border-[#0A2540]/8">
                  {t(`team.members.${key}.bio`)}
                </p>
              </article>
            ))}
          </Stagger>
        </div>

        {/* Patient Impressions Horizontal Carousel */}
        <RevealOnScroll>
          <TestimonialsCarousel />
        </RevealOnScroll>
      </div>
    </section>
  );
}
