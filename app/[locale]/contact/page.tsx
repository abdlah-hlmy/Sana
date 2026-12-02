import React from 'react';
import Image from 'next/image';
import type { Metadata } from 'next';
import { getTranslations, setRequestLocale } from 'next-intl/server';
import {
  Car,
  Clock,
  HeartPulse,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  CheckCircle2,
} from 'lucide-react';
import { buildLocaleMetadata } from '@/lib/seo';
import { ContactForm } from '@/components/contact/ContactForm';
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
    path: '/contact',
    title: t('contactTitle'),
    description: t('contactDescription'),
  });
}

export default async function ContactPage({
  params,
  searchParams,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ clinic?: string }>;
}) {
  const { locale } = await params;
  const { clinic } = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations({ locale, namespace: 'contact' });

  const arrivalAmenities = [
    {
      id: 'valet',
      icon: Car,
      title: t('arrival.items.valet.title'),
      desc: t('arrival.items.valet.desc'),
    },
    {
      id: 'checkin',
      icon: CheckCircle2,
      title: t('arrival.items.checkin.title'),
      desc: t('arrival.items.checkin.desc'),
    },
    {
      id: 'accessibility',
      icon: ShieldCheck,
      title: t('arrival.items.accessibility.title'),
      desc: t('arrival.items.accessibility.desc'),
    },
    {
      id: 'urgent',
      icon: HeartPulse,
      title: t('arrival.items.urgent.title'),
      desc: t('arrival.items.urgent.desc'),
    },
  ];

  return (
    <>
      {/* Primary Booking & Reception Info Section */}
      <section className="bg-[#F6F9FB] pt-12 pb-16 md:pt-20 md:pb-24 border-b border-[#0A2540]/8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          <MotionReveal className="max-w-2xl space-y-4">
            <div className="flex items-center gap-2.5">
              <span
                className="h-2 w-8 rounded-full bg-[#2EC4D6]"
                aria-hidden="true"
              />
              <p className="text-xs sm:text-sm font-semibold text-[#158C9B]">
                {t('kicker')}
              </p>
            </div>
            <h1
              className="font-heading font-bold tracking-tight text-[#0A2540] text-balance leading-[1.15]"
              style={{ fontSize: 'clamp(2.1rem, 4vw, 3.4rem)' }}
            >
              {t('headline')}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-[#0A2540]/75">
              {t('subtitle')}
            </p>
          </MotionReveal>

          <div
            id="book"
            className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
          >
            {/* Professional Booking Form with Custom Selects */}
            <MotionReveal className="lg:col-span-7">
              <ContactForm initialClinicSlug={clinic} />
            </MotionReveal>

            {/* Reception Info & Location Card */}
            <MotionReveal delay={0.08} className="lg:col-span-5 space-y-6">
              <div className="rounded-3xl border border-[#0A2540]/12 bg-[#FFFFFF] p-6 sm:p-8 shadow-[0_24px_60px_-24px_rgba(10,37,64,0.08)] space-y-6">
                {/* Working Hours */}
                <div className="space-y-2 pb-5 border-b border-[#0A2540]/10">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#158C9B]">
                    <Clock className="h-4 w-4" />
                    <span>{t('info.hoursTitle')}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-[#0A2540]">
                    <span>{t('info.hoursRow1Label')}</span>
                    <span className="font-semibold tabular-nums">
                      {t('info.hoursRow1Value')}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-sm text-[#0A2540]/65">
                    <span>{t('info.hoursRow2Label')}</span>
                    <span>{t('info.hoursRow2Value')}</span>
                  </div>
                </div>

                {/* Direct Communications */}
                <div className="space-y-4 pb-5 border-b border-[#0A2540]/10">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#158C9B]">
                      <Phone className="h-4 w-4" />
                      <span>{t('info.phoneTitle')}</span>
                    </div>
                    <a
                      href="tel:+966110000000"
                      dir="ltr"
                      className="inline-block text-base font-semibold tabular-nums text-[#0A2540] transition-colors hover:text-[#158C9B]"
                    >
                      {t('info.phoneValue')}
                    </a>
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#158C9B]">
                      <MessageCircle className="h-4 w-4" />
                      <span>{t('info.whatsappTitle')}</span>
                    </div>
                    <a
                      href="https://wa.me/966500000000"
                      target="_blank"
                      rel="noopener noreferrer"
                      dir="ltr"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#0A2540]/15 bg-[#DFF4F1] px-4 py-2 text-sm font-semibold tabular-nums text-[#0A2540] transition-colors hover:bg-[#ccece7]"
                    >
                      <span>{t('info.whatsappValue')}</span>
                    </a>
                  </div>
                </div>

                {/* Address & Schematic Map */}
                <div className="space-y-3">
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#158C9B]">
                      <MapPin className="h-4 w-4" />
                      <span>{t('info.addressTitle')}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#0A2540]/80">
                      {t('info.addressValue')}
                    </p>
                  </div>

                  {/* Clean SVG Map Schematic Placeholder */}
                  <div className="relative overflow-hidden rounded-2xl border border-[#0A2540]/12 bg-[#0A2540] p-4 text-[#F6F9FB]">
                    <svg
                      viewBox="0 0 360 140"
                      className="w-full h-32 opacity-85"
                      fill="none"
                      aria-hidden="true"
                    >
                      <path
                        d="M0 36 H360 M0 92 H360 M85 0 V140 M210 0 V140 M295 0 V140"
                        stroke="rgba(246,249,251,0.14)"
                        strokeWidth="1"
                      />
                      <path
                        d="M30 140 L160 0"
                        stroke="#2EC4D6"
                        strokeOpacity="0.5"
                        strokeWidth="3"
                      />
                      <circle cx="152" cy="68" r="16" fill="#2EC4D6" fillOpacity="0.2" />
                      <circle cx="152" cy="68" r="6" fill="#2EC4D6" />
                    </svg>
                    <div className="mt-2 flex flex-col gap-0.5 text-xs">
                      <span className="font-semibold text-[#2EC4D6]">
                        {t('info.mapDistrict')}
                      </span>
                      <span className="text-[#F6F9FB]/70">{t('info.mapLabel')}</span>
                    </div>
                  </div>
                </div>
              </div>
            </MotionReveal>
          </div>
        </div>
      </section>

      {/* NEW SECTION: Arrival Experience & Amenities */}
      <section className="bg-[#EDF3F7]/50 py-16 md:py-24 border-b border-[#0A2540]/8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Narrative & Heading */}
            <MotionReveal className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <span
                  className="h-2 w-8 rounded-full bg-[#158C9B]"
                  aria-hidden="true"
                />
                <p className="text-xs sm:text-sm font-semibold text-[#158C9B]">
                  {t('arrival.kicker')}
                </p>
              </div>
              <h2 className="font-heading text-2xl sm:text-4xl font-bold tracking-tight text-[#0A2540] text-balance">
                {t('arrival.headline')}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/75">
                {t('arrival.subtitle')}
              </p>
            </MotionReveal>

            {/* Reception Lounge Photo */}
            <MotionReveal delay={0.06} className="lg:col-span-6">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#0A2540]/12 bg-[#DFF4F1] shadow-[0_24px_60px_-24px_rgba(10,37,64,0.12)]">
                <Image
                  src="/images/sana-dental-suite.jpg"
                  alt={t('arrival.imageAlt')}
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0A2540]/55 to-transparent"
                />
              </div>
            </MotionReveal>
          </div>

          {/* 4 Amenity Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {arrivalAmenities.map((item, idx) => {
              const Icon = item.icon;
              return (
                <MotionReveal
                  key={item.id}
                  delay={idx * 0.05}
                  className="rounded-2xl border border-[#0A2540]/10 bg-[#FFFFFF] p-6 space-y-3 transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#DFF4F1] text-[#158C9B]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-heading text-base font-bold text-[#0A2540]">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#0A2540]/70">
                    {item.desc}
                  </p>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
