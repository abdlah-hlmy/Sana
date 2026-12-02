import React from 'react';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { ArrowLeft, ArrowRight, Award } from 'lucide-react';
import type { ClinicPageConfig } from '@/data/clinics/types';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { SplitReveal } from '@/components/motion/SplitReveal';

interface ClinicDoctorSectionProps {
  config: ClinicPageConfig;
  locale: string;
}

export async function ClinicDoctorSection({
  config,
  locale,
}: ClinicDoctorSectionProps) {
  const t = await getTranslations({ locale });
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="doctor"
      className="bg-[#F6F9FB] border-b border-[#0A2540]/8 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-[#0A2540]/10 bg-[#EDF3F7]/55 p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Specialist Portrait Frame */}
            <RevealOnScroll direction="start" className="lg:col-span-4">
              <div className="relative aspect-square w-full max-w-xs mx-auto lg:max-w-none overflow-hidden rounded-2xl border border-[#0A2540]/14 bg-[#FFFFFF] shadow-[0_24px_50px_-24px_rgba(10,37,64,0.2)]">
                <Image
                  src={config.doctor.avatarSrc ?? '/images/doctor-braces.jpg'}
                  alt={t(config.doctor.nameKey)}
                  fill
                  sizes="(max-width: 1024px) 320px, 360px"
                  className="object-cover object-top scale-[1.03]"
                />
                <div
                  className="pointer-events-none absolute bottom-4 end-4 h-1.5 w-12 rounded-full"
                  style={{ backgroundColor: config.accent }}
                  aria-hidden="true"
                />
              </div>
            </RevealOnScroll>

            {/* Specialist Bio & Credentials */}
            <div className="lg:col-span-8 space-y-6">
              <div className="space-y-2.5">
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
                  className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#0A2540] text-balance"
                />
              </div>

              <div className="space-y-1 border-s-2 ps-4" style={{ borderColor: config.accent }}>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-[#0A2540]">
                  {t(config.doctor.nameKey)}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-[#0E7D5C]">
                  {t(config.doctor.roleKey)}
                </p>
              </div>

              <blockquote className="text-base sm:text-lg font-medium leading-relaxed text-[#0A2540]">
                {t(config.doctor.quoteKey)}
              </blockquote>

              <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/75">
                {t(config.doctor.bioKey)}
              </p>

              <div className="pt-2 space-y-3 border-t border-[#0A2540]/10">
                <p className="text-xs font-bold text-[#0A2540]/65">
                  {t(config.doctor.credentialsTitleKey)}
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {config.doctor.credentialsKeys.map((cKey) => (
                    <li
                      key={cKey}
                      className="flex items-start gap-2 rounded-xl border border-[#0A2540]/10 bg-[#F6F9FB] p-3 text-xs leading-relaxed text-[#0A2540]/80"
                    >
                      <Award className="h-4 w-4 shrink-0 mt-0.5 text-[#0E7D5C]" />
                      <span>{t(cKey)}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <a
                  href="#book"
                  className="group inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0A2540] px-5 py-2.5 text-sm font-semibold text-[#F6F9FB] transition-[background-color,transform] duration-150 hover:bg-[#133252] active:scale-[0.98]"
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
        </div>
      </div>
    </section>
  );
}
