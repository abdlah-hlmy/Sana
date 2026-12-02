'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowLeft, ArrowRight, ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { departments, type Department } from '@/data/departments';
import { Link } from '@/i18n/navigation';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { SplitReveal } from '@/components/motion/SplitReveal';
import { Stagger } from '@/components/motion/Stagger';
import { ParallaxLayer } from '@/components/motion/ParallaxLayer';

export function DepartmentsShowcase() {
  const t = useTranslations();
  const locale = useLocale();
  const isRtl = locale === 'ar';

  const dentalDept = departments.find((d) => d.id === 'dental');
  const [selectedDentalSlug, setSelectedDentalSlug] = useState<string>(
    dentalDept?.clinics[0]?.slug ?? 'general-dentistry'
  );
  const [activeDermPillar, setActiveDermPillar] = useState<string>('skin');

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const CornerArrow = isRtl ? ArrowUpLeft : ArrowUpRight;

  const renderDepartment = (dept: Department) => {
    if (dept.layoutVariant === 'dental-showcase') {
      const focusedClinic =
        dept.clinics.find((c) => c.slug === selectedDentalSlug) ??
        dept.clinics[0];

      return (
        <RevealOnScroll
          key={dept.id}
          className="rounded-2xl border border-[#0A2540]/10 bg-[#EDF3F7]/70 p-5 sm:p-8 lg:p-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* Start Column: Editorial Summary + Suite Image */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <p className="text-xs sm:text-sm font-semibold text-[#158C9B]">
                  {t(dept.eyebrowKey)}
                </p>
                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-[#0A2540] text-balance">
                  {t(dept.titleKey)}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/75">
                  {t(dept.descriptionKey)}
                </p>
              </div>

              <div className="space-y-4">
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#0A2540]/10 bg-[#DFF4F1]">
                  {dept.imageSrc && (
                    <ParallaxLayer speed={4} className="relative h-[110%] w-full -top-[5%]">
                      <Image
                        src={dept.imageSrc}
                        alt={t(dept.imageAltKey ?? dept.titleKey)}
                        fill
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="object-cover"
                      />
                    </ParallaxLayer>
                  )}
                </div>

                {focusedClinic && (
                  <div
                    key={focusedClinic.slug}
                    className="sana-panel-enter rounded-xl border border-[#0A2540]/10 bg-[#F6F9FB] p-4 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-semibold text-[#0A2540]/60">
                        {t(focusedClinic.shortTitleKey)}
                      </span>
                      <span
                        className="h-2 w-8 rounded-full transition-colors duration-200"
                        style={{ backgroundColor: focusedClinic.accent }}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#0A2540]/80">
                      {t(focusedClinic.phasePreviewKey)}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* End Column: Staggered 3-Clinic Asymmetric List */}
            <Stagger
              direction="start"
              stagger={0.1}
              className="lg:col-span-7 flex flex-col justify-between divide-y divide-[#0A2540]/12 border-t border-b border-[#0A2540]/12"
            >
              {dept.clinics.map((clinic) => {
                const isSelected = clinic.slug === selectedDentalSlug;
                return (
                  <div
                    key={clinic.slug}
                    data-stagger-item
                    className={`group/card py-5 sm:py-6 transition-[transform,background-color,box-shadow] duration-200 ease-out hover:-translate-y-0.5 focus-within:-translate-y-0.5 active:scale-[0.995] ${
                      isSelected
                        ? 'bg-[#F6F9FB]/90 -mx-3 px-3 sm:-mx-4 sm:px-4 rounded-xl shadow-[0_8px_24px_-16px_rgba(10,37,64,0.18)]'
                        : ''
                    }`}
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => setSelectedDentalSlug(clinic.slug)}
                        className="text-start flex-1 space-y-2 focus-visible:rounded-md"
                      >
                        <div className="flex items-center gap-3 text-xs font-medium text-[#0A2540]/60">
                          <span className="tabular-nums font-semibold text-[#0A2540]">
                            {clinic.index}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {clinic.status === 'live'
                              ? t('departmentsSection.liveLabel')
                              : t('departmentsSection.comingSoonLabel')}
                          </span>
                          <span
                            className="inline-block h-1.5 w-6 rounded-full"
                            style={{ backgroundColor: clinic.accent }}
                            aria-hidden="true"
                          />
                        </div>

                        <h4 className="font-heading text-lg sm:text-xl font-bold text-[#0A2540]">
                          {t(clinic.titleKey)}
                        </h4>

                        <p className="text-sm font-medium text-[#158C9B]">
                          {t(clinic.taglineKey)}
                        </p>

                        <p className="text-sm leading-relaxed text-[#0A2540]/75">
                          {t(clinic.descriptionKey)}
                        </p>

                        <ul className="pt-1 flex flex-wrap gap-x-4 gap-y-1 text-xs text-[#0A2540]/70">
                          {clinic.highlightsKeys.map((hKey, i) => (
                            <li key={hKey}>
                              {i > 0 && <span className="me-3 text-[#0A2540]/30">/</span>}
                              {t(hKey)}
                            </li>
                          ))}
                        </ul>
                      </button>

                      <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2 shrink-0 pt-1">
                        <Link
                          href={`/clinics/${clinic.slug}`}
                          className="group inline-flex min-h-[44px] items-center gap-1.5 rounded-lg border border-[#0A2540]/15 bg-[#F6F9FB] px-4 py-2 text-xs sm:text-sm font-semibold text-[#0A2540] transition-[background-color,border-color,transform] duration-150 hover:border-[#0A2540]/40 hover:bg-[#DFF4F1]/60 active:scale-[0.97] whitespace-nowrap"
                        >
                          <span>{t('departmentsSection.exploreClinic')}</span>
                          <CornerArrow className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5 group-hover:-translate-y-0.5 group-focus-visible:translate-x-0.5 rtl:group-focus-visible:-translate-x-0.5 group-focus-visible:-translate-y-0.5" />
                        </Link>
                      </div>
                    </div>
                  </div>
                );
              })}
            </Stagger>
          </div>
        </RevealOnScroll>
      );
    }

    if (dept.layoutVariant === 'dermatology-pillars') {
      const dermClinic = dept.clinics[0];
      const pillars = dermClinic?.pillars ?? [];
      const currentPillar =
        pillars.find((p) => p.id === activeDermPillar) ?? pillars[0];

      return (
        <RevealOnScroll
          key={dept.id}
          direction="start"
          distance={32}
          duration={0.75}
          className="rounded-2xl bg-[#0A2540] text-[#F6F9FB] p-5 sm:p-8 lg:p-10 border border-[#0A2540] transition-transform duration-200 hover:-translate-y-0.5 focus-within:-translate-y-0.5"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Interactive Skin / Body / Hair Copy Side */}
            <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
              <div className="space-y-3">
                <p
                  className="text-xs sm:text-sm font-semibold"
                  style={{ color: '#F2A7A0' }}
                >
                  {t(dept.eyebrowKey)}
                </p>
                <h3 className="font-heading text-2xl sm:text-3xl font-bold text-balance">
                  {t(dept.titleKey)}
                </h3>
                <p className="text-sm sm:text-base leading-relaxed text-[#F6F9FB]/78 max-w-2xl">
                  {t(dept.descriptionKey)}
                </p>
              </div>

              {/* Interactive Pillar Switcher */}
              {pillars.length > 0 && (
                <div className="space-y-4">
                  <div
                    role="tablist"
                    aria-label={t(dept.titleKey)}
                    className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-[#133252] p-1.5 border border-[#F6F9FB]/10"
                  >
                    {pillars.map((pillar) => {
                      const active = pillar.id === activeDermPillar;
                      return (
                        <button
                          key={pillar.id}
                          type="button"
                          role="tab"
                          aria-selected={active}
                          onClick={() => setActiveDermPillar(pillar.id)}
                          className={`min-h-[40px] rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-[background-color,color,transform] duration-150 active:scale-[0.97] whitespace-nowrap ${
                            active
                              ? 'bg-[#F2A7A0] text-[#0A2540]'
                              : 'text-[#F6F9FB]/75 hover:text-[#F6F9FB]'
                          }`}
                        >
                          {t(pillar.titleKey)}
                        </button>
                      );
                    })}
                  </div>

                  {currentPillar && (
                    <div
                      key={currentPillar.id}
                      role="tabpanel"
                      className="sana-panel-enter rounded-xl border border-[#F6F9FB]/14 bg-[#133252]/70 p-5 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <h4 className="font-heading text-lg font-semibold text-[#F6F9FB]">
                          {t(currentPillar.titleKey)}
                        </h4>
                        <span className="text-xs text-[#F2A7A0]">
                          {dermClinic?.status === 'live'
                            ? t('departmentsSection.liveLabel')
                            : t('departmentsSection.comingSoonLabel')}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-[#F6F9FB]/80">
                        {t(currentPillar.descriptionKey)}
                      </p>
                    </div>
                  )}
                </div>
              )}

              {dermClinic && (
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <Link
                    href={`/clinics/${dermClinic.slug}`}
                    className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#F2A7A0] px-5 py-2.5 text-sm font-semibold text-[#0A2540] transition-[opacity,transform] duration-150 hover:opacity-92 active:scale-[0.98] whitespace-nowrap"
                  >
                    <span>{t('departmentsSection.exploreClinic')}</span>
                    <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 group-focus-visible:translate-x-1 rtl:group-focus-visible:-translate-x-1" />
                  </Link>

                  <Link
                    href={`/contact?clinic=${dermClinic.slug}#book`}
                    className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-[#F6F9FB]/20 px-5 py-2.5 text-sm font-semibold text-[#F6F9FB] transition-[background-color,transform] duration-150 hover:bg-[#F6F9FB]/10 active:scale-[0.98] whitespace-nowrap"
                  >
                    {t('departmentsSection.bookClinic')}
                  </Link>
                </div>
              )}
            </div>

            {/* Dermatology Suite Visual */}
            <div className="lg:col-span-5 order-1 lg:order-2">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#F6F9FB]/14 bg-[#133252]">
                {dept.imageSrc && (
                  <ParallaxLayer speed={6} className="relative h-[112%] w-full -top-[6%]">
                    <Image
                      src={dept.imageSrc}
                      alt={t(dept.imageAltKey ?? dept.titleKey)}
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover"
                    />
                  </ParallaxLayer>
                )}
              </div>
            </div>
          </div>
        </RevealOnScroll>
      );
    }

    // Scalable Future Department Band (and any newly added department)
    return (
      <RevealOnScroll
        key={dept.id}
        className="rounded-2xl border border-dashed border-[#0A2540]/20 bg-[#DFF4F1]/45 px-6 py-6 sm:px-8 sm:py-7 flex flex-col md:flex-row md:items-center justify-between gap-4 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 focus-within:-translate-y-0.5"
      >
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-semibold text-[#158C9B]">
            {t(dept.eyebrowKey)}
          </p>
          <h3 className="font-heading text-xl font-bold text-[#0A2540]">
            {t(dept.titleKey)}
          </h3>
          <p className="text-sm text-[#0A2540]/75 leading-relaxed">
            {t(dept.descriptionKey)}
          </p>
        </div>

        <Link
          href="/contact#book"
          className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#0A2540]/18 bg-[#F6F9FB] px-5 py-2.5 text-xs sm:text-sm font-semibold text-[#0A2540] transition-[border-color,transform] duration-150 hover:border-[#0A2540]/40 active:scale-[0.98] whitespace-nowrap self-start md:self-center shrink-0"
        >
          {t('departmentsSection.bookClinic')}
        </Link>
      </RevealOnScroll>
    );
  };

  return (
    <section id="departments" className="bg-[#F6F9FB] py-16 md:py-24 overflow-hidden">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10 md:space-y-12">
        <div className="max-w-2xl space-y-3">
          <RevealOnScroll>
            <p className="text-xs sm:text-sm font-semibold text-[#158C9B]">
              {t('departmentsSection.kicker')}
            </p>
          </RevealOnScroll>
          <SplitReveal
            as="h2"
            text={t('departmentsSection.headline')}
            className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A2540] text-balance"
          />
          <RevealOnScroll delay={0.08}>
            <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/75">
              {t('departmentsSection.subtitle')}
            </p>
          </RevealOnScroll>
        </div>

        <div className="space-y-8 md:space-y-10">
          {departments.map((dept) => renderDepartment(dept))}
        </div>
      </div>
    </section>
  );
}
