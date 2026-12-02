import React from 'react';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  ArrowLeft,
  ArrowRight,
  Eye,
  HeartHandshake,
  Layers,
  Quote,
  ShieldCheck,
  Heart,
  Stethoscope,
} from 'lucide-react';
import { Link } from '@/i18n/navigation';
import { buildLocaleMetadata } from '@/lib/seo';
import { MotionReveal } from '@/components/MotionReveal';
import { AboutHero } from '@/components/about/AboutHero';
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
    path: '/about',
    title: t('aboutTitle'),
    description: t('aboutDescription'),
  });
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'about' });
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const standards = [
    {
      id: '0',
      icon: HeartHandshake,
      index: t('standards.0.index'),
      title: t('standards.0.title'),
      desc: t('standards.0.desc'),
    },
    {
      id: '1',
      icon: Eye,
      index: t('standards.1.index'),
      title: t('standards.1.title'),
      desc: t('standards.1.desc'),
    },
    {
      id: '2',
      icon: Layers,
      index: t('standards.2.index'),
      title: t('standards.2.title'),
      desc: t('standards.2.desc'),
    },
    {
      id: '3',
      icon: ShieldCheck,
      index: t('standards.3.index'),
      title: t('standards.3.title'),
      desc: t('standards.3.desc'),
    },
  ];

  const experienceSteps = [
    {
      id: '0',
      num: t('experienceSteps.0.num'),
      title: t('experienceSteps.0.title'),
      desc: t('experienceSteps.0.desc'),
    },
    {
      id: '1',
      num: t('experienceSteps.1.num'),
      title: t('experienceSteps.1.title'),
      desc: t('experienceSteps.1.desc'),
    },
    {
      id: '2',
      num: t('experienceSteps.2.num'),
      title: t('experienceSteps.2.title'),
      desc: t('experienceSteps.2.desc'),
    },
  ];

  const stats = [
    { val: t('stats.0.val'), label: t('stats.0.label') },
    { val: t('stats.1.val'), label: t('stats.1.label') },
    { val: t('stats.2.val'), label: t('stats.2.label') },
    { val: t('stats.3.val'), label: t('stats.3.label') },
  ];

  return (
    <>
      <AboutHero stats={stats} />

      {/* Section 2: Why Multi-Specialty? (Dentistry + Dermatology Harmony) */}
      <section className="bg-[#FFFFFF] py-16 md:py-24 border-b border-[#0A2540]/8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          <MotionReveal className="max-w-2xl space-y-3">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-6 rounded-full bg-[#158C9B]" />
              <span className="text-xs sm:text-sm font-semibold text-[#158C9B]">
                {t('pillarsTitle')}
              </span>
            </div>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold tracking-tight text-[#0A2540] text-balance">
              {t('pillarsSubtitle')}
            </h2>
          </MotionReveal>

          {/* Dual Suite Architecture Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Dental Suite Card */}
            <MotionReveal
              delay={0.06}
              className="rounded-3xl border border-[#0A2540]/10 bg-[#F6F9FB] p-7 sm:p-9 space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-block rounded-lg bg-[#DFF4F1] px-3 py-1 text-xs font-semibold text-[#158C9B]">
                    {t('pillarsDental.tag')}
                  </span>
                  <Stethoscope className="h-5 w-5 text-[#2EC4D6]" />
                </div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0A2540]">
                  {t('pillarsDental.title')}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/75">
                  {t('pillarsDental.desc')}
                </p>
              </div>

              <div className="pt-4 border-t border-[#0A2540]/8">
                <Link
                  href="/#departments"
                  className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0A2540] transition-colors hover:text-[#158C9B]"
                >
                  <span>{t('pillarsDental.cta')}</span>
                  <ArrowIcon className="h-3.5 w-3.5 text-[#2EC4D6] transition-transform duration-150 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </Link>
              </div>
            </MotionReveal>

            {/* Dermatology Suite Card */}
            <MotionReveal
              delay={0.12}
              className="rounded-3xl border border-[#0A2540]/10 bg-[#F6F9FB] p-7 sm:p-9 space-y-6 flex flex-col justify-between"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="inline-block rounded-lg bg-[#FDF0EE] px-3 py-1 text-xs font-semibold text-[#B34B41]">
                    {t('pillarsDerma.tag')}
                  </span>
                  <Heart className="h-5 w-5 text-[#F2A7A0]" />
                </div>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0A2540]">
                  {t('pillarsDerma.title')}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/75">
                  {t('pillarsDerma.desc')}
                </p>
              </div>

              <div className="pt-4 border-t border-[#0A2540]/8">
                <Link
                  href="/#departments"
                  className="group inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0A2540] transition-colors hover:text-[#B34B41]"
                >
                  <span>{t('pillarsDerma.cta')}</span>
                  <ArrowIcon className="h-3.5 w-3.5 text-[#F2A7A0] transition-transform duration-150 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </Link>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* Section 3: The 4 Sanctuary Standards */}
      <section
        id="standards"
        className="bg-[#EDF3F7]/55 py-16 md:py-24 border-b border-[#0A2540]/8"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          <MotionReveal className="max-w-2xl space-y-3">
            <span className="text-xs sm:text-sm font-semibold text-[#158C9B]">
              {t('standardsTitle')}
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold tracking-tight text-[#0A2540] text-balance">
              {t('standardsSubtitle')}
            </h2>
          </MotionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {standards.map((std, idx) => {
              const Icon = std.icon;
              return (
                <MotionReveal
                  key={std.id}
                  delay={idx * 0.06}
                  className="rounded-3xl border border-[#0A2540]/10 bg-[#FFFFFF] p-6 sm:p-7 space-y-4 shadow-[0_20px_50px_-24px_rgba(10,37,64,0.06)]"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DFF4F1] text-[#158C9B]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs font-bold text-[#158C9B] tabular-nums">
                      {std.index}
                    </span>
                  </div>
                  <h3 className="font-heading text-lg font-bold text-[#0A2540]">
                    {std.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#0A2540]/70">
                    {std.desc}
                  </p>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 4: The Sana Patient Journey (3 Unhurried Steps) */}
      <section className="bg-[#FFFFFF] py-16 md:py-24 border-b border-[#0A2540]/8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          <MotionReveal className="max-w-2xl space-y-3">
            <span className="text-xs sm:text-sm font-semibold text-[#158C9B]">
              {t('experienceTitle')}
            </span>
            <h2 className="font-heading text-2xl sm:text-4xl font-bold tracking-tight text-[#0A2540] text-balance">
              {t('experienceSubtitle')}
            </h2>
          </MotionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {experienceSteps.map((step, idx) => (
              <MotionReveal
                key={step.id}
                delay={idx * 0.08}
                className="relative rounded-3xl border border-[#0A2540]/10 bg-[#F6F9FB] p-7 sm:p-8 space-y-3"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A2540] text-xs font-bold text-[#F6F9FB] tabular-nums">
                  {step.num}
                </span>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-[#0A2540]">
                  {step.title}
                </h3>
                <p className="text-xs sm:text-sm leading-relaxed text-[#0A2540]/75">
                  {step.desc}
                </p>
              </MotionReveal>
            ))}
          </div>

          {/* Medical Leadership Statement */}
          <MotionReveal delay={0.16}>
            <div className="rounded-3xl border border-[#0A2540]/12 bg-[#0A2540] text-[#F6F9FB] p-8 sm:p-12 space-y-6 relative overflow-hidden">
              <Quote className="h-10 w-10 text-[#2EC4D6] opacity-35" />
              <blockquote className="text-base sm:text-xl font-medium leading-relaxed text-[#F6F9FB]/95 max-w-3xl">
                {t('quote')}
              </blockquote>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#F6F9FB]/12 text-xs">
                <div>
                  <p className="font-bold text-[#F6F9FB]">{t('quoteAuthor')}</p>
                  <p className="text-[#2EC4D6]">{t('quoteRole')}</p>
                </div>
                <p className="text-[#F6F9FB]/55 max-w-md">
                  {t('placeholderNotice')}
                </p>
              </div>
            </div>
          </MotionReveal>
        </div>
      </section>

      <FinalCtaSection locale={locale} />
    </>
  );
}
