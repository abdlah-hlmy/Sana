import React from 'react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { routing } from '@/i18n/routing';
import { buildLocaleMetadata } from '@/lib/seo';
import { bracesClinicConfig } from '@/data/clinics/braces';
import { ClinicPageTemplate } from '@/components/clinics/ClinicPageTemplate';
import { BracesSceneLoader } from '@/components/clinics/scenes/BracesSceneLoader';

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
    path: '/clinics/braces',
    title: t(bracesClinicConfig.seo.titleKey),
    description: t(bracesClinicConfig.seo.descriptionKey),
  });
}

export default async function BracesClinicPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'MedicalClinic',
    name:
      locale === 'ar'
        ? 'عيادة تقويم الأسنان — مجمع عيادات سَنا الطبي'
        : 'Orthodontics & Braces Clinic — Sana Medical Complex',
    medicalSpecialty: 'Orthodontics',
    availableLanguage: ['Arabic', 'English'],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ClinicPageTemplate
        config={bracesClinicConfig}
        locale={locale}
        scene={<BracesSceneLoader config={bracesClinicConfig} />}
      />
    </>
  );
}
