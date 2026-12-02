import React from 'react';
import Image from 'next/image';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import {
  getAllClinics,
  getClinicBySlug,
  getDepartmentById,
} from '@/data/departments';
import { routing } from '@/i18n/routing';
import { buildLocaleMetadata } from '@/lib/seo';
import { Link } from '@/i18n/navigation';
import { MotionReveal } from '@/components/MotionReveal';

export function generateStaticParams() {
  const clinics = getAllClinics();
  return routing.locales.flatMap((locale) =>
    clinics.map((clinic) => ({
      locale,
      slug: clinic.slug,
    }))
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  const clinic = getClinicBySlug(slug);

  if (!clinic) {
    return {};
  }

  const department = getDepartmentById(clinic.departmentId);
  const t = await getTranslations({ locale });

  return buildLocaleMetadata({
    locale,
    path: `/clinics/${slug}`,
    title: t('seo.clinicPreviewTitle', {
      clinic: t(clinic.shortTitleKey),
    }),
    description: t('seo.clinicPreviewDescription', {
      clinic: t(clinic.titleKey),
      department: department ? t(department.titleKey) : '',
    }),
  });
}

export default async function ClinicPreviewPage({
  params,
}: {
  params: Promise<{ locale: string; slug: string }>;
}) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const clinic = getClinicBySlug(slug);
  if (!clinic) {
    notFound();
  }

  const department = getDepartmentById(clinic.departmentId);
  const t = await getTranslations({ locale });
  const isRtl = locale === 'ar';
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  return (
    <section className="bg-[#F6F9FB] pt-10 pb-20 md:pt-16 md:pb-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[#0A2540]/75 transition-colors hover:text-[#0A2540]"
        >
          <BackArrow className="h-4 w-4" />
          <span>{t('clinicPreview.backHome')}</span>
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <MotionReveal className="lg:col-span-6 flex flex-col justify-between gap-8">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm font-medium text-[#0A2540]/65">
                {department && (
                  <span className="font-semibold text-[#0A2540]">
                    {t(department.titleKey)}
                  </span>
                )}
                <span aria-hidden="true">·</span>
                <span>{t('clinicPreview.statusLabel')}</span>
              </div>

              <div
                className="h-1 w-14 rounded-full"
                style={{ backgroundColor: clinic.accent }}
                aria-hidden="true"
              />

              <h1
                className="font-heading font-bold tracking-tight text-[#0A2540] text-balance leading-[1.15]"
                style={{ fontSize: 'clamp(2rem, 3.8vw, 3.15rem)' }}
              >
                {t(clinic.titleKey)}
              </h1>

              <p className="text-lg font-medium text-[#158C9B]">
                {t(clinic.taglineKey)}
              </p>

              <p className="text-base leading-relaxed text-[#0A2540]/78">
                {t(clinic.descriptionKey)}
              </p>
            </div>

            <div className="space-y-4">
              <h2 className="text-sm font-bold text-[#0A2540]">
                {t('clinicPreview.highlightsTitle')}
              </h2>
              <ul className="divide-y divide-[#0A2540]/10 border-t border-b border-[#0A2540]/10">
                {clinic.highlightsKeys.map((hKey, i) => (
                  <li
                    key={hKey}
                    className="py-3 flex items-center gap-3 text-sm text-[#0A2540]/85"
                  >
                    <span
                      className="text-xs font-bold tabular-nums"
                      style={{ color: clinic.accent }}
                    >
                      0{i + 1}
                    </span>
                    <span>{t(hKey)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href={`/contact?clinic=${clinic.slug}#book`}
                className="inline-flex min-h-[48px] items-center justify-center rounded-lg bg-[#0A2540] px-6 py-3 text-sm sm:text-base font-semibold text-[#F6F9FB] transition-colors hover:bg-[#133252]"
              >
                {t('clinicPreview.bookCta')}
              </Link>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.08} className="lg:col-span-6 space-y-5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#0A2540]/10 bg-[#EDF3F7]">
              <Image
                src={clinic.imageSrc}
                alt={t(clinic.imageAltKey)}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            <div
              className="rounded-2xl border border-[#0A2540]/10 p-6 space-y-2"
              style={{ backgroundColor: clinic.accentSoft }}
            >
              <p className="text-xs font-bold text-[#0A2540]/70">
                {t('clinicPreview.interactiveNoteTitle')}
              </p>
              <p className="text-sm leading-relaxed text-[#0A2540]/85">
                {t(clinic.phasePreviewKey)}
              </p>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
