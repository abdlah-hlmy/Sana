'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useMotionSettings } from '@/lib/motion';

interface DermatologyHeroVisualProps {
  ariaLabel: string;
}

export function DermatologyHeroVisual({ ariaLabel }: DermatologyHeroVisualProps) {
  const { reducedMotion, durationFactor } = useMotionSettings();
  const containerRef = useRef<HTMLDivElement>(null);
  const dropletGroupRef = useRef<SVGGElement>(null);
  const ringOneRef = useRef<SVGEllipseElement>(null);
  const ringTwoRef = useRef<SVGEllipseElement>(null);
  const surfaceArcRef = useRef<SVGPathElement>(null);
  const dewSweepRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (reducedMotion) {
      if (surfaceArcRef.current) surfaceArcRef.current.style.strokeDashoffset = '0';
      if (ringOneRef.current) ringOneRef.current.style.strokeDashoffset = '0';
      if (ringTwoRef.current) ringTwoRef.current.style.strokeDashoffset = '0';
      if (dewSweepRef.current) dewSweepRef.current.style.opacity = '0';
      return;
    }

    const ctx = gsap.context(() => {
      if (surfaceArcRef.current) {
        const len = surfaceArcRef.current.getTotalLength();
        gsap.set(surfaceArcRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(surfaceArcRef.current, {
          strokeDashoffset: 0,
          duration: 1.2 * durationFactor,
          delay: 0.25,
          ease: 'power2.out',
        });
      }

      [ringOneRef.current, ringTwoRef.current].forEach((ring, idx) => {
        if (!ring) return;
        const len = ring.getTotalLength();
        gsap.set(ring, { strokeDasharray: len, strokeDashoffset: len, opacity: 0.15 });
        gsap.to(ring, {
          strokeDashoffset: 0,
          opacity: idx === 0 ? 0.55 : 0.35,
          duration: 1.15 * durationFactor,
          delay: 0.45 + idx * 0.2,
          ease: 'power2.out',
        });
      });

      if (dewSweepRef.current) {
        gsap.fromTo(
          dewSweepRef.current,
          { x: -110, opacity: 0 },
          {
            x: 130,
            opacity: 0.85,
            duration: 1.3 * durationFactor,
            delay: 0.75,
            ease: 'power2.inOut',
            onComplete: () => {
              if (dewSweepRef.current) {
                gsap.to(dewSweepRef.current, { opacity: 0, duration: 0.35 });
              }
            },
          }
        );
      }

      if (dropletGroupRef.current) {
        gsap.to(dropletGroupRef.current, {
          y: -5,
          duration: 3.1 * durationFactor,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
    }, container);

    return () => ctx.revert();
  }, [reducedMotion, durationFactor]);

  return (
    <div ref={containerRef} className="relative mx-auto max-w-xl">
      {/* Warm rose-clay architectural frame offset */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 sm:-inset-3 rounded-[26px] border border-[#E29A86]/40"
      />

      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#0A2540]/12 bg-[#FBF0EC] shadow-[0_28px_64px_-28px_rgba(142,62,46,0.22)]">
        <svg
          viewBox="0 0 560 420"
          role="img"
          aria-label={ariaLabel}
          className="h-full w-full select-none"
        >
          <defs>
            <linearGradient id="derm-hero-bg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FDF8F5" />
              <stop offset="58%" stopColor="#FBF0EC" />
              <stop offset="100%" stopColor="#F4E2DA" />
            </linearGradient>

            <radialGradient id="derm-hero-halo" cx="52%" cy="44%" r="44%">
              <stop offset="0%" stopColor="#F3D9C8" stopOpacity="0.65" />
              <stop offset="60%" stopColor="#E29A86" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#FBF0EC" stopOpacity="0" />
            </radialGradient>

            <linearGradient id="derm-skin-curve" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#F0D4C8" />
              <stop offset="50%" stopColor="#E7BEB0" />
              <stop offset="100%" stopColor="#DDA796" />
            </linearGradient>

            <radialGradient id="derm-dew-body" cx="38%" cy="34%" r="65%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.96" />
              <stop offset="32%" stopColor="#FBF3ED" stopOpacity="0.88" />
              <stop offset="68%" stopColor="#F3D9C8" stopOpacity="0.72" />
              <stop offset="92%" stopColor="#E29A86" stopOpacity="0.58" />
              <stop offset="100%" stopColor="#C87B68" stopOpacity="0.68" />
            </radialGradient>

            <linearGradient id="derm-dew-rim" x1="15%" y1="10%" x2="85%" y2="95%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
              <stop offset="55%" stopColor="#F3D9C8" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#8E3E2E" stopOpacity="0.35" />
            </linearGradient>

            <linearGradient id="derm-champagne-sweep" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#F3D9C8" stopOpacity="0" />
              <stop offset="48%" stopColor="#F3D9C8" stopOpacity="0.68" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>

            <radialGradient id="derm-contact-shadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#8E3E2E" stopOpacity="0.28" />
              <stop offset="65%" stopColor="#8E3E2E" stopOpacity="0.09" />
              <stop offset="100%" stopColor="#8E3E2E" stopOpacity="0" />
            </radialGradient>

            <clipPath id="derm-drop-clip">
              <path d="M 280 86 C 324 146 376 196 376 244 C 376 294 334 326 280 326 C 226 326 184 294 184 244 C 184 196 236 146 280 86 Z" />
            </clipPath>
          </defs>

          {/* Studio background + soft warm radial aura */}
          <rect width="560" height="420" fill="url(#derm-hero-bg)" />
          <circle cx="280" cy="200" r="220" fill="url(#derm-hero-halo)" />

          {/* Architectural hairline horizon lines */}
          <g stroke="#0A2540" strokeOpacity="0.06" strokeWidth="1">
            <line x1="0" y1="120" x2="560" y2="120" />
            <line x1="0" y1="220" x2="560" y2="220" />
            <line x1="140" y1="0" x2="140" y2="420" />
            <line x1="420" y1="0" x2="420" y2="420" />
          </g>

          {/* Smooth skin-toned horizon curve */}
          <path
            d="M -20 318 Q 280 276 580 318 L 580 430 L -20 430 Z"
            fill="url(#derm-skin-curve)"
          />
          <path
            ref={surfaceArcRef}
            d="M 16 312 Q 280 272 544 312"
            fill="none"
            stroke="#8E3E2E"
            strokeOpacity="0.34"
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          {/* Subtle expanding moisture rings on the surface */}
          <ellipse
            ref={ringOneRef}
            cx="280"
            cy="318"
            rx="118"
            ry="20"
            fill="none"
            stroke="#E29A86"
            strokeWidth="1.5"
            strokeOpacity="0.52"
          />
          <ellipse
            ref={ringTwoRef}
            cx="280"
            cy="320"
            rx="168"
            ry="27"
            fill="none"
            stroke="#8E3E2E"
            strokeWidth="1"
            strokeOpacity="0.22"
            strokeDasharray="5 7"
          />

          {/* Soft surface contact shadow underneath droplet */}
          <ellipse
            cx="280"
            cy="322"
            rx="84"
            ry="13"
            fill="url(#derm-contact-shadow)"
          />

          {/* Single translucent dew droplet with internal refraction & champagne highlight */}
          <g ref={dropletGroupRef}>
            {/* Subtle base caustic glow cast into skin curve */}
            <ellipse
              cx="280"
              cy="316"
              rx="64"
              ry="12"
              fill="#F3D9C8"
              fillOpacity="0.58"
            />

            {/* Main droplet silhouette */}
            <path
              d="M 280 86 C 324 146 376 196 376 244 C 376 294 334 326 280 326 C 226 326 184 294 184 244 C 184 196 236 146 280 86 Z"
              fill="url(#derm-dew-body)"
              stroke="url(#derm-dew-rim)"
              strokeWidth="1.6"
            />

            {/* Internal light refraction arc near base */}
            <path
              d="M 218 264 C 234 296 270 308 318 296"
              fill="none"
              stroke="#F3D9C8"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeOpacity="0.72"
            />

            {/* Primary crisp specular highlight */}
            <path
              d="M 244 172 C 228 198 220 226 226 254"
              fill="none"
              stroke="#FFFFFF"
              strokeWidth="5"
              strokeLinecap="round"
              strokeOpacity="0.88"
            />
            <circle cx="256" cy="150" r="4" fill="#FFFFFF" fillOpacity="0.92" />

            {/* Soft champagne dew sweep clipped inside droplet (plays once) */}
            <g clipPath="url(#derm-drop-clip)">
              <path
                ref={dewSweepRef}
                d="M 230 70 L 290 70 L 245 340 L 185 340 Z"
                fill="url(#derm-champagne-sweep)"
                opacity="0"
              />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
