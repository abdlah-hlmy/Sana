import React from 'react';
import { getTranslations } from 'next-intl/server';
import { MessageCircle, Phone } from 'lucide-react';
import type { ClinicPageConfig } from '@/data/clinics/types';
import { dentistryExtraConfig } from '@/data/clinics/dentistry';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';

interface DentistryUrgentStripProps {
  config: ClinicPageConfig;
  locale: string;
}

export async function DentistryUrgentStrip({
  config,
  locale,
}: DentistryUrgentStripProps) {
  const t = await getTranslations({ locale });
  const { urgent } = dentistryExtraConfig;

  return (
    <section
      id="urgent"
      className="relative z-20 shrink-0 bg-[#F6F9FB] border-b border-[#0A2540]/8 py-14 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <RevealOnScroll className="rounded-3xl border border-[#2BB8C9]/35 bg-[#FFFFFF] p-6 sm:p-10 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <p
                className="text-xs sm:text-sm font-semibold"
                style={{ color: config.accentDeepText }}
              >
                {t(urgent.kickerKey)}
              </p>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#0A2540] text-balance">
                {t(urgent.headlineKey)}
              </h2>
              <p className="text-sm sm:text-base text-[#0A2540]/75 leading-relaxed">
                {t(urgent.subtitleKey)}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="tel:+966110000000"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0A2540] px-5 py-2.5 text-sm font-semibold text-[#F6F9FB] transition-colors hover:bg-[#133252] whitespace-nowrap"
              >
                <Phone className="h-4 w-4 text-[#2BB8C9]" />
                <span>{t(urgent.callCtaKey)}</span>
              </a>

              <a
                href="https://wa.me/966500000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#0A2540]/18 bg-[#E1F6F8]/65 px-5 py-2.5 text-sm font-semibold text-[#0A2540] transition-colors hover:bg-[#E1F6F8] whitespace-nowrap"
              >
                <MessageCircle
                  className="h-4 w-4"
                  style={{ color: config.accentDeepText }}
                />
                <span>{t(urgent.whatsappCtaKey)}</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-b border-[#0A2540]/10 py-6">
            {urgent.tips.map((tip) => (
              <div key={tip.index} className="space-y-1.5">
                <span
                  className="text-xs font-bold tabular-nums"
                  style={{ color: config.accentDeepText }}
                >
                  {tip.index}
                </span>
                <h3 className="font-heading text-base font-bold text-[#0A2540]">
                  {t(tip.titleKey)}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[#0A2540]/75">
                  {t(tip.bodyKey)}
                </p>
              </div>
            ))}
          </div>

          <p className="text-xs text-[#0A2540]/62 leading-relaxed">
            {t(urgent.disclaimerKey)}
          </p>
        </RevealOnScroll>
      </div>
    </section>
  );
}
