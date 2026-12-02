import React from 'react';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { ClinicPageConfig } from '@/data/clinics/types';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { SplitReveal } from '@/components/motion/SplitReveal';

interface ImplantsDoctorSectionProps {
  config: ClinicPageConfig;
  locale: string;
}

export async function ImplantsDoctorSection({
  config,
  locale,
}: ImplantsDoctorSectionProps) {
  const t = await getTranslations({ locale });
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="doctor"
      className="relative z-20 shrink-0 bg-[#FFFFFF] border-b border-[#0A2540]/8 pt-20 pb-16 md:pt-28 md:pb-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-2xl space-y-2.5">
          <RevealOnScroll>
            <p
              className="text-xs sm:text-sm font-semibold"
              style={{ color: config.accentDeepText }}
            >
              {t(config.doctor.kickerKey)}
            </p>
          </RevealOnScroll>
          <SplitReveal
            as="h2"
            text={t(config.doctor.headlineKey)}
            className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A2540] text-balance"
          />
        </div>
      </div>

      {/* Full-Width Slim Ribbon with Overlapping Circular Avatar */}
      <RevealOnScroll delay={0.08} className="mt-14">
        <div className="border-y border-[#8DB4E2]/45 bg-[#EAF1FA]/50">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Start Side: Overlapping Circular Avatar + Doctor Identity */}
              <div className="lg:col-span-5 flex flex-col sm:flex-row lg:flex-row items-start sm:items-center gap-5">
                <div className="-mt-14 sm:-mt-16 relative h-28 w-28 sm:h-32 sm:w-32 shrink-0 overflow-hidden rounded-full border-4 border-[#FFFFFF] bg-[#EAF1FA] shadow-[0_18px_38px_-16px_rgba(10,37,64,0.35)]">
                  <Image
                    src={config.doctor.avatarSrc ?? '/images/doctor-implants.jpg'}
                    alt={t(config.doctor.nameKey)}
                    fill
                    sizes="128px"
                    className="object-cover object-top scale-[1.04]"
                  />
                </div>

                <div className="space-y-1.5 min-w-0">
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-[#0A2540]">
                    {t(config.doctor.nameKey)}
                  </h3>
                  <p className="text-xs sm:text-sm font-medium text-[#0A2540]/75">
                    {t(config.doctor.roleKey)}
                  </p>
                </div>
              </div>

              {/* Opposite Side: Large Intro Quote + Bio */}
              <div className="lg:col-span-7 space-y-3 border-t lg:border-t-0 lg:border-s border-[#0A2540]/10 pt-5 lg:pt-0 lg:ps-8">
                <blockquote className="font-heading text-lg sm:text-xl lg:text-2xl font-bold leading-snug text-[#0A2540] text-balance">
                  {t(config.doctor.quoteKey)}
                </blockquote>
                <p className="text-xs sm:text-sm leading-relaxed text-[#0A2540]/75">
                  {t(config.doctor.bioKey)}
                </p>
              </div>
            </div>

            {/* Horizontal Plain-Text Focus Areas Separated by Thin Lines + Soft CTA */}
            <div className="mt-8 border-t border-[#0A2540]/12 pt-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 divide-y sm:divide-y-0 sm:divide-x rtl:sm:divide-x-reverse divide-[#0A2540]/14 flex-1">
                {config.doctor.credentialsKeys.map((cKey) => (
                  <li
                    key={cKey}
                    className="pt-3 sm:pt-0 sm:px-5 first:pt-0 first:sm:ps-0 text-xs sm:text-sm font-medium text-[#0A2540]/85"
                  >
                    {t(cKey)}
                  </li>
                ))}
              </ul>

              <a
                href="#book"
                className="group inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#0A2540] px-5 py-2.5 text-sm font-semibold text-[#F6F9FB] transition-colors hover:bg-[#133252] whitespace-nowrap"
              >
                <span>{t(config.doctor.ctaKey)}</span>
                <ArrowIcon
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                  style={{ color: config.accent }}
                />
              </a>
            </div>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
}
