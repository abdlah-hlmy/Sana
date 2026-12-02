'use client';

import React from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { SplitReveal } from '@/components/motion/SplitReveal';
import { ParallaxLayer } from '@/components/motion/ParallaxLayer';

interface StatItem {
  val: string;
  label: string;
}

interface AboutHeroProps {
  stats: StatItem[];
}

export function AboutHero({ stats }: AboutHeroProps) {
  const t = useTranslations('about');
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section className="relative overflow-hidden bg-[#0A2540] text-[#F6F9FB] border-b border-[#F6F9FB]/10">
      {/* Subtle geometric sunbeam hairlines behind dark gallery canvas */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 start-[-8%] h-[520px] w-[520px] opacity-45"
      >
        <svg viewBox="0 0 500 500" fill="none" className="h-full w-full">
          <circle
            cx="250"
            cy="250"
            r="180"
            stroke="#2EC4D6"
            strokeOpacity="0.16"
            strokeWidth="1"
          />
          <circle
            cx="250"
            cy="250"
            r="112"
            stroke="#F6F9FB"
            strokeOpacity="0.08"
            strokeWidth="1"
          />
          <line
            x1="60"
            y1="440"
            x2="440"
            y2="60"
            stroke="#2EC4D6"
            strokeOpacity="0.14"
            strokeWidth="1"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-12 pb-12 md:pt-20 md:pb-16 lg:pt-24 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Editorial Copy & Meaning Column */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <p className="text-xs sm:text-sm font-medium text-[#2EC4D6] tracking-wide">
                {t('kicker')}
              </p>

              <SplitReveal
                as="h1"
                immediate
                text={t('headline')}
                className="font-heading font-bold tracking-tight text-[#F6F9FB] text-balance leading-[1.15]"
                style={{ fontSize: 'clamp(2.15rem, 4.1vw, 3.6rem)' }}
              />

              {/* Linguistic Origin & Philosophy Plaque */}
              <div className="rounded-2xl border border-[#F6F9FB]/14 bg-[#133252]/65 p-6 sm:p-7 space-y-3.5 max-w-2xl">
                <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
                  <span className="font-heading font-bold text-[#2EC4D6]">
                    {t('etymologyWord')}
                  </span>
                  <span aria-hidden="true" className="text-[#F6F9FB]/35">
                    ·
                  </span>
                  <span className="font-medium text-[#F6F9FB]/88">
                    {t('etymologyMeaning')}
                  </span>
                </div>

                <p className="text-sm sm:text-base leading-[1.72] text-[#F6F9FB]/82">
                  {t('intro')}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact#book"
                className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#2EC4D6] px-6 py-3 text-sm sm:text-base font-semibold text-[#0A2540] transition-[background-color,transform] duration-150 hover:bg-[#52D2E1] active:scale-[0.98] whitespace-nowrap shrink-0"
              >
                <span>{t('bookCta')}</span>
                <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </Link>

              <a
                href="#standards"
                className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-[#F6F9FB]/22 px-6 py-3 text-sm sm:text-base font-semibold text-[#F6F9FB] transition-[background-color,border-color,transform] duration-150 hover:border-[#F6F9FB]/45 hover:bg-[#F6F9FB]/10 active:scale-[0.98] whitespace-nowrap shrink-0"
              >
                {t('standardsCta')}
              </a>
            </div>
          </div>

          {/* Sculpted Daylight & Architectural Stillness Frame */}
          <div className="lg:col-span-5 flex items-stretch">
            <div className="relative w-full aspect-[4/3] lg:aspect-[3/4] lg:h-full overflow-hidden rounded-2xl border border-[#F6F9FB]/16 bg-[#133252]">
              <ParallaxLayer
                speed={6}
                start="top top"
                end="bottom top"
                className="relative h-[112%] w-full -top-[6%]"
              >
                <Image
                  src="/images/sana-about-radiance.jpg"
                  alt={t('imageAlt')}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </ParallaxLayer>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-[#0A2540]/92 via-[#0A2540]/45 to-transparent"
              />

              <div className="absolute bottom-5 inset-x-5 z-10 space-y-1.5">
                <p className="text-[11px] font-medium text-[#2EC4D6] tracking-wide">
                  {t('visualCoordinate')}
                </p>
                <p className="text-xs sm:text-sm leading-snug text-[#F6F9FB]/92">
                  {t('architectureCaption')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Quantitative Hallmarks Band */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-[#F6F9FB]/12 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8">
          {stats.map((stat, idx) => (
            <div key={idx} className="space-y-1.5">
              <span className="font-heading text-2xl sm:text-4xl font-bold tabular-nums text-[#2EC4D6]">
                {stat.val}
              </span>
              <p className="text-xs sm:text-sm text-[#F6F9FB]/74 leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
