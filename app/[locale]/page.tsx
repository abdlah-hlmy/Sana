import React from 'react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import { buildLocaleMetadata } from '@/lib/seo';
import { HeroSection } from '@/components/home/HeroSection';
import { UnderOneRoofStrip } from '@/components/home/UnderOneRoofStrip';
import { DepartmentsShowcase } from '@/components/home/DepartmentsShowcase';
import { WhySanaSection } from '@/components/home/WhySanaSection';
import { BookingFlowSection } from '@/components/home/BookingFlowSection';
import { TeamAndStoriesSection } from '@/components/home/TeamAndStoriesSection';
import { FaqSection } from '@/components/home/FaqSection';
import { FinalCtaSection } from '@/components/home/FinalCtaSection';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'seo' });

  return buildLocaleMetadata({
    locale,
    path: '/',
    title: t('homeTitle'),
    description: t('homeDescription'),
  });
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <>
      <HeroSection />
      <UnderOneRoofStrip locale={locale} />
      <DepartmentsShowcase />
      <WhySanaSection locale={locale} />
      <BookingFlowSection />
      <TeamAndStoriesSection locale={locale} />
      <FaqSection />
      <FinalCtaSection locale={locale} />
    </>
  );
}
