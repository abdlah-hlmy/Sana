import React from 'react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { buildLocaleMetadata } from '@/lib/seo';
import { dermatologyClinicConfig } from '@/data/clinics/dermatology';
import { ClinicPageTemplate } from '@/components/clinics/ClinicPageTemplate';
import { DermatologySceneLoader } from '@/components/clinics/scenes/DermatologySceneLoader';
import { DermatologyHeroVisual } from '@/components/clinics/dermatology/DermatologyHeroVisual';
import { DermatologyConcernsSection } from '@/components/clinics/dermatology/DermatologyConcernsSection';
import { DermatologyTreatmentsSection } from '@/components/clinics/dermatology/DermatologyTreatmentsSection';
import { DermatologySkincareSection } from '@/components/clinics/dermatology/DermatologySkincareSection';
import { DermatologyCareJourneySection } from '@/components/clinics/dermatology/DermatologyCareJourneySection';
import { DermatologySafetyStrip } from '@/components/clinics/dermatology/DermatologySafetyStrip';
import { DermatologyDoctorSection } from '@/components/clinics/dermatology/DermatologyDoctorSection';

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
    path: '/clinics/dermatology',
    title: t(dermatologyClinicConfig.seo.titleKey),
    description: t(dermatologyClinicConfig.seo.descriptionKey),
  });
}

export default async function DermatologyClinicPage({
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
        ? 'عيادة الجلدية والعناية بالبشرة — مجمع عيادات سَنا الطبي'
        : 'Dermatology & Skin Care Clinic — Sana Medical Complex',
    medicalSpecialty: ['Dermatology'],
    availableLanguage: ['Arabic', 'English'],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ClinicPageTemplate
        config={dermatologyClinicConfig}
        locale={locale}
        scene={<DermatologySceneLoader config={dermatologyClinicConfig} />}
        heroVisual={
          <DermatologyHeroVisual
            ariaLabel={t(dermatologyClinicConfig.hero.headlineKey)}
          />
        }
        suitabilitySlot={
          <DermatologyConcernsSection config={dermatologyClinicConfig} />
        }
        typesSlot={
          <DermatologyTreatmentsSection config={dermatologyClinicConfig} />
        }
        cosmeticSlot={
          <DermatologySkincareSection config={dermatologyClinicConfig} />
        }
        stepsSlot={
          <DermatologyCareJourneySection
            config={dermatologyClinicConfig}
            sectionId="care-journey"
          />
        }
        afterResultsSlot={
          <DermatologySafetyStrip
            config={dermatologyClinicConfig}
            locale={locale}
          />
        }
        doctorSlot={
          <DermatologyDoctorSection
            config={dermatologyClinicConfig}
            locale={locale}
          />
        }
      />
    </>
  );
}
