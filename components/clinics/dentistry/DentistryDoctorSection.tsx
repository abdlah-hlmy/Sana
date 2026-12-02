import React from 'react';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { ClinicPageConfig } from '@/data/clinics/types';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { SplitReveal } from '@/components/motion/SplitReveal';

interface DentistryDoctorSectionProps {
  config: ClinicPageConfig;
  locale: string;
}

export async function DentistryDoctorSection({
  config,
  locale,
}: DentistryDoctorSectionProps) {
  const t = await getTranslations({ locale });
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="doctor"
      className="relative z-20 shrink-0 bg-[#FFFFFF] border-b border-[#0A2540]/8 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Top Editorial Intro + Quote */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end border-b border-[#0A2540]/12 pb-10">
          <div className="lg:col-span-5 space-y-3">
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

          <RevealOnScroll delay={0.08} className="lg:col-span-7">
            <blockquote className="font-heading text-lg sm:text-2xl font-medium leading-relaxed text-[#0A2540]">
              {t(config.doctor.quoteKey)}
            </blockquote>
          </RevealOnScroll>
        </div>

        {/* Bottom Split: Specialist Portrait Medallion + Hairline Credentials Table */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <RevealOnScroll direction="start" className="lg:col-span-4 flex flex-col items-center lg:items-start">
            <div className="relative w-full max-w-[280px] aspect-square rounded-full border-2 border-[#2BB8C9]/35 bg-[#E1F6F8] shadow-[0_24px_50px_-24px_rgba(10,37,64,0.2)] overflow-hidden">
              <Image
                src={config.doctor.avatarSrc ?? '/images/doctor-dentistry.jpg'}
                alt={t(config.doctor.nameKey)}
                fill
                sizes="280px"
                className="object-cover object-top scale-[1.03]"
              />
            </div>
          </RevealOnScroll>

          <RevealOnScroll delay={0.08} className="lg:col-span-8 space-y-6">
            <div className="space-y-1.5">
              <h3 className="font-heading text-2xl font-bold text-[#0A2540]">
                {t(config.doctor.nameKey)}
              </h3>
              <p
                className="text-sm font-semibold"
                style={{ color: config.accentDeepText }}
              >
                {t(config.doctor.roleKey)}
              </p>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/78 max-w-2xl">
              {t(config.doctor.bioKey)}
            </p>

            {/* Hairline-divided credentials list (distinct from Braces boxed cards) */}
            <div className="space-y-2">
              <p className="text-xs font-bold text-[#0A2540]/60">
                {t(config.doctor.credentialsTitleKey)}
              </p>
              <ul className="divide-y divide-[#0A2540]/10 border-t border-b border-[#0A2540]/10">
                {config.doctor.credentialsKeys.map((cKey, idx) => (
                  <li
                    key={cKey}
                    className="py-3 flex items-center gap-3 text-sm text-[#0A2540]/85"
                  >
                    <span
                      className="text-xs font-bold tabular-nums shrink-0"
                      style={{ color: config.accentDeepText }}
                    >
                      0{idx + 1}
                    </span>
                    <span>{t(cKey)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <a
                href="#book"
                className="group inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#0A2540] px-6 py-2.5 text-sm font-semibold text-[#F6F9FB] transition-colors hover:bg-[#133252]"
              >
                <span>{t(config.doctor.ctaKey)}</span>
                <ArrowIcon
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                  style={{ color: config.accent }}
                />
              </a>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
