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

interface ImplantsAnatomySectionProps {
  config: ClinicPageConfig;
}

export function ImplantsAnatomySection({ config }: ImplantsAnatomySectionProps) {
  const t = useTranslations();
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const { reducedMotion } = useMotionSettings();
  const { anatomy } = implantsExtraConfig;

  const sectionRef = useRef<HTMLElement>(null);
  const crownRef = useRef<SVGGElement>(null);
  const abutmentRef = useRef<SVGGElement>(null);
  const postRef = useRef<SVGGElement>(null);
  const leader0Ref = useRef<SVGPathElement>(null);
  const leader1Ref = useRef<SVGPathElement>(null);
  const leader2Ref = useRef<SVGPathElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    if (reducedMotion) {
      if (crownRef.current) gsap.set(crownRef.current, { y: 0, opacity: 1 });
      if (abutmentRef.current) gsap.set(abutmentRef.current, { y: 0, opacity: 1 });
      if (postRef.current) gsap.set(postRef.current, { y: 0, opacity: 1 });
      [leader0Ref.current, leader1Ref.current, leader2Ref.current].forEach((p) => {
        if (p) p.style.strokeDashoffset = '0';
      });
      return;
    }

    const ctx = gsap.context(() => {
      const leaders = [leader0Ref.current, leader1Ref.current, leader2Ref.current];
      leaders.forEach((p) => {
        if (!p) return;
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      if (crownRef.current) gsap.set(crownRef.current, { y: -34, opacity: 0.75 });
      if (abutmentRef.current) gsap.set(abutmentRef.current, { y: -8, opacity: 0.85 });
      if (postRef.current) gsap.set(postRef.current, { y: 30, opacity: 0.78 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 72%',
          end: 'center 42%',
          scrub: 0.65,
        },
      });

      if (crownRef.current) {
        tl.to(crownRef.current, { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' }, 0);
      }
      if (abutmentRef.current) {
        tl.to(abutmentRef.current, { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' }, 0);
      }
      if (postRef.current) {
        tl.to(postRef.current, { y: 0, opacity: 1, duration: 0.7, ease: 'power2.out' }, 0);
      }

      leaders.forEach((p, idx) => {
        if (!p) return;
        tl.to(
          p,
          { strokeDashoffset: 0, duration: 0.35, ease: 'power1.out' },
          0.35 + idx * 0.14
        );
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  const crownPart = anatomy.parts[0];
  const abutmentPart = anatomy.parts[1];
  const postPart = anatomy.parts[2];

  return (
    <section
      id="anatomy"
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
              {t(anatomy.kickerKey)}
            </p>
          </RevealOnScroll>
          <SplitReveal
            as="h2"
            text={t(anatomy.headlineKey)}
            className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A2540] text-balance"
          />
          <RevealOnScroll delay={0.08}>
            <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/75">
              {t(anatomy.subtitleKey)}
            </p>
          </RevealOnScroll>
        </div>

        {/* Desktop Exploded Assembly Grid / Mobile Single Column */}
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-6">
          {/* Desktop Left/Start Callout (Crown + Post alternating) */}
          <div className="hidden lg:flex lg:col-span-4 flex-col justify-between h-full py-8 space-y-24">
            <div className="rounded-2xl border border-[#0A2540]/12 bg-[#F6F9FB] p-5 space-y-2">
              <p className="text-xs font-bold tabular-nums text-[#2B5282]">
                {t(crownPart.labelKey)}
              </p>
              <p className="text-sm leading-relaxed text-[#0A2540]/80">
                {t(crownPart.bodyKey)}
              </p>
            </div>

            <div className="rounded-2xl border border-[#0A2540]/12 bg-[#F6F9FB] p-5 space-y-2">
              <p className="text-xs font-bold tabular-nums text-[#2B5282]">
                {t(postPart.labelKey)}
              </p>
              <p className="text-sm leading-relaxed text-[#0A2540]/80">
                {t(postPart.bodyKey)}
              </p>
            </div>
          </div>

          {/* Center SVG Assembling Diagram */}
          <div className="lg:col-span-4 flex justify-center">
            <div className="w-full max-w-sm rounded-3xl border border-[#0A2540]/12 bg-[#EAF1FA]/55 p-4 sm:p-6">
              <svg
                viewBox="0 0 360 440"
                className="w-full h-auto block select-none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="ana-crown" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="70%" stopColor="#EFF3F7" />
                    <stop offset="100%" stopColor="#D3DCE6" />
                  </linearGradient>
                  <linearGradient id="ana-abut" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#7C8FA4" />
                    <stop offset="45%" stopColor="#EBF0F6" />
                    <stop offset="100%" stopColor="#61748A" />
                  </linearGradient>
                  <linearGradient id="ana-post" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#5D6F84" />
                    <stop offset="45%" stopColor="#E3EBF3" />
                    <stop offset="80%" stopColor="#899CB2" />
                    <stop offset="100%" stopColor="#48596D" />
                  </linearGradient>
                </defs>

                {/* Subtle axis guide */}
                <line
                  x1="180"
                  y1="30"
                  x2="180"
                  y2="410"
                  stroke="#8DB4E2"
                  strokeOpacity="0.45"
                  strokeDasharray="4 5"
                  strokeWidth="1.2"
                />

                {/* Soft gum horizon band for spatial context */}
                <rect
                  x="32"
                  y="222"
                  width="296"
                  height="26"
                  rx="13"
                  fill="#D69490"
                  fillOpacity="0.22"
                />

                {/* 03 · Implant Post */}
                <g ref={postRef}>
                  <path
                    d="M 150 248 L 210 248 L 204 378 C 204 396 193 406 180 406 C 167 406 156 396 156 378 Z"
                    fill="url(#ana-post)"
                    stroke="#48596D"
                    strokeOpacity="0.45"
                  />
                  {[266, 284, 302, 320, 338, 356].map((ty) => (
                    <line
                      key={ty}
                      x1="149"
                      y1={ty}
                      x2="211"
                      y2={ty + 4}
                      stroke="#48596D"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  ))}
                  {/* Leader line to Start side (mirrored for RTL) */}
                  <path
                    ref={leader2Ref}
                    d={isRtl ? 'M 212 325 L 330 325' : 'M 148 325 L 30 325'}
                    fill="none"
                    stroke="#2B5282"
                    strokeWidth="1.6"
                  />
                  <circle cx={isRtl ? 212 : 148} cy="325" r="3.5" fill="#8DB4E2" stroke="#2B5282" />
                </g>

                {/* 02 · Abutment Connector */}
                <g ref={abutmentRef}>
                  <path
                    d="M 161 178 L 199 178 L 207 234 L 200 248 L 160 248 L 153 234 Z"
                    fill="url(#ana-abut)"
                    stroke="#516479"
                    strokeOpacity="0.5"
                  />
                  <line
                    x1="154"
                    y1="234"
                    x2="206"
                    y2="234"
                    stroke="#FFFFFF"
                    strokeOpacity="0.6"
                    strokeWidth="1.2"
                  />
                  {/* Leader line to End side (mirrored for RTL) */}
                  <path
                    ref={leader1Ref}
                    d={isRtl ? 'M 152 212 L 30 212' : 'M 208 212 L 330 212'}
                    fill="none"
                    stroke="#2B5282"
                    strokeWidth="1.6"
                  />
                  <circle cx={isRtl ? 152 : 208} cy="212" r="3.5" fill="#8DB4E2" stroke="#2B5282" />
                </g>

                {/* 01 · Custom Crown */}
                <g ref={crownRef}>
                  <path
                    d="M 118 118 C 118 68 150 56 180 62 C 210 56 242 68 242 118 L 230 178 Q 180 192 130 178 Z"
                    fill="url(#ana-crown)"
                    stroke="#8DB4E2"
                    strokeWidth="1.8"
                  />
                  {/* Subtle enamel contour highlight */}
                  <path
                    d="M 140 88 C 134 114 136 142 142 162"
                    fill="none"
                    stroke="#FFFFFF"
                    strokeWidth="4"
                    strokeLinecap="round"
                  />
                  {/* Leader line to Start side (mirrored for RTL) */}
                  <path
                    ref={leader0Ref}
                    d={isRtl ? 'M 244 115 L 330 115' : 'M 116 115 L 30 115'}
                    fill="none"
                    stroke="#2B5282"
                    strokeWidth="1.6"
                  />
                  <circle cx={isRtl ? 244 : 116} cy="115" r="3.5" fill="#8DB4E2" stroke="#2B5282" />
                </g>
              </svg>
            </div>
          </div>

          {/* Desktop Right/End Callout (Abutment centered opposite) */}
          <div className="hidden lg:flex lg:col-span-4 items-center">
            <div className="w-full rounded-2xl border border-[#8DB4E2]/55 bg-[#EAF1FA]/55 p-6 space-y-2">
              <p className="text-xs font-bold tabular-nums text-[#2B5282]">
                {t(abutmentPart.labelKey)}
              </p>
              <p className="text-sm leading-relaxed text-[#0A2540]/85">
                {t(abutmentPart.bodyKey)}
              </p>
            </div>
          </div>

          {/* Mobile Stacked Callout Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:hidden">
            {anatomy.parts.map((part) => (
              <div
                key={part.id}
                className="rounded-2xl border border-[#0A2540]/12 bg-[#F6F9FB] p-4 space-y-1.5"
              >
                <p className="text-xs font-bold tabular-nums text-[#2B5282]">
                  {t(part.labelKey)}
                </p>
                <p className="text-xs sm:text-sm leading-relaxed text-[#0A2540]/80">
                  {t(part.bodyKey)}
                </p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs leading-relaxed text-[#0A2540]/65 border-t border-[#0A2540]/8 pt-5 max-w-3xl">
          {t(anatomy.materialNoteKey)}
        </p>
      </div>
    </section>
  );
}
