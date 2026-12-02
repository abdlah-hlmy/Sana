import React from 'react';
import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { ClinicPageConfig } from '@/data/clinics/types';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { SplitReveal } from '@/components/motion/SplitReveal';

interface DermatologyDoctorSectionProps {
  config: ClinicPageConfig;
  locale: string;
}

export async function DermatologyDoctorSection({
  config,
  locale,
}: DermatologyDoctorSectionProps) {
  const t = await getTranslations({ locale });
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="doctor"
      className="relative z-20 shrink-0 bg-[#FFFFFF] border-b border-[#0A2540]/8 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="max-w-2xl space-y-3">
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

        {/* Balanced Side-by-Side Layout: Editorial Pull-Quote Card + Specialist Profile Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch gap-6 lg:gap-8">
          {/* Editorial Pull-Quote Block */}
          <RevealOnScroll
            direction="start"
            className="lg:col-span-6 flex flex-col justify-between rounded-3xl border border-[#E29A86]/35 bg-[#FBF0EC]/85 p-7 sm:p-10 space-y-6"
          >
            <blockquote className="font-heading text-xl sm:text-2xl lg:text-[1.65rem] font-bold leading-snug text-[#0A2540] text-balance">
              &ldquo;{t(config.doctor.quoteKey)}&rdquo;
            </blockquote>

            <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/78 border-t border-[#E29A86]/25 pt-5">
              {t(config.doctor.bioKey)}
            </p>
          </RevealOnScroll>

          {/* Specialist Consultation Profile Card */}
          <RevealOnScroll
            delay={0.08}
            className="lg:col-span-6 flex flex-col justify-between rounded-3xl border border-[#0A2540]/14 bg-[#FFFFFF] p-6 sm:p-9 shadow-[0_24px_60px_-28px_rgba(10,37,64,0.14)] space-y-6"
          >
            <div className="flex items-center gap-4 border-b border-[#0A2540]/10 pb-5">
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-full border-2 border-[#E29A86]/55 bg-[#FBF0EC] shadow-sm">
                <Image
                  src={config.doctor.avatarSrc ?? '/images/doctor-dermatology.jpg'}
                  alt={t(config.doctor.nameKey)}
                  fill
                  sizes="80px"
                  className="object-cover object-top scale-[1.04]"
                />
              </div>

              <div className="space-y-1 min-w-0">
                <h3 className="font-heading text-lg sm:text-xl font-bold text-[#0A2540]">
                  {t(config.doctor.nameKey)}
                </h3>
                <p
                  className="text-xs sm:text-sm font-semibold"
                  style={{ color: config.accentDeepText }}
                >
                  {t(config.doctor.roleKey)}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <p className="text-xs font-bold text-[#0A2540]/65">
                {t(config.doctor.credentialsTitleKey)}
              </p>
              <ul className="space-y-2.5 text-sm text-[#0A2540]/85">
                {config.doctor.credentialsKeys.map((cKey, idx) => (
                  <li key={cKey} className="flex items-start gap-2.5">
                    <span
                      className="text-xs font-bold tabular-nums pt-0.5 shrink-0"
                      style={{ color: config.accentDeepText }}
                    >
                      0{idx + 1}
                    </span>
                    <span>{t(cKey)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-1">
              <a
                href="#book"
                className="group inline-flex min-h-[46px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#0A2540] px-6 py-2.5 text-sm font-semibold text-[#F6F9FB] transition-colors hover:bg-[#133252]"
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
