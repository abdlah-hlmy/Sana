import React from 'react';
import { getTranslations } from 'next-intl/server';
import { MessageCircle, Phone, ShieldCheck, SunMedium, Umbrella } from 'lucide-react';
import type { ClinicPageConfig } from '@/data/clinics/types';
import { dermatologyExtraConfig } from '@/data/clinics/dermatology';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';

interface DermatologySafetyStripProps {
  config: ClinicPageConfig;
  locale: string;
}

export async function DermatologySafetyStrip({
  config,
  locale,
}: DermatologySafetyStripProps) {
  const t = await getTranslations({ locale });
  const { whenToSeeDoctor } = dermatologyExtraConfig;

  const sunIcons = [Umbrella, SunMedium, ShieldCheck] as const;

  return (
    <section
      id="safety"
      className="relative z-20 shrink-0 bg-[#F6F9FB] border-b border-[#0A2540]/8 py-14 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Main When-to-See-a-Doctor Block */}
        <RevealOnScroll className="rounded-3xl border border-[#E29A86]/45 bg-[#FFFFFF] p-6 sm:p-10 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <p
                className="text-xs sm:text-sm font-semibold"
                style={{ color: config.accentDeepText }}
              >
                {t(whenToSeeDoctor.kickerKey)}
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#0A2540] text-balance">
                {t(whenToSeeDoctor.headlineKey)}
              </h2>
              <p className="text-sm sm:text-base text-[#0A2540]/75 leading-relaxed">
                {t(whenToSeeDoctor.subtitleKey)}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="tel:+966110000000"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0A2540] px-5 py-2.5 text-sm font-semibold text-[#F6F9FB] transition-colors hover:bg-[#133252] whitespace-nowrap"
              >
                <Phone className="h-4 w-4" style={{ color: config.accent }} />
                <span>{t(whenToSeeDoctor.callCtaKey)}</span>
              </a>

              <a
                href="https://wa.me/966500000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#0A2540]/18 bg-[#FBF0EC]/80 px-5 py-2.5 text-sm font-semibold text-[#0A2540] transition-colors hover:bg-[#FBF0EC] whitespace-nowrap"
              >
                <MessageCircle
                  className="h-4 w-4"
                  style={{ color: config.accentDeepText }}
                />
                <span>{t(whenToSeeDoctor.whatsappCtaKey)}</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-b border-[#0A2540]/10 py-6">
            {whenToSeeDoctor.points.map((pt) => (
              <div key={pt.index} className="space-y-1.5">
                <span
                  className="text-xs font-bold tabular-nums"
                  style={{ color: config.accentDeepText }}
                >
                  {pt.index}
                </span>
                <h3 className="font-heading text-base font-bold text-[#0A2540]">
                  {t(pt.titleKey)}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[#0A2540]/75">
                  {t(pt.bodyKey)}
                </p>
              </div>
            ))}
          </div>

          <p className="text-xs text-[#0A2540]/65 leading-relaxed">
            {t(whenToSeeDoctor.disclaimerKey)}
          </p>
        </RevealOnScroll>

        {/* Sun-Smart Habits Row */}
        <RevealOnScroll
          delay={0.08}
          className="rounded-2xl border border-[#0A2540]/10 bg-[#FBF0EC]/65 p-5 sm:p-7 space-y-4"
        >
          <p
            className="text-xs sm:text-sm font-bold"
            style={{ color: config.accentDeepText }}
          >
            {t(whenToSeeDoctor.sunSmartTitleKey)}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {whenToSeeDoctor.sunSmartKeys.map((key, idx) => {
              const Icon = sunIcons[idx] ?? SunMedium;
              return (
                <div key={key} className="flex items-start gap-3">
                  <span
                    className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FFFFFF] border border-[#0A2540]/10"
                    aria-hidden="true"
                  >
                    <Icon
                      className="h-4 w-4"
                      style={{ color: config.accentDeepText }}
                    />
                  </span>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#0A2540]/80">
                    {t(key)}
                  </p>
                </div>
              );
            })}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
