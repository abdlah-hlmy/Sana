'use client';

import React, { useMemo, useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  HeartHandshake,
  ShieldCheck,
  Stethoscope,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { getAllClinics } from '@/data/departments';
import { Link } from '@/i18n/navigation';

interface SpecialtyMeta {
  doctorNameAr: string;
  doctorNameEn: string;
  doctorRoleAr: string;
  doctorRoleEn: string;
  doctorAvatar: string;
  featurePillAr: string;
  featurePillEn: string;
  highlightsAr: string[];
  highlightsEn: string[];
  suiteImage: string;
  suiteAltAr: string;
  suiteAltEn: string;
}

const SPECIALTY_META: Record<string, SpecialtyMeta> = {
  dentistry: {
    doctorNameAr: 'د. فهد العتيبي',
    doctorNameEn: 'Dr. Fahad Al-Otaibi',
    doctorRoleAr: 'استشاري طب الأسنان العام والترميمي',
    doctorRoleEn: 'Consultant, Restorative & General Dentistry',
    doctorAvatar: '/images/doctor-dentistry.jpg',
    featurePillAr: 'فحص رقمي وتجميل الأسنان',
    featurePillEn: 'Digital & Cosmetic Dentistry',
    highlightsAr: [
      'فحص سريري وتصوير رقمي دقيق',
      'حشوات تجميلية وتبييض متطور',
      'خطة علاج مخصصة وشفافة',
    ],
    highlightsEn: [
      'Comprehensive digital dental exam',
      'Esthetic restorations & laser whitening',
      'Customized and clear treatment plan',
    ],
    // صورة أسنان طبيعية وصحية
    suiteImage: '/images/dentistry-smile-natural.jpg',
    suiteAltAr: 'صورة أسنان طبيعية وصحية بمجمع عيادات سَنا الطبي',
    suiteAltEn: 'Natural healthy teeth and smile at Sana Medical Complex',
  },
  implants: {
    doctorNameAr: 'د. طارق المنصور',
    doctorNameEn: 'Dr. Tariq Al-Mansoor',
    doctorRoleAr: 'استشاري جراحة وزراعة الأسنان',
    doctorRoleEn: 'Consultant Implantologist',
    doctorAvatar: '/images/doctor-implants.jpg',
    featurePillAr: 'دعامة زراعة وغرسات متطورة',
    featurePillEn: 'Implant Abutments & Titanium Fixtures',
    highlightsAr: [
      'تخطيط جراحي دقيق بنظام الملاحة',
      'دعامة وغرسة تحافظ على عظام الفك',
      'ثبات دائم ومظهر يطابق السن الطبيعي',
    ],
    highlightsEn: [
      'Precision guided computer planning',
      'Bone-preserving titanium implant abutment',
      'Permanent stability with natural look',
    ],
    // صورة دعامة زراعة الأسنان
    suiteImage: '/images/implants-single-after.jpg',
    suiteAltAr: 'دعامة زراعة الأسنان والغرسة التيتانيوم بمجمع عيادات سَنا',
    suiteAltEn: 'Dental implant titanium abutment and crown at Sana',
  },
  braces: {
    doctorNameAr: 'د. فيصل الشمري',
    doctorNameEn: 'Dr. Faisal Al-Shammari',
    doctorRoleAr: 'استشاري تقويم وتعديل الأسنان',
    doctorRoleEn: 'Orthodontic Consultant',
    doctorAvatar: '/images/doctor-braces.jpg',
    featurePillAr: 'تقويم معدني وتعديل الابتسامة',
    featurePillEn: 'Precision Metallic Braces',
    highlightsAr: [
      'حاصرات تقويم معدنية دقيقة ومتطورة',
      'محاكاة وتخطيط ثلاثي الأبعاد لحركة الأسنان',
      'متابعة دورية مرنة تضمن ثبات النتيجة',
    ],
    highlightsEn: [
      'Precision metallic bracket systems',
      '3D simulation of teeth alignment',
      'Flexible follow-ups ensuring stability',
    ],
    // صورة أسنان عليها تقويم معدني
    suiteImage: '/images/braces-metal-teeth.jpg',
    suiteAltAr: 'صورة أسنان عليها تقويم معدني دقيق في مجمع سَنا الطبي',
    suiteAltEn: 'Teeth with metallic orthodontic braces at Sana Medical Complex',
  },
  dermatology: {
    doctorNameAr: 'د. نورة السبيعي',
    doctorNameEn: 'Dr. Noura Al-Subaie',
    doctorRoleAr: 'استشارية الأمراض الجلدية والتجميل',
    doctorRoleEn: 'Dermatology & Laser Consultant',
    doctorAvatar: '/images/doctor-dermatology.jpg',
    featurePillAr: 'نضارة وعناية متقدمة بالبشرة',
    featurePillEn: 'Skin Radiance & Clinical Care',
    highlightsAr: [
      'بروتوكولات نضارة وترطيب مكثف للبشرة',
      'أحدث تقنيات الليزر والعناية الطبية',
      'إشراف استشاري مباشر لنتائج طبيعية',
    ],
    highlightsEn: [
      'Intensive skin hydration & radiance protocols',
      'Certified dermatology lasers and care',
      'Direct consultant care for healthy skin',
    ],
    // صورة نضارة وصحة البشرة (فتاة محجبة وبشرة نضرة)
    suiteImage: '/images/sana-dermatology-skin.jpg',
    suiteAltAr: 'صورة نضارة وصحة البشرة في مجمع سَنا الطبي',
    suiteAltEn: 'Radiant healthy skin and clinical dermatology at Sana',
  },
};

export function HeroVisual() {
  const t = useTranslations();
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const clinics = useMemo(() => getAllClinics(), []);
  const [activeIndex, setActiveIndex] = useState(0);
  const activeClinic = clinics[activeIndex] ?? clinics[0];

  const meta =
    SPECIALTY_META[activeClinic.slug] ?? SPECIALTY_META.dentistry;

  return (
    <div className="relative w-full">
      {/* Warm ambient aura behind the clinical showcase */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 sm:-inset-6 rounded-[36px] opacity-80"
        style={{
          background:
            'radial-gradient(ellipse at 35% 30%, rgba(46, 196, 214, 0.16) 0%, rgba(223, 244, 241, 0.38) 50%, transparent 78%)',
        }}
      />

      {/* Main Sanctuary Clinical Showcase Card */}
      <div className="relative flex flex-col justify-between overflow-hidden rounded-3xl border border-[#0A2540]/10 bg-gradient-to-br from-[#FFFFFF] via-[#F8FCFD] to-[#EDF7F8] shadow-[0_24px_50px_-20px_rgba(21,140,155,0.14),0_10px_24px_-10px_rgba(10,37,64,0.05)]">
        {/* Top Clinical Sanctuary Bar with Updated Calm Medical Wording */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 sm:px-6 pt-4 sm:pt-5 pb-3 border-b border-[#0A2540]/6 bg-white/92 md:bg-white/75 md:backdrop-blur-sm">
          <div className="flex items-center gap-2.5">
            <span className="sana-status-pulse relative flex h-2 w-2 shrink-0">
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#158C9B]" />
            </span>
            <span className="text-xs sm:text-sm font-semibold text-[#0A2540]">
              {isRtl
                ? 'عناية طبية متكاملة تحت سقف واحد'
                : 'Integrated Medical Care Under One Roof'}
            </span>
          </div>

          <div className="flex items-center gap-1.5 self-start sm:self-auto rounded-full bg-[#DFF4F1]/80 px-2.5 py-1 text-[11px] font-semibold text-[#158C9B] border border-[#158C9B]/15">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>
              {isRtl
                ? 'استشارة دقيقة · مواعيد بدون انتظار'
                : 'Expert Consultation · Zero Long Waits'}
            </span>
          </div>
        </div>

        {/* Centerpiece: Real Department Feature Image */}
        <div className="p-3.5 sm:p-5">
          <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#0A2540]/8 bg-[#EDF3F7]">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeClinic.slug}
                initial={{ opacity: 0, scale: 1.02 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.4, ease: 'easeOut' }}
                className="relative h-full w-full"
              >
                <Image
                  src={meta.suiteImage}
                  alt={isRtl ? meta.suiteAltAr : meta.suiteAltEn}
                  fill
                  loading="eager"
                  fetchPriority="high"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />

                {/* Soft daylight gradient overlay for readable text */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#0A2540]/85 via-[#0A2540]/25 to-transparent"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-[#0A2540]/35 via-transparent to-transparent rtl:bg-gradient-to-l"
                />

                {/* Bottom Overlay: Consultant Doctor Details & Feature Badge */}
                <div className="absolute bottom-3 sm:bottom-4 inset-x-3 sm:inset-x-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2.5 text-[#F6F9FB]">
                  {/* Doctor badge with authentic avatar */}
                  <div className="flex items-center gap-2.5 rounded-xl bg-[#0A2540]/92 md:bg-[#0A2540]/88 md:backdrop-blur-md p-2 sm:p-2.5 border border-white/15 max-w-[55%] shadow-md">
                    <div className="relative h-10 w-10 sm:h-11 sm:w-11 rounded-lg overflow-hidden border border-[#2EC4D6]/50 shrink-0 bg-[#0A2540]">
                      <Image
                        src={meta.doctorAvatar}
                        alt={isRtl ? meta.doctorNameAr : meta.doctorNameEn}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 space-y-0.5">
                      <div className="flex items-center gap-1.5">
                        <p className="text-xs sm:text-sm font-bold text-white truncate">
                          {isRtl ? meta.doctorNameAr : meta.doctorNameEn}
                        </p>
                        <span className="inline-flex items-center gap-1 rounded bg-[#158C9B]/30 px-1.5 py-0.5 text-[10px] text-[#DFF4F1] font-semibold">
                          <CheckCircle2 className="h-3 w-3 text-[#2EC4D6]" />
                          <span>{isRtl ? 'معتمد' : 'Verified'}</span>
                        </span>
                      </div>
                      <p className="text-[11px] text-[#F6F9FB]/80 truncate">
                        {isRtl ? meta.doctorRoleAr : meta.doctorRoleEn}
                      </p>
                    </div>
                  </div>

                  {/* Specialty Highlight Pill */}
                  <div className="hidden sm:inline-flex max-w-[43%] items-center gap-1.5 rounded-lg bg-white/95 md:bg-white/92 md:backdrop-blur-md px-3 py-1.5 text-xs font-semibold text-[#0A2540] shadow-sm border border-white/80">
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#158C9B]" />
                    <span className="line-clamp-2 break-words leading-snug">
                      {isRtl ? meta.featurePillAr : meta.featurePillEn}
                    </span>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* 4 Specialty Selector Tabs — Warm, Tactile & Human */}
        <div className="px-3.5 sm:px-5 pb-3">
          <div
            role="tablist"
            aria-label={t('hero.visualTabsLabel')}
            className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-[#FFFFFF] border border-[#0A2540]/8 shadow-inner"
          >
            {clinics.map((clinic, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={clinic.slug}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative min-h-[42px] sm:min-h-[44px] rounded-xl px-2.5 py-2 text-xs font-bold transition-all duration-200 flex items-center justify-center gap-2 border text-center ${
                    isSelected
                      ? 'bg-[#DFF4F1] text-[#0A2540] border-[#158C9B]/35 shadow-sm'
                      : 'bg-transparent text-[#0A2540]/68 border-transparent hover:text-[#0A2540] hover:bg-[#F6F9FB]'
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full shrink-0 transition-transform duration-200"
                    style={{
                      backgroundColor: clinic.accent,
                      transform: isSelected ? 'scale(1.2)' : 'scale(1)',
                    }}
                    aria-hidden="true"
                  />
                  <span className="truncate">{t(clinic.shortTitleKey)}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Clinic Summary Strip — Calming Clinical Reassurance */}
        <div className="px-3.5 sm:px-5 pb-4 sm:pb-5 space-y-3">
          <div className="rounded-2xl border border-[#0A2540]/8 bg-[#FFFFFF] p-3.5 sm:p-4 shadow-sm space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#0A2540]/6 pb-3">
              <div className="space-y-0.5">
                <div className="flex items-center gap-2">
                  <span
                    className="h-1.5 w-6 rounded-full"
                    style={{ backgroundColor: activeClinic.accent }}
                    aria-hidden="true"
                  />
                  <h3 className="font-heading text-sm sm:text-base font-bold text-[#0A2540]">
                    {t(activeClinic.titleKey)}
                  </h3>
                </div>
                <p className="text-xs text-[#0A2540]/72 line-clamp-1">
                  {t(activeClinic.taglineKey)}
                </p>
              </div>

              <Link
                href={`/clinics/${activeClinic.slug}`}
                className="group inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-lg bg-[#0A2540] px-4 py-2 text-xs font-semibold text-[#F6F9FB] transition-[background-color,transform] duration-150 hover:bg-[#133252] active:scale-[0.98] whitespace-nowrap self-start sm:self-center shrink-0"
              >
                <span>{t('departmentsSection.exploreClinic')}</span>
                <ArrowIcon className="h-3.5 w-3.5 text-[#2EC4D6] transition-transform duration-150 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
              </Link>
            </div>

            {/* Reassuring Clinical Highlight Points */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-0.5">
              {(isRtl ? meta.highlightsAr : meta.highlightsEn).map(
                (point, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 text-[11px] sm:text-xs text-[#0A2540]/85 font-medium"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#158C9B] shrink-0" />
                    <span className="truncate">{point}</span>
                  </div>
                )
              )}
            </div>
          </div>

          {/* Calm Medical Guarantee Footnote */}
          <div className="flex items-center justify-between px-1 text-[11px] text-[#0A2540]/60">
            <div className="flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#158C9B]" />
              <span>
                {isRtl
                  ? 'مواعيد دقيقة بلا انتظار طويل'
                  : 'Punctual appointments, zero long waits'}
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <HeartHandshake className="h-3.5 w-3.5 text-[#158C9B]" />
              <span>
                {isRtl
                  ? 'عناية متكاملة تحت سقف واحد'
                  : 'Integrated care under one serene roof'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroVisual;
