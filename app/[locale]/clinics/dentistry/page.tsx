import React from 'react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { buildLocaleMetadata } from '@/lib/seo';
import { dentistryClinicConfig } from '@/data/clinics/dentistry';
import { ClinicPageTemplate } from '@/components/clinics/ClinicPageTemplate';
import { DentistrySceneLoader } from '@/components/clinics/scenes/DentistrySceneLoader';
import { DentistryHeroVisual } from '@/components/clinics/dentistry/DentistryHeroVisual';
import { DentistryConcernsSection } from '@/components/clinics/dentistry/DentistryConcernsSection';
import { DentistryTreatmentsSection } from '@/components/clinics/dentistry/DentistryTreatmentsSection';
import { DentistryCosmeticSection } from '@/components/clinics/dentistry/DentistryCosmeticSection';
import { DentistryUrgentStrip } from '@/components/clinics/dentistry/DentistryUrgentStrip';
import { DentistryDoctorSection } from '@/components/clinics/dentistry/DentistryDoctorSection';

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale });

  return buildLocaleMetadata({
    locale,
    path: '/clinics/dentistry',
    title: t(dentistryClinicConfig.seo.titleKey),
    description: t(dentistryClinicConfig.seo.descriptionKey),
  });
}

export default async function DentistryClinicPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale });

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name:
      locale === 'ar'
        ? 'عيادة الأسنان العامة والتجميلية — مجمع عيادات سَنا الطبي'
        : 'General & Cosmetic Dentistry Clinic — Sana Medical Complex',
    medicalSpecialty: ['Dentistry', 'CosmeticDentistry'],
    availableLanguage: ['Arabic', 'English'],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ClinicPageTemplate
        config={dentistryClinicConfig}
        locale={locale}
        scene={<DentistrySceneLoader config={dentistryClinicConfig} />}
        heroVisual={
          <DentistryHeroVisual
            ariaLabel={t(dentistryClinicConfig.hero.headlineKey)}
          />
        }
        suitabilitySlot={
          <DentistryConcernsSection config={dentistryClinicConfig} />
        }
        typesSlot={
          <DentistryTreatmentsSection config={dentistryClinicConfig} />
        }
        cosmeticSlot={
          <DentistryCosmeticSection config={dentistryClinicConfig} />
        }
        stepsSectionId="care-journey"
        afterResultsSlot={
          <DentistryUrgentStrip
            config={dentistryClinicConfig}
            locale={locale}
          />
        }
        doctorSlot={
          <DentistryDoctorSection
            config={dentistryClinicConfig}
            locale={locale}
          />
        }
      />
    </>
  );
}
