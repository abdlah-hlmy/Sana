import React from 'react';
import { getTranslations } from 'next-intl/server';
import { ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { SplitReveal } from '@/components/motion/SplitReveal';

interface FinalCtaSectionProps {
  locale: string;
}

export async function FinalCtaSection({ locale }: FinalCtaSectionProps) {
  const t = await getTranslations({ locale, namespace: 'finalCta' });
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section className="bg-[#0A2540] text-[#F6F9FB] py-16 md:py-22 border-t border-[#F6F9FB]/10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll>
          <div className="relative overflow-hidden rounded-2xl border border-[#F6F9FB]/14 bg-[#133252] p-8 sm:p-12 lg:p-14">
            {/* Very slow rotating geometric Sana spark in background */}
            <svg
              className="pointer-events-none absolute -top-16 end-[-40px] h-72 w-72 opacity-20 sana-slow-spin"
              viewBox="0 0 240 240"
              fill="none"
              aria-hidden="true"
            >
              <circle
                cx="120"
                cy="120"
                r="102"
                stroke="#2EC4D6"
                strokeOpacity="0.45"
                strokeWidth="1"
                strokeDasharray="6 8"
              />
              <path
                d="M120 20 C 123 86 154 117 220 120 C 154 123 123 154 120 220 C 117 154 86 123 20 120 C 86 117 117 86 120 20 Z"
                stroke="#2EC4D6"
                strokeWidth="1.25"
              />
            </svg>

            <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="space-y-3 max-w-xl">
                <p className="text-xs sm:text-sm font-semibold text-[#2EC4D6]">
                  {t('kicker')}
                </p>
                <SplitReveal
                  as="h2"
                  text={t('headline')}
                  className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-balance"
                />
                <p className="text-sm sm:text-base leading-relaxed text-[#F6F9FB]/80">
                  {t('subheadline')}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3.5 shrink-0">
                <Link
                  href="/contact#book"
                  className="group relative overflow-hidden inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-[#2EC4D6] px-6 py-3 text-sm sm:text-base font-semibold text-[#0A2540] transition-[opacity,transform] duration-150 hover:opacity-95 active:scale-[0.98] whitespace-nowrap"
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 start-0 w-1/3 bg-gradient-to-r from-transparent via-white/45 to-transparent sana-shine-sweep"
                  />
                  <span className="relative z-10">{t('primary')}</span>
                  <ArrowIcon className="relative z-10 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </Link>

                <a
                  href="https://wa.me/966500000000"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-lg border border-[#F6F9FB]/22 px-6 py-3 text-sm sm:text-base font-semibold text-[#F6F9FB] transition-[background-color,transform] duration-150 hover:bg-[#F6F9FB]/10 active:scale-[0.98] whitespace-nowrap"
                >
                  <MessageCircle className="h-4 w-4 text-[#2EC4D6]" />
                  <span>{t('secondary')}</span>
                </a>
              </div>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
