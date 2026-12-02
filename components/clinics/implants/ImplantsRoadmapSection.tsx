'use client';

import React, { useEffect, useRef } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ClinicPageConfig } from '@/data/clinics/types';
import { implantsExtraConfig } from '@/data/clinics/implants';
import { useMotionSettings } from '@/lib/motion';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { SplitReveal } from '@/components/motion/SplitReveal';

gsap.registerPlugin(ScrollTrigger);

interface ImplantsRoadmapSectionProps {
  config: ClinicPageConfig;
  sectionId?: string;
}

export function ImplantsRoadmapSection({
  config,
  sectionId = 'roadmap',
}: ImplantsRoadmapSectionProps) {
  const t = useTranslations();
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const { reducedMotion } = useMotionSettings();
  const { roadmap } = implantsExtraConfig;

  const sectionRef = useRef<HTMLElement>(null);
  const desktopPathRef = useRef<SVGPathElement>(null);
  const mobilePathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (reducedMotion) {
      if (desktopPathRef.current) desktopPathRef.current.style.strokeDashoffset = '0';
      if (mobilePathRef.current) mobilePathRef.current.style.strokeDashoffset = '0';
      return;
    }

    const ctx = gsap.context(() => {
      [desktopPathRef.current, mobilePathRef.current].forEach((p) => {
        if (!p) return;
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(p, {
          strokeDashoffset: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 68%',
            end: 'bottom 68%',
            scrub: 0.65,
          },
        });
      });

      gsap.fromTo(
        '.roadmap-node',
        { opacity: 0.35, y: 12 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 66%',
            end: 'center 52%',
            scrub: 0.5,
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  const orderedMilestones = isRtl ? [...roadmap.milestones] : roadmap.milestones;

  return (
    <section
      id={sectionId}
      ref={sectionRef}
      className="relative z-20 shrink-0 scroll-mt-28 md:scroll-mt-32 bg-[#FFFFFF] border-b border-[#0A2540]/8 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-3 max-w-2xl">
          <RevealOnScroll>
            <p
              className="text-xs sm:text-sm font-semibold"
              style={{ color: config.accentDeepText }}
            >
              {t(roadmap.kickerKey)}
            </p>
          </RevealOnScroll>
          <SplitReveal
            as="h2"
            text={t(roadmap.headlineKey)}
            className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A2540] text-balance"
          />
          <RevealOnScroll delay={0.08}>
            <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/75">
              {t(roadmap.subtitleKey)}
            </p>
          </RevealOnScroll>
        </div>

        {/* Desktop Horizontal/Diagonal Winding S-Curve Roadmap */}
        <div className="hidden lg:block relative pt-6 pb-4">
          <svg
            viewBox="0 0 1120 220"
            className={`w-full h-auto block select-none ${isRtl ? '-scale-x-100' : ''}`}
            aria-hidden="true"
          >
            {/* Subtle track path */}
            <path
              d="M 60 110 C 165 30, 240 30, 325 110 C 415 195, 505 195, 595 110 C 685 30, 775 30, 865 110 C 940 180, 1005 170, 1060 110"
              fill="none"
              stroke="#0A2540"
              strokeOpacity="0.12"
              strokeWidth="2.5"
              strokeDasharray="6 6"
            />
            {/* Animated steel-blue winding S-curve */}
            <path
              ref={desktopPathRef}
              d="M 60 110 C 165 30, 240 30, 325 110 C 415 195, 505 195, 595 110 C 685 30, 775 30, 865 110 C 940 180, 1005 170, 1060 110"
              fill="none"
              stroke="#2B5282"
              strokeWidth="3"
              strokeLinecap="round"
            />
            {/* Milestone anchor circles along the path */}
            {[
              { x: 60, y: 110, waiting: false },
              { x: 248, y: 60, waiting: false },
              { x: 455, y: 174, waiting: false },
              { x: 660, y: 66, waiting: false },
              { x: 865, y: 110, waiting: true },
              { x: 1060, y: 110, waiting: false },
            ].map((pt, idx) => (
              <g key={idx}>
                {pt.waiting && (
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r="18"
                    fill="#EAF1FA"
                    stroke="#8DB4E2"
                    strokeWidth="2"
                    strokeDasharray="4 4"
                  />
                )}
                <circle
                  cx={pt.x}
                  cy={pt.y}
                  r="11"
                  fill={pt.waiting ? '#2B5282' : '#0A2540'}
                  stroke="#8DB4E2"
                  strokeWidth="2.5"
                />
              </g>
            ))}
          </svg>

          <div className="grid grid-cols-6 gap-4 mt-4">
            {orderedMilestones.map((item, idx) => (
              <article
                key={item.index}
                className={`roadmap-node rounded-2xl border p-4 space-y-2 transition-colors ${
                  item.isWaiting
                    ? 'border-[#8DB4E2] bg-[#EAF1FA]/65'
                    : 'border-[#0A2540]/12 bg-[#F6F9FB]/75'
                } ${idx % 2 === 1 ? 'mt-4' : ''}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold tabular-nums text-[#2B5282]">
                    {item.index}
                  </span>
                </div>
                <h3 className="font-heading text-base font-bold text-[#0A2540]">
                  {t(item.titleKey)}
                </h3>
                <p className="text-[11px] font-semibold text-[#2B5282]">
                  {item.isWaiting ? t(roadmap.waitingLabelKey) : t(item.durationKey)}
                </p>
                <p className="text-xs leading-relaxed text-[#0A2540]/75">
                  {t(item.descriptionKey)}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Mobile & Tablet Vertical Winding Path */}
        <div className="lg:hidden relative ps-10 space-y-5">
          <svg
            viewBox="0 0 40 600"
            preserveAspectRatio="none"
            className="pointer-events-none absolute start-1 top-3 bottom-3 w-7 h-[calc(100%-1.5rem)]"
            aria-hidden="true"
          >
            <path
              d="M 20 8 C 32 70, 8 130, 20 200 C 32 270, 8 330, 20 400 C 32 470, 8 530, 20 592"
              fill="none"
              stroke="#0A2540"
              strokeOpacity="0.12"
              strokeWidth="2.5"
              strokeDasharray="5 5"
            />
            <path
              ref={mobilePathRef}
              d="M 20 8 C 32 70, 8 130, 20 200 C 32 270, 8 330, 20 400 C 32 470, 8 530, 20 592"
              fill="none"
              stroke="#2B5282"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </svg>

          {orderedMilestones.map((item) => (
            <article
              key={item.index}
              className={`roadmap-node relative rounded-2xl border p-4 sm:p-5 space-y-1.5 ${
                item.isWaiting
                  ? 'border-[#8DB4E2] bg-[#EAF1FA]/65'
                  : 'border-[#0A2540]/12 bg-[#F6F9FB]/85'
              }`}
            >
              <span
                aria-hidden="true"
                className={`absolute -start-[34px] top-5 h-3.5 w-3.5 rounded-full border-2 border-[#8DB4E2] ${
                  item.isWaiting ? 'bg-[#2B5282] ring-4 ring-[#EAF1FA]' : 'bg-[#0A2540]'
                }`}
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold tabular-nums text-[#2B5282]">
                  {item.index} · {t(item.titleKey)}
                </span>
                <span className="text-[11px] font-semibold text-[#2B5282]">
                  {item.isWaiting ? t(roadmap.waitingLabelKey) : t(item.durationKey)}
                </span>
              </div>
              <p className="text-xs sm:text-sm leading-relaxed text-[#0A2540]/78">
                {t(item.descriptionKey)}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
