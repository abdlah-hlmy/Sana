import React from 'react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  Clock3,
  Database,
  ExternalLink,
  Eye,
  MessageCircle,
  Server,
  ShieldCheck,
} from 'lucide-react';
import { buildLocaleMetadata } from '@/lib/seo';
import { MotionReveal } from '@/components/MotionReveal';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: 'seo' });

  return buildLocaleMetadata({
    locale,
    path: '/privacy',
    title: t('privacyTitle'),
    description: t('privacyDescription'),
  });
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'privacy' });
  const summaryKeys = ['data', 'form', 'external'] as const;
  const summaryIcons = [Eye, Database, ExternalLink] as const;
  const sectionKeys = ['0', '1', '2', '3', '4', '5'] as const;
  const sectionIcons = [
    Database,
    Clock3,
    MessageCircle,
    Server,
    Eye,
    ShieldCheck,
  ] as const;

  return (
    <section className="bg-[#F6F9FB] py-10 md:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <header className="relative isolate overflow-hidden rounded-[2rem] bg-[#0A2540] px-6 py-8 text-[#F6F9FB] shadow-[0_28px_70px_-35px_rgba(10,37,64,0.55)] sm:px-10 sm:py-11 lg:px-14 lg:py-14">
            <div
              aria-hidden="true"
              className="absolute -right-20 -top-28 -z-10 h-80 w-80 rounded-full border-[40px] border-[#2EC4D6]/10"
            />
            <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#67D5DF] sm:text-sm">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>{t('kicker')}</span>
            </div>
            <h1 className="mt-5 max-w-3xl font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl lg:text-5xl">
              {t('headline')}
            </h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-[#F6F9FB]/75 sm:text-base">
              {t('intro')}
            </p>
            <div className="mt-6 flex items-center gap-2 text-xs font-medium text-[#F6F9FB]/60 sm:text-sm">
              <Clock3 className="h-4 w-4" aria-hidden="true" />
              <span>{t('updated')}</span>
            </div>
          </header>
        </MotionReveal>

        <div className="relative z-10 mt-5 grid gap-3 sm:grid-cols-3 sm:px-4">
          {summaryKeys.map((key, idx) => {
            const Icon = summaryIcons[idx];
            return (
              <MotionReveal
                key={key}
                delay={idx * 0.05}
                className="rounded-2xl border border-[#0A2540]/8 bg-white p-5 shadow-[0_14px_36px_-26px_rgba(10,37,64,0.3)] sm:p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#DFF4F1] text-[#158C9B]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h2 className="mt-4 font-heading text-base font-bold text-[#0A2540]">
                  {t(`summary.${key}.title`)}
                </h2>
                <p className="mt-1.5 text-sm leading-6 text-[#0A2540]/65">
                  {t(`summary.${key}.body`)}
                </p>
              </MotionReveal>
            );
          })}
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {sectionKeys.map((key, idx) => {
            const Icon = sectionIcons[idx];
            return (
              <MotionReveal
                key={key}
                delay={(idx % 2) * 0.05}
                className="rounded-2xl border border-[#0A2540]/10 bg-white p-5 shadow-[0_16px_40px_-32px_rgba(10,37,64,0.35)] sm:p-7"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EDF3F7] text-[#158C9B]">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="font-heading text-lg font-bold leading-snug text-[#0A2540] sm:text-xl">
                      {t(`sections.${key}.title`)}
                    </h2>
                    <p className="text-sm leading-7 text-[#0A2540]/72 sm:text-base">
                      {t(`sections.${key}.body`)}
                    </p>
                  </div>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
