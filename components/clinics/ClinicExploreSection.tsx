import React from 'react';
import { getTranslations } from 'next-intl/server';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import type { ClinicPageConfig } from '@/data/clinics/types';
import { getAllClinics, getDepartmentById } from '@/data/departments';
import { Link } from '@/i18n/navigation';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { Stagger } from '@/components/motion/Stagger';

interface ClinicExploreSectionProps {
  config: ClinicPageConfig;
  locale: string;
}

export async function ClinicExploreSection({
  config,
  locale,
}: ClinicExploreSectionProps) {
  const t = await getTranslations({ locale });
  const isRtl = locale === 'ar';
  const CornerArrow = isRtl ? ArrowUpLeft : ArrowUpRight;

  const allClinics = getAllClinics();
  const related = config.explore.relatedSlugs
    .map((slug) => allClinics.find((c) => c.slug === slug))
    .filter((c): c is NonNullable<typeof c> => Boolean(c));

  return (
    <section id="explore" className="bg-[#F6F9FB] py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        <RevealOnScroll className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2">
            <p
              className="text-xs sm:text-sm font-semibold"
              style={{ color: config.accentDeepText }}
            >
              {t(config.explore.kickerKey)}
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#0A2540]">
              {t(config.explore.headlineKey)}
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-[#0A2540]/65 max-w-sm">
            {t(config.explore.subtitleKey)}
          </p>
        </RevealOnScroll>

        <Stagger className="divide-y divide-[#0A2540]/12 border-t border-b border-[#0A2540]/12">
          {related.map((clinic) => {
            const dept = getDepartmentById(clinic.departmentId);
            return (
              <div
                key={clinic.slug}
                data-stagger-item
                className="py-5 sm:py-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1.5 max-w-2xl">
                  <div className="flex items-center gap-3 text-xs font-medium text-[#0A2540]/60">
                    <span
                      className="inline-block h-2 w-6 rounded-full"
                      style={{ backgroundColor: clinic.accent }}
                      aria-hidden="true"
                    />
                    {dept && <span>{t(dept.titleKey)}</span>}
                  </div>
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-[#0A2540]">
                    {t(clinic.titleKey)}
                  </h3>
                  <p className="text-sm text-[#0A2540]/75 leading-relaxed">
                    {t(clinic.taglineKey)}
                  </p>
                </div>

                <Link
                  href={`/clinics/${clinic.slug}`}
                  className="group inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 rounded-lg border border-[#0A2540]/15 bg-[#EDF3F7]/65 px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0A2540] transition-[background-color,border-color,transform] duration-150 hover:border-[#0A2540]/35 hover:bg-[#DFF4F1]/60 active:scale-[0.98] whitespace-nowrap self-start sm:self-center"
                >
                  <span>{t(config.explore.viewClinicKey)}</span>
                  <CornerArrow className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}
