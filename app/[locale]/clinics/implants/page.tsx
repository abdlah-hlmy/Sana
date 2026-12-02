import React from 'react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { buildLocaleMetadata } from '@/lib/seo';
import { implantsClinicConfig } from '@/data/clinics/implants';
import { ClinicPageTemplate } from '@/components/clinics/ClinicPageTemplate';
import { ImplantsHeroVisual } from '@/components/clinics/implants/ImplantsHeroVisual';
import { ImplantsSceneLoader } from '@/components/clinics/scenes/ImplantsSceneLoader';
import { ImplantsWizardSection } from '@/components/clinics/implants/ImplantsWizardSection';
import { ImplantsAnatomySection } from '@/components/clinics/implants/ImplantsAnatomySection';
import { ImplantsOptionsSection } from '@/components/clinics/implants/ImplantsOptionsSection';
import { ImplantsRoadmapSection } from '@/components/clinics/implants/ImplantsRoadmapSection';
import { ImplantsCareBentoSection } from '@/components/clinics/implants/ImplantsCareBentoSection';
import { ImplantsDoctorSection } from '@/components/clinics/implants/ImplantsDoctorSection';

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
    path: '/clinics/implants',
    title: t(implantsClinicConfig.seo.titleKey),
    description: t(implantsClinicConfig.seo.descriptionKey),
  });
}

export default async function ImplantsClinicPage({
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
        ? 'عيادة زراعة الأسنان — مجمع عيادات سَنا الطبي'
        : 'Dental Implants Clinic — Sana Medical Complex',
    medicalSpecialty: ['Dentistry', 'Implantology'],
    availableLanguage: ['Arabic', 'English'],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ClinicPageTemplate
        config={implantsClinicConfig}
        locale={locale}
        scene={<ImplantsSceneLoader config={implantsClinicConfig} />}
        heroVisual={
          <ImplantsHeroVisual
            ariaLabel={t(implantsClinicConfig.hero.headlineKey)}
          />
        }
        suitabilitySlot={
          <ImplantsWizardSection config={implantsClinicConfig} />
        }
        typesSlot={<ImplantsAnatomySection config={implantsClinicConfig} />}
        cosmeticSlot={<ImplantsOptionsSection config={implantsClinicConfig} />}
        stepsSlot={
          <ImplantsRoadmapSection
            config={implantsClinicConfig}
            sectionId="roadmap"
          />
        }
        afterResultsSlot={
          <ImplantsCareBentoSection config={implantsClinicConfig} />
        }
        doctorSlot={
          <ImplantsDoctorSection
            config={implantsClinicConfig}
            locale={locale}
          />
        }
      />
    </>
  );
}
