'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useMotionSettings } from '@/lib/motion';

interface ImplantsHeroVisualProps {
  ariaLabel: string;
}

const THREAD_OFFSETS = [0, 18, 36, 54, 72, 90, 108, 126, 144];

export function ImplantsHeroVisual({ ariaLabel }: ImplantsHeroVisualProps) {
  const { reducedMotion, durationFactor } = useMotionSettings();
  const containerRef = useRef<HTMLDivElement>(null);
  const floatGroupRef = useRef<SVGGElement>(null);
  const contourLineRef = useRef<SVGPathElement>(null);
  const silverSweepRef = useRef<SVGPathElement>(null);
  const floorDatumRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (reducedMotion) {
      if (contourLineRef.current) contourLineRef.current.style.strokeDashoffset = '0';
      if (floorDatumRef.current) floorDatumRef.current.style.strokeDashoffset = '0';
      if (silverSweepRef.current) silverSweepRef.current.style.opacity = '0';
      return;
    }

    const ctx = gsap.context(() => {
      if (floorDatumRef.current) {
        const len = floorDatumRef.current.getTotalLength();
        gsap.set(floorDatumRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(floorDatumRef.current, {
          strokeDashoffset: 0,
          duration: 1.0 * durationFactor,
          delay: 0.2,
          ease: 'power2.out',
        });
      }

      if (contourLineRef.current) {
        const len = contourLineRef.current.getTotalLength();
        gsap.set(contourLineRef.current, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(contourLineRef.current, {
          strokeDashoffset: 0,
          duration: 1.45 * durationFactor,
          delay: 0.35,
          ease: 'power2.out',
        });
      }

      if (silverSweepRef.current) {
        gsap.fromTo(
          silverSweepRef.current,
          { x: -120, opacity: 0 },
          {
            x: 150,
            opacity: 0.9,
            duration: 1.25 * durationFactor,
            delay: 0.95,
            ease: 'power2.inOut',
            onComplete: () => {
              if (silverSweepRef.current) {
                gsap.to(silverSweepRef.current, { opacity: 0, duration: 0.35 });
              }
            },
          }
        );
      }

      if (floatGroupRef.current) {
        gsap.to(floatGroupRef.current, {
          y: -5,
          duration: 3.2 * durationFactor,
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
      {/* Precision steel-blue architectural frame offset */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-2 sm:-inset-3 rounded-[26px] border border-[#8DB4E2]/45"
      />

      <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#0A2540]/12 bg-[#EAF1FA] shadow-[0_28px_64px_-28px_rgba(10,37,64,0.26)]">
        <svg
          viewBox="0 0 560 420"
          role="img"
          aria-label={ariaLabel}
          className="h-full w-full select-none"
        >
          <defs>
            {/* Precision studio radial backdrop */}
            <linearGradient id="imp-hero-bg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5F8FC" />
              <stop offset="55%" stopColor="#EAF1FA" />
              <stop offset="100%" stopColor="#DDE8F5" />
            </linearGradient>

            <radialGradient id="imp-hero-aura" cx="50%" cy="46%" r="48%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.88" />
              <stop offset="58%" stopColor="#8DB4E2" stopOpacity="0.18" />
              <stop offset="100%" stopColor="#EAF1FA" stopOpacity="0" />
            </radialGradient>

            {/* Brushed Titanium Multi-Stop Cylinder Gradient */}
            <linearGradient id="imp-ti-body" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#5D6F84" />
              <stop offset="22%" stopColor="#A6B7CA" />
              <stop offset="44%" stopColor="#E4EBF2" />
              <stop offset="58%" stopColor="#C1CFDF" />
              <stop offset="82%" stopColor="#778A9F" />
              <stop offset="100%" stopColor="#48596D" />
            </linearGradient>

            <linearGradient id="imp-ti-collar" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#6D7F94" />
              <stop offset="35%" stopColor="#EEF3F8" />
              <stop offset="68%" stopColor="#B8C7D8" />
              <stop offset="100%" stopColor="#546579" />
            </linearGradient>

            <linearGradient id="imp-ti-thread-face" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#4A5B70" />
              <stop offset="45%" stopColor="#DDE5EE" />
              <stop offset="100%" stopColor="#56687E" />
            </linearGradient>

            {/* Pale Titanium Silver Sweep (#DDE5EE) */}
            <linearGradient id="imp-silver-sweep" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#DDE5EE" stopOpacity="0" />
              <stop offset="50%" stopColor="#DDE5EE" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
            </linearGradient>

            <radialGradient id="imp-contact-shadow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#0A2540" stopOpacity="0.22" />
              <stop offset="65%" stopColor="#0A2540" stopOpacity="0.07" />
              <stop offset="100%" stopColor="#0A2540" stopOpacity="0" />
            </radialGradient>

            {/* Reusable Thread Crest Symbol (keeps DOM lightweight) */}
            <symbol id="imp-thread-crest" viewBox="0 0 96 16">
              <path
                d="M 4 4 L 92 9 L 87 14 L 9 9 Z"
                fill="url(#imp-ti-thread-face)"
              />
              <line
                x1="7"
                y1="5"
                x2="89"
                y2="9.5"
                stroke="#F5F8FC"
                strokeOpacity="0.65"
                strokeWidth="0.9"
              />
            </symbol>

            {/* Clip path for metallic light sweep */}
            <clipPath id="imp-fixture-clip">
              <path d="M 244 82 L 316 82 L 316 112 L 310 120 L 306 276 C 306 298 293 310 280 310 C 267 310 254 298 254 276 L 250 120 L 244 112 Z" />
            </clipPath>
          </defs>

          {/* Studio Canvas + Engineered Datum Grid */}
          <rect width="560" height="420" fill="url(#imp-hero-bg)" />
          <circle cx="280" cy="200" r="225" fill="url(#imp-hero-aura)" />

          <g stroke="#2B5282" strokeOpacity="0.08" strokeWidth="1">
            <line x1="0" y1="90" x2="560" y2="90" />
            <line x1="0" y1="210" x2="560" y2="210" />
            <line x1="0" y1="330" x2="560" y2="330" />
            <line x1="140" y1="0" x2="140" y2="420" />
            <line x1="280" y1="0" x2="280" y2="420" />
            <line x1="420" y1="0" x2="420" y2="420" />
          </g>

          {/* Subtle Precision Reference Circle + Horizon Datum */}
          <circle
            cx="280"
            cy="202"
            r="142"
            fill="none"
            stroke="#8DB4E2"
            strokeOpacity="0.32"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <path
            ref={floorDatumRef}
            d="M 105 344 L 455 344"
            fill="none"
            stroke="#2B5282"
            strokeOpacity="0.3"
            strokeWidth="1.2"
          />

          {/* Soft Ground Contact Shadow */}
          <ellipse
            cx="286"
            cy="346"
            rx="78"
            ry="11"
            fill="url(#imp-contact-shadow)"
          />

          {/* Single Brushed-Titanium Threaded Implant Fixture (tilted -11deg) */}
          <g ref={floatGroupRef}>
            <g transform="rotate(-11 280 200)">
              {/* Internal hex socket top shadow */}
              <ellipse cx="280" cy="82" rx="34" ry="6" fill="#3B4B5E" />
              <ellipse cx="280" cy="82" rx="22" ry="3.5" fill="#182B41" />

              {/* Machined bevel collar */}
              <path
                d="M 244 82 L 316 82 L 316 112 L 310 120 L 250 120 L 244 112 Z"
                fill="url(#imp-ti-collar)"
                stroke="#435468"
                strokeOpacity="0.45"
                strokeWidth="1"
              />
              <line x1="246" y1="98" x2="314" y2="98" stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="1" />

              {/* Core tapered threaded shaft */}
              <path
                d="M 251 120 L 309 120 L 304 276 C 304 298 293 310 280 310 C 267 310 256 298 256 276 Z"
                fill="url(#imp-ti-body)"
                stroke="#435468"
                strokeOpacity="0.4"
                strokeWidth="1"
              />

              {/* Subtle vertical specular rim highlight */}
              <path
                d="M 264 122 L 266 286"
                stroke="#FFFFFF"
                strokeOpacity="0.55"
                strokeWidth="3.5"
                strokeLinecap="round"
              />

              {/* Reusable Pitch Threads */}
              {THREAD_OFFSETS.map((offset, i) => {
                const taperScale = 1 - i * 0.015;
                const width = 92 * taperScale;
                const x = 280 - width / 2;
                return (
                  <use
                    key={offset}
                    href="#imp-thread-crest"
                    x={x}
                    y={122 + offset}
                    width={width}
                    height={15}
                  />
                );
              })}

              {/* Apical self-tapping flutes */}
              <path
                d="M 267 272 Q 267 296 275 305 M 293 272 Q 293 296 285 305"
                fill="none"
                stroke="#405165"
                strokeOpacity="0.55"
                strokeWidth="1.6"
                strokeLinecap="round"
              />

              {/* Accent steel-blue line drawing along thread contour on load */}
              <path
                ref={contourLineRef}
                d="M 244 82 L 316 82 L 316 112 L 310 120 L 308 140 L 312 146 L 307 156 L 311 164 L 306 174 L 310 182 L 305 192 L 309 200 L 304 210 L 308 218 L 303 228 L 307 236 L 302 246 L 306 254 L 301 264 L 303 278 C 301 299 291 310 280 310 C 269 310 259 299 257 278 L 252 120 L 244 112 Z"
                fill="none"
                stroke="#8DB4E2"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />

              {/* Pale-Titanium Silver (#DDE5EE) light sweep clipped to metal */}
              <g clipPath="url(#imp-fixture-clip)">
                <path
                  ref={silverSweepRef}
                  d="M 215 70 L 270 70 L 230 325 L 175 325 Z"
                  fill="url(#imp-silver-sweep)"
                  opacity="0"
                />
              </g>
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
