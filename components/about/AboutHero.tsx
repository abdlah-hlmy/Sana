'use client';

import React from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { LogoMark } from '@/components/brand/LogoMark';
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

  const highlightKeys = ['0', '1', '2'] as const;

  return (
    <section className="relative overflow-hidden bg-[#0A2540] text-[#F6F9FB] border-b border-[#F6F9FB]/10">
      {/* Subtle radial radiance + architectural circles (GPU-lightweight) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 start-[-10%] h-[520px] w-[520px] opacity-60"
        style={{
          background:
            'radial-gradient(circle at 45% 45%, rgba(46, 196, 214, 0.16) 0%, rgba(21, 140, 155, 0.08) 42%, transparent 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 start-[-8%] h-[520px] w-[520px] opacity-40"
      >
        <svg viewBox="0 0 500 500" fill="none" className="h-full w-full">
          <circle
            cx="250"
            cy="250"
            r="185"
            stroke="#2EC4D6"
            strokeOpacity="0.18"
            strokeWidth="1"
            strokeDasharray="4 8"
          />
          <circle
            cx="250"
            cy="250"
            r="118"
            stroke="#F6F9FB"
            strokeOpacity="0.1"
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

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-10 pb-12 md:pt-18 md:pb-16 lg:pt-22 lg:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Editorial Copy & Clinical Identity Column */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#2EC4D6]/25 bg-[#133252]/80 px-3.5 py-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#2EC4D6]" />
                <p className="text-xs sm:text-sm font-medium text-[#DFF4F1] tracking-wide">
                  {t('kicker')}
                </p>
              </div>

              <SplitReveal
                as="h1"
                immediate
                text={t('headline')}
                className="font-heading font-bold tracking-tight text-[#F6F9FB] text-balance leading-[1.15]"
                style={{ fontSize: 'clamp(2.15rem, 4.1vw, 3.6rem)' }}
              />

              {/* Story & Meaning Plaque */}
              <div className="rounded-2xl border border-[#F6F9FB]/14 bg-gradient-to-br from-[#133252]/85 to-[#0F2B48]/90 p-5 sm:p-7 space-y-4 max-w-2xl shadow-[0_20px_48px_-28px_rgba(0,0,0,0.45)]">
                <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-[#2EC4D6]/15 px-2.5 py-1 font-heading font-bold text-[#2EC4D6] border border-[#2EC4D6]/25">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>{t('etymologyWord')}</span>
                  </span>
                  <span className="font-medium text-[#F6F9FB]/90">
                    {t('etymologyMeaning')}
                  </span>
                </div>

                <p className="text-sm sm:text-base leading-[1.78] text-[#F6F9FB]/84">
                  {t('intro')}
                </p>

                <div className="pt-2 border-t border-[#F6F9FB]/10 flex flex-wrap gap-x-5 gap-y-2">
                  {highlightKeys.map((key) => (
                    <div
                      key={key}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#DFF4F1]/90"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 text-[#2EC4D6] shrink-0" />
                      <span>{t(`heroHighlights.${key}`)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3.5">
              <Link
                href="/contact#book"
                className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#2EC4D6] px-6 py-3 text-sm sm:text-base font-semibold text-[#0A2540] transition-[background-color,transform] duration-150 hover:bg-[#52D2E1] active:scale-[0.98] whitespace-nowrap shrink-0 shadow-[0_12px_28px_-12px_rgba(46,196,214,0.55)]"
              >
                <span>{t('bookCta')}</span>
                <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
              </Link>

              <a
                href="#standards"
                className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-[#F6F9FB]/22 bg-[#133252]/40 px-6 py-3 text-sm sm:text-base font-semibold text-[#F6F9FB] transition-[background-color,border-color,transform] duration-150 hover:border-[#F6F9FB]/45 hover:bg-[#F6F9FB]/10 active:scale-[0.98] whitespace-nowrap shrink-0"
              >
                {t('standardsCta')}
              </a>
            </div>
          </div>

          {/* Sculpted Daylight & Sanctuary Frame */}
          <div className="lg:col-span-5 flex items-stretch">
            <div className="relative w-full aspect-[4/3] lg:aspect-[3/4] lg:h-full overflow-hidden rounded-3xl border border-[#F6F9FB]/16 bg-[#133252] shadow-[0_28px_60px_-24px_rgba(0,0,0,0.5)]">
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

              {/* Top-start subtle brand seal */}
              <div className="absolute top-4 start-4 z-10 inline-flex items-center gap-2 rounded-full border border-white/15 bg-[#0A2540]/88 px-3 py-1.5 text-[11px] font-semibold text-[#F6F9FB]">
                <LogoMark
                  size={18}
                  variant="reversed"
                  aria-hidden="true"
                  className="text-[#F6F9FB]"
                />
                <span>{t('visualCoordinate')}</span>
              </div>

              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#0A2540]/95 via-[#0A2540]/55 to-transparent"
              />

              <div className="absolute bottom-4 inset-x-4 z-10 rounded-2xl border border-white/12 bg-[#0A2540]/88 md:bg-[#0A2540]/80 md:backdrop-blur-md p-4 space-y-1">
                <p className="text-[11px] font-semibold text-[#2EC4D6] tracking-wide">
                  {t('visualCoordinate')}
                </p>
                <p className="text-xs sm:text-sm leading-relaxed text-[#F6F9FB]/94">
                  {t('architectureCaption')}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 4 Quantitative Hallmarks Band */}
        <div className="mt-12 lg:mt-16 pt-8 border-t border-[#F6F9FB]/12 grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-0 md:divide-x md:rtl:divide-x-reverse md:divide-[#F6F9FB]/12">
          {stats.map((stat, idx) => (
            <div
              key={idx}
              className="space-y-1.5 md:px-6 first:md:ps-0 last:md:pe-0"
            >
              <span className="block font-heading text-2xl sm:text-4xl font-bold tabular-nums text-[#2EC4D6]">
                {stat.val}
              </span>
              <p className="text-xs sm:text-sm text-[#F6F9FB]/78 leading-snug">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
