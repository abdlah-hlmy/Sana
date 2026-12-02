'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import gsap from 'gsap';
import { useMotionSettings } from '@/lib/motion';

interface DentistryHeroVisualProps {
  ariaLabel: string;
}

export function DentistryHeroVisual({ ariaLabel }: DentistryHeroVisualProps) {
  const { reducedMotion, durationFactor } = useMotionSettings();
  const containerRef = useRef<HTMLDivElement>(null);
  const crownArcRef = useRef<SVGPathElement>(null);
  const sweepRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    const crownArc = crownArcRef.current;
    const sweep = sweepRef.current;
    if (!container) return;

    if (reducedMotion) {
      if (crownArc) {
        crownArc.style.strokeDashoffset = '0';
      }
      if (sweep) {
        sweep.style.opacity = '0';
      }
      return;
    }

    const ctx = gsap.context(() => {
      if (crownArc) {
        const len = crownArc.getTotalLength();
        gsap.set(crownArc, {
          strokeDasharray: len,
          strokeDashoffset: len,
        });
        gsap.to(crownArc, {
          strokeDashoffset: 0,
          duration: 1.3 * durationFactor,
          delay: 0.35,
          ease: 'power2.out',
        });
      }

      if (sweep) {
        gsap.fromTo(
          sweep,
          { xPercent: -140, opacity: 0 },
          {
            xPercent: 220,
            opacity: 0.85,
            duration: 1.35 * durationFactor,
            delay: 0.9,
            ease: 'power2.inOut',
            onComplete: () => {
              gsap.to(sweep, { opacity: 0, duration: 0.25 });
            },
          }
        );
      }
    }, container);

    return () => ctx.revert();
  }, [reducedMotion, durationFactor]);

  return (
    <div ref={containerRef} className="relative mx-auto max-w-xl">
      {/* Architectural offset border accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 sm:-inset-3 rounded-[26px] border border-[#2BB8C9]/35"
      />

      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#0A2540]/12 bg-[#0A2540] shadow-[0_28px_64px_-28px_rgba(10,37,64,0.32)]">
        <Image
          src="/images/dentistry-hero-tooth.jpg"
          alt={ariaLabel}
          fill
          priority
          sizes="(max-width: 1024px) 100vw, 560px"
          referrerPolicy="no-referrer"
          className="object-cover object-center"
        />

        {/* Subtle bottom & rim navy scrim for architectural framing */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0A2540]/55 via-[#0A2540]/15 to-transparent"
        />

        {/* Single soft-gold & pearl light sweep on load */}
        <div
          ref={sweepRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 opacity-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(232,201,138,0) 0%, rgba(232,201,138,0.22) 45%, rgba(255,255,255,0.42) 55%, rgba(232,201,138,0) 100%)',
          }}
        />

        {/* Thin aqua-teal smile-line curve overlay */}
        <svg
          viewBox="0 0 400 72"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute bottom-3 inset-x-6 h-10 w-[calc(100%-3rem)]"
        >
          <path
            ref={crownArcRef}
            d="M 18 22 Q 200 66 382 22"
            stroke="#2BB8C9"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <circle cx="18" cy="22" r="3" fill="#2BB8C9" />
          <circle cx="382" cy="22" r="3" fill="#2BB8C9" />
        </svg>
      </div>
    </div>
  );
}
