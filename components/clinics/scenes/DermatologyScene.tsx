'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ClinicPageConfig } from '@/data/clinics/types';
import { dermatologyExtraConfig } from '@/data/clinics/dermatology';
import { useMotionSettings } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

type BranchKey = 'acne' | 'dryness' | 'pigmentation';

interface DermatologySceneProps {
  config: ClinicPageConfig;
}

const ADIPOSE_ROW_ONE = [38, 96, 158, 222, 344, 408, 470, 534, 598];
const ADIPOSE_ROW_TWO = [66, 128, 190, 254, 316, 376, 438, 502, 566];

export function DermatologyScene({ config }: DermatologySceneProps) {
  const t = useTranslations();
  const { reducedMotion, isMobile } = useMotionSettings();
  const { journeyBranches } = dermatologyExtraConfig;

  const [branch, setBranch] = useState<BranchKey>('acne');
  const [activeStage, setActiveStage] = useState(0);
  const [reducedView, setReducedView] = useState<'before' | 'after'>('before');

  const runwayRef = useRef<HTMLElement>(null);
  const scanBeamRef = useRef<SVGGElement>(null);
  const concernGroupRef = useRef<SVGGElement>(null);
  const leaderLineRef = useRef<SVGPathElement>(null);
  const careBandOneRef = useRef<SVGRectElement>(null);
  const careBandTwoRef = useRef<SVGRectElement>(null);
  const barrierLineRef = useRef<SVGPathElement>(null);
  const uvGroupRef = useRef<SVGGElement>(null);
  const calmOverlayRef = useRef<SVGRectElement>(null);
  const champagneSweepRef = useRef<SVGRectElement>(null);

  const stages =
    branch === 'acne'
      ? journeyBranches.acneStages
      : branch === 'dryness'
        ? journeyBranches.drynessStages
        : journeyBranches.pigmentationStages;

  useEffect(() => {
    if (reducedMotion) return;
    const runway = runwayRef.current;
    if (!runway) return;

    const ctx = gsap.context(() => {
      const scanBeam = scanBeamRef.current;
      const concernGroup = concernGroupRef.current;
      const leaderLine = leaderLineRef.current;
      const careOne = careBandOneRef.current;
      const careTwo = careBandTwoRef.current;
      const barrierLine = barrierLineRef.current;
      const uvGroup = uvGroupRef.current;
      const calmOverlay = calmOverlayRef.current;
      const champagneSweep = champagneSweepRef.current;

      if (barrierLine) {
        const bLen = barrierLine.getTotalLength();
        gsap.set(barrierLine, { strokeDasharray: bLen, strokeDashoffset: bLen });
      }
      if (leaderLine) {
        const lLen = leaderLine.getTotalLength();
        gsap.set(leaderLine, { strokeDasharray: lLen, strokeDashoffset: lLen });
      }
      if (scanBeam) gsap.set(scanBeam, { y: 0, opacity: 0.9 });
      if (concernGroup) {
        gsap.set(concernGroup, {
          opacity: 0.14,
          scale: 0.97,
          transformOrigin: 'center center',
        });
      }
      if (careOne) gsap.set(careOne, { opacity: 0, y: -12 });
      if (careTwo) gsap.set(careTwo, { opacity: 0, y: -8 });
      if (uvGroup) gsap.set(uvGroup, { opacity: 0, y: -14 });
      if (calmOverlay) gsap.set(calmOverlay, { opacity: 0 });
      if (champagneSweep) gsap.set(champagneSweep, { x: -240, opacity: 0 });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: runway,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.55,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            const p = self.progress;
            const nextIdx =
              p < 0.2 ? 0 : p < 0.42 ? 1 : p < 0.65 ? 2 : p < 0.84 ? 3 : 4;
            setActiveStage((prev) => (prev !== nextIdx ? nextIdx : prev));
          },
        },
      });

      // Stage 1 (0 -> 0.22): Consultation scan beam sweeps down tissue layers
      if (scanBeam) {
        tl.to(scanBeam, { y: 175, opacity: 0.95, duration: 0.22, ease: 'none' }, 0);
        tl.to(scanBeam, { opacity: 0, duration: 0.08, ease: 'none' }, 0.22);
      }

      // Stage 2 (0.18 -> 0.44): Branch-specific concern highlighted with precision leader line
      if (concernGroup) {
        tl.to(
          concernGroup,
          { opacity: 1, scale: 1, duration: 0.2, ease: 'power1.out' },
          0.18
        );
      }
      if (leaderLine) {
        tl.to(leaderLine, { strokeDashoffset: 0, duration: 0.16, ease: 'power1.out' }, 0.24);
      }

      // Stage 3 (0.44 -> 0.68): Soothing dermal & epidermal care diffusion bands
      if (careOne) {
        tl.to(careOne, { opacity: 0.88, y: 0, duration: 0.18, ease: 'power1.out' }, 0.44);
      }
      if (careTwo) {
        tl.to(careTwo, { opacity: 0.8, y: 0, duration: 0.18, ease: 'power1.out' }, 0.5);
      }
      if (concernGroup) {
        tl.to(concernGroup, { opacity: 0.46, duration: 0.2, ease: 'none' }, 0.55);
      }

      // Stage 4 (0.66 -> 0.86): Stratum corneum barrier seal + UV deflection arcs
      if (barrierLine) {
        tl.to(barrierLine, { strokeDashoffset: 0, duration: 0.18, ease: 'power1.out' }, 0.66);
      }
      if (uvGroup) {
        tl.to(uvGroup, { opacity: 1, y: 0, duration: 0.16, ease: 'power1.out' }, 0.72);
      }

      // Stage 5 (0.84 -> 1.0): Concern calms + champagne dew light sweep
      if (concernGroup) {
        tl.to(concernGroup, { opacity: 0.14, duration: 0.14, ease: 'none' }, 0.84);
      }
      if (careOne && careTwo) {
        tl.to([careOne, careTwo], { opacity: 0.28, duration: 0.12, ease: 'none' }, 0.86);
      }
      if (calmOverlay) {
        tl.to(calmOverlay, { opacity: 0.55, duration: 0.14, ease: 'none' }, 0.86);
      }
      if (champagneSweep) {
        tl.fromTo(
          champagneSweep,
          { x: -240, opacity: 0 },
          { x: 680, opacity: 0.9, duration: 0.16, ease: 'power1.inOut' },
          0.84
        );
      }
    }, runway);

    return () => ctx.revert();
  }, [reducedMotion, branch]);

  const currentStage = stages[activeStage] ?? stages[0];
  const isReducedAfter = reducedMotion && reducedView === 'after';

  const branchOptions: { id: BranchKey; labelKey: string }[] = [
    { id: 'acne', labelKey: journeyBranches.acneLabelKey },
    { id: 'dryness', labelKey: journeyBranches.drynessLabelKey },
    { id: 'pigmentation', labelKey: journeyBranches.pigmentationLabelKey },
  ];

  return (
    <section
      id="journey"
      ref={runwayRef}
      className={`relative z-10 shrink-0 bg-[#0A2540] text-[#F6F9FB] border-b border-[#F6F9FB]/10 ${
        reducedMotion
          ? 'py-14 md:py-24'
          : 'h-[245svh] md:h-[340svh]'
      }`}
    >
      <div
        className={
          reducedMotion
            ? 'mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-6'
            : 'sticky top-0 h-[100svh] min-h-[500px] w-full overflow-hidden flex flex-col justify-between pt-[114px] pb-[70px] md:pt-[122px] md:pb-6 lg:pb-8'
        }
      >
        <div
          className={`mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col ${
            reducedMotion
              ? 'space-y-6'
              : 'flex-1 min-h-0 justify-between gap-2 sm:gap-3 lg:gap-5'
          }`}
        >
          {/* Header & Branch Toggle Chips */}
          <div className="shrink-0 flex flex-col lg:flex-row lg:items-end justify-between gap-2 sm:gap-3">
            <div className="space-y-0.5 sm:space-y-1 max-w-xl">
              <p
                className="text-[11px] sm:text-xs font-semibold tracking-wide"
                style={{ color: config.accent }}
              >
                {t(config.journey.kickerKey)}
              </p>
              <h2 className="font-heading text-lg sm:text-2xl lg:text-3xl font-bold tracking-tight leading-snug text-balance">
                {t(config.journey.headlineKey)}
              </h2>
              <p className="hidden lg:block text-sm text-[#F6F9FB]/75 leading-relaxed">
                {t(config.journey.subtitleKey)}
              </p>
            </div>

            <div
              className="flex flex-wrap items-center gap-1.5 sm:gap-2"
              role="tablist"
              aria-label={t(config.journey.headlineKey)}
            >
              {branchOptions.map((opt) => {
                const selected = opt.id === branch;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => {
                      setBranch(opt.id);
                      setActiveStage(0);
                    }}
                    className={`min-h-[36px] sm:min-h-[40px] rounded-lg px-3 sm:px-3.5 py-1.5 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
                      selected
                        ? 'bg-[#E29A86] text-[#0A2540]'
                        : 'border border-[#F6F9FB]/18 bg-[#133252]/70 text-[#F6F9FB]/85 hover:border-[#E29A86]/60'
                    }`}
                  >
                    {t(opt.labelKey)}
                  </button>
                );
              })}

              {reducedMotion && (
                <div className="inline-flex rounded-lg border border-[#F6F9FB]/20 bg-[#0E2D4C] p-1 ms-1">
                  <button
                    type="button"
                    onClick={() => setReducedView('before')}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                      reducedView === 'before'
                        ? 'bg-[#F6F9FB] text-[#0A2540]'
                        : 'text-[#F6F9FB]/75'
                    }`}
                  >
                    {t(journeyBranches.beforeLabelKey)}
                  </button>
                  <button
                    type="button"
                    onClick={() => setReducedView('after')}
                    className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                      reducedView === 'after'
                        ? 'bg-[#E29A86] text-[#0A2540]'
                        : 'text-[#F6F9FB]/75'
                    }`}
                  >
                    {t(journeyBranches.afterLabelKey)}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Main Anatomical Cross-Section Stage + Stage Readout */}
          <div
            className={`${
              reducedMotion
                ? 'grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center'
                : 'flex-1 min-h-0 flex flex-col justify-between lg:grid lg:grid-cols-12 gap-2.5 sm:gap-3.5 lg:gap-8 lg:items-center'
            }`}
          >
            {/* Layered Clinical Skin Cross-Section Illustration */}
            <div
              className={`${
                reducedMotion
                  ? 'lg:col-span-7'
                  : 'flex-1 min-h-0 flex items-center justify-center lg:col-span-7'
              }`}
            >
              <div
                className={`relative w-full overflow-hidden rounded-2xl border border-[#F6F9FB]/16 bg-[#071A2F] shadow-[0_24px_60px_-28px_rgba(0,0,0,0.65)] ${
                  reducedMotion
                    ? 'aspect-[16/10]'
                    : 'h-full max-w-2xl lg:max-w-none max-h-[min(100%,35svh)] sm:max-h-[min(100%,42svh)] lg:max-h-[430px] aspect-[16/10]'
                }`}
              >
                <svg
                  viewBox="0 0 640 400"
                  className="h-full w-full block select-none"
                  preserveAspectRatio="xMidYMid meet"
                  aria-hidden="true"
                >
                  <defs>
                    {/* Studio ambient & air gradient */}
                    <radialGradient id="derm-air-bg" cx="46%" cy="28%" r="72%">
                      <stop offset="0%" stopColor="#12365C" />
                      <stop offset="65%" stopColor="#09213B" />
                      <stop offset="100%" stopColor="#061628" />
                    </radialGradient>

                    {/* Stratum corneum warm pearlescent sheen */}
                    <linearGradient id="derm-corneum-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#F5DACE" stopOpacity="0.95" />
                      <stop offset="100%" stopColor="#DFA18E" stopOpacity="0.92" />
                    </linearGradient>

                    {/* Epidermis subsurface gradient */}
                    <linearGradient id="derm-epidermis-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#DF9B87" stopOpacity="0.88" />
                      <stop offset="55%" stopColor="#C47461" stopOpacity="0.82" />
                      <stop offset="100%" stopColor="#994E43" stopOpacity="0.86" />
                    </linearGradient>

                    {/* Subtle cellular epidermis lattice pattern */}
                    <pattern id="derm-epi-cells" width="22" height="16" patternUnits="userSpaceOnUse">
                      <ellipse
                        cx="11"
                        cy="8"
                        rx="9.5"
                        ry="6.5"
                        fill="none"
                        stroke="#F3D9C8"
                        strokeOpacity="0.16"
                        strokeWidth="0.8"
                      />
                    </pattern>

                    {/* Dermis rich collagen bed gradient */}
                    <linearGradient id="derm-dermis-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#7C3C39" stopOpacity="0.72" />
                      <stop offset="48%" stopColor="#42283A" stopOpacity="0.86" />
                      <stop offset="100%" stopColor="#142C48" stopOpacity="0.96" />
                    </linearGradient>

                    {/* Follicle wall cylinder shading */}
                    <linearGradient id="derm-follicle-wall" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#C27664" />
                      <stop offset="32%" stopColor="#E6A998" />
                      <stop offset="68%" stopColor="#B86B59" />
                      <stop offset="100%" stopColor="#7F3E34" />
                    </linearGradient>

                    {/* Glossy hair shaft shading */}
                    <linearGradient id="derm-hair-shaft" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#261714" />
                      <stop offset="40%" stopColor="#6E4E43" />
                      <stop offset="62%" stopColor="#E9C9BA" />
                      <stop offset="100%" stopColor="#1E1210" />
                    </linearGradient>

                    {/* 3D Sebaceous acinus & adipose spherical shading */}
                    <radialGradient id="derm-sebaceous-lobe" cx="35%" cy="30%" r="70%">
                      <stop offset="0%" stopColor="#F7DFD0" />
                      <stop offset="55%" stopColor="#E29B84" />
                      <stop offset="100%" stopColor="#9A4E3F" />
                    </radialGradient>

                    <radialGradient id="derm-fat-lobule" cx="34%" cy="28%" r="72%">
                      <stop offset="0%" stopColor="#F5D9AE" stopOpacity="0.9" />
                      <stop offset="55%" stopColor="#D7A167" stopOpacity="0.78" />
                      <stop offset="100%" stopColor="#7C4F2F" stopOpacity="0.85" />
                    </radialGradient>

                    {/* Branch-specific glows */}
                    <radialGradient id="derm-erythema-glow" cx="50%" cy="48%" r="50%">
                      <stop offset="0%" stopColor="#EE6555" stopOpacity="0.72" />
                      <stop offset="50%" stopColor="#E29A86" stopOpacity="0.34" />
                      <stop offset="100%" stopColor="#E29A86" stopOpacity="0" />
                    </radialGradient>

                    <radialGradient id="derm-comedo-plug" cx="38%" cy="32%" r="68%">
                      <stop offset="0%" stopColor="#F2CEB8" />
                      <stop offset="60%" stopColor="#C47862" />
                      <stop offset="100%" stopColor="#7B3529" />
                    </radialGradient>

                    <linearGradient id="derm-scan-beam" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#E29A86" stopOpacity="0" />
                      <stop offset="55%" stopColor="#E29A86" stopOpacity="0.24" />
                      <stop offset="100%" stopColor="#F3D9C8" stopOpacity="0.65" />
                    </linearGradient>

                    <linearGradient id="derm-care-band" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#F3D9C8" stopOpacity="0.04" />
                      <stop offset="50%" stopColor="#F3D9C8" stopOpacity="0.36" />
                      <stop offset="100%" stopColor="#E29A86" stopOpacity="0.06" />
                    </linearGradient>

                    <linearGradient id="derm-champagne-sweep" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#F3D9C8" stopOpacity="0" />
                      <stop offset="50%" stopColor="#F3D9C8" stopOpacity="0.46" />
                      <stop offset="100%" stopColor="#F3D9C8" stopOpacity="0" />
                    </linearGradient>

                    <clipPath id="derm-scene-clip">
                      <rect x="0" y="0" width="640" height="400" rx="16" />
                    </clipPath>
                  </defs>

                  <g clipPath="url(#derm-scene-clip)">
                    {/* Ambient deep navy air space */}
                    <rect x="0" y="0" width="640" height="400" fill="url(#derm-air-bg)" />

                    {/* Subtle optical depth ticks on far left */}
                    <g stroke="#F3D9C8" strokeOpacity="0.16" strokeWidth="1">
                      <line x1="12" y1="108" x2="22" y2="108" />
                      <line x1="12" y1="180" x2="22" y2="180" />
                      <line x1="12" y1="322" x2="22" y2="322" />
                    </g>

                    {/* Dermis base */}
                    <rect x="0" y="170" width="640" height="156" fill="url(#derm-dermis-grad)" />

                    {/* Interwoven collagen & elastin fiber ribbons */}
                    <g fill="none" strokeLinecap="round">
                      <path
                        d="M 10 218 C 90 198, 165 242, 248 214 M 345 212 C 430 238, 525 196, 630 222"
                        stroke="#F3D9C8"
                        strokeOpacity="0.22"
                        strokeWidth="2"
                      />
                      <path
                        d="M 15 248 C 100 270, 175 224, 245 256 M 355 252 C 445 222, 535 268, 625 244"
                        stroke="#E9B2A0"
                        strokeOpacity="0.18"
                        strokeWidth="1.6"
                      />
                      {!isMobile && (
                        <>
                          <path
                            d="M 22 284 C 110 264, 180 302, 255 280 M 348 286 C 438 264, 520 300, 620 278"
                            stroke="#F3D9C8"
                            strokeOpacity="0.14"
                            strokeWidth="1.4"
                          />
                          <path
                            d="M 55 202 C 120 250, 180 206, 235 288 M 382 200 C 445 265, 515 212, 590 294"
                            stroke="#F3D9C8"
                            strokeOpacity="0.1"
                            strokeWidth="1.2"
                          />
                        </>
                      )}
                    </g>

                    {/* Subtle eccrine sweat coil on right */}
                    <path
                      d="M 548 112 L 548 228 C 548 248, 574 252, 568 272 C 562 288, 534 282, 538 264 C 542 250, 560 256, 554 274"
                      fill="none"
                      stroke="#E9B4A2"
                      strokeOpacity="0.28"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />

                    {/* Hypodermis base & 3D shaded adipose lobules */}
                    <rect x="0" y="322" width="640" height="78" fill="#0D223B" />
                    <g>
                      {ADIPOSE_ROW_ONE.map((cx, i) => (
                        <ellipse
                          key={`f1-${i}`}
                          cx={cx}
                          cy={346}
                          rx={28}
                          ry={18}
                          fill="url(#derm-fat-lobule)"
                        />
                      ))}
                      {ADIPOSE_ROW_TWO.map((cx, i) => (
                        <ellipse
                          key={`f2-${i}`}
                          cx={cx}
                          cy={376}
                          rx={29}
                          ry={19}
                          fill="url(#derm-fat-lobule)"
                          opacity="0.88"
                        />
                      ))}
                    </g>

                    {/* Micro-capillary plexus rising into papillae & wrapping follicle bulb */}
                    <g fill="none" strokeLinecap="round">
                      <path
                        d="M 0 314 Q 140 310 286 306 Q 450 312 640 314"
                        stroke="#D96B5C"
                        strokeOpacity="0.52"
                        strokeWidth="2.2"
                      />
                      <path
                        d="M 0 319 Q 140 315 286 312 Q 450 318 640 319"
                        stroke="#6C9FD0"
                        strokeOpacity="0.42"
                        strokeWidth="1.8"
                      />
                      <path
                        d="M 96 312 C 98 265, 92 225, 98 186 M 186 310 C 188 268, 192 224, 186 186 M 436 312 C 434 265, 438 224, 434 186 M 516 314 C 514 268, 518 224, 514 186"
                        stroke="#E07566"
                        strokeOpacity="0.34"
                        strokeWidth="1.3"
                      />
                      {/* Follicular bulb vascular supply */}
                      <path
                        d="M 272 307 C 266 292, 274 272, 286 276 C 298 272, 306 292, 300 307"
                        stroke="#EB7B6B"
                        strokeOpacity="0.7"
                        strokeWidth="1.7"
                      />
                    </g>

                    {/* Epidermis body with wavy dermal papillae (rete ridges) */}
                    <path
                      d="M 0 112 L 245 112 Q 268 112 280 132 L 292 132 Q 304 112 327 112 L 640 112 L 640 180 Q 610 192 580 178 Q 550 164 520 180 Q 490 194 460 178 Q 430 164 400 180 Q 370 194 340 178 Q 318 168 302 182 L 270 182 Q 254 168 232 178 Q 202 194 172 178 Q 142 164 112 180 Q 82 194 52 178 Q 26 166 0 180 Z"
                      fill="url(#derm-epidermis-grad)"
                    />
                    {/* Cellular lattice inside epidermis */}
                    <path
                      d="M 0 112 L 245 112 Q 268 112 280 132 L 292 132 Q 304 112 327 112 L 640 112 L 640 180 Q 610 192 580 178 Q 550 164 520 180 Q 490 194 460 178 Q 430 164 400 180 Q 370 194 340 178 Q 318 168 302 182 L 270 182 Q 254 168 232 178 Q 202 194 172 178 Q 142 164 112 180 Q 82 194 52 178 Q 26 166 0 180 Z"
                      fill="url(#derm-epi-cells)"
                    />

                    {/* Stratum corneum layered top band */}
                    <path
                      d="M 0 102 L 246 102 Q 270 102 286 125 Q 302 102 326 102 L 640 102 L 640 114 L 326 114 Q 302 114 286 135 Q 270 114 246 114 L 0 114 Z"
                      fill="url(#derm-corneum-grad)"
                    />

                    {/* Basal membrane luminous line */}
                    <path
                      d="M 0 180 Q 26 166 52 178 Q 82 194 112 180 Q 142 164 172 178 Q 202 194 232 178 Q 254 168 270 182 M 302 182 Q 318 168 340 178 Q 370 194 400 180 Q 430 164 460 178 Q 490 194 520 180 Q 550 164 580 178 Q 610 192 640 180"
                      fill="none"
                      stroke="#F3D9C8"
                      strokeOpacity="0.38"
                      strokeWidth="1.5"
                    />

                    {/* Arrector pili muscle band */}
                    <path
                      d="M 301 232 C 325 212, 344 196, 368 184 L 376 190 C 352 204, 330 222, 304 244 Z"
                      fill="#C66358"
                      fillOpacity="0.62"
                    />

                    {/* Anatomical Hair Follicle Sheath & Bulb */}
                    <path
                      d="M 271 124 L 265 248 C 261 286, 275 294, 286 284 C 297 294, 311 286, 307 248 L 301 124 Z"
                      fill="url(#derm-follicle-wall)"
                      stroke="#F3D9C8"
                      strokeOpacity="0.4"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M 278 124 L 274 246 C 272 272, 280 278, 286 272 C 292 278, 300 272, 298 246 L 294 124 Z"
                      fill="#0E2036"
                    />

                    {/* Glossy Hair Shaft */}
                    <path
                      d="M 281 273 C 281 215, 282 145, 283 44 L 289 44 C 290 145, 291 215, 291 273 Z"
                      fill="url(#derm-hair-shaft)"
                    />

                    {/* Multi-lobed 3D Sebaceous Gland */}
                    <g stroke="#8E3E2E" strokeOpacity="0.35" strokeWidth="0.9">
                      <circle cx="310" cy="204" r="11" fill="url(#derm-sebaceous-lobe)" />
                      <circle cx="324" cy="195" r="12" fill="url(#derm-sebaceous-lobe)" />
                      <circle cx="337" cy="206" r="10" fill="url(#derm-sebaceous-lobe)" />
                      <circle cx="330" cy="220" r="11" fill="url(#derm-sebaceous-lobe)" />
                      <circle cx="315" cy="218" r="10" fill="url(#derm-sebaceous-lobe)" />
                    </g>

                    {/* Calm settled surface overlay (Stage 5) */}
                    <rect
                      ref={calmOverlayRef}
                      x="0"
                      y="98"
                      width="640"
                      height="96"
                      fill="url(#derm-care-band)"
                      opacity={isReducedAfter ? 0.55 : 0}
                    />

                    {/* Branch-specific anatomical visual (Stage 2) */}
                    <g
                      ref={concernGroupRef}
                      opacity={reducedMotion ? (isReducedAfter ? 0.14 : 1) : 0.14}
                    >
                      {branch === 'acne' && (
                        <>
                          {/* Localized deep inflammation erythema halo */}
                          <circle cx="294" cy="176" r="56" fill="url(#derm-erythema-glow)" />
                          {/* Sebum plug nestled inside widened follicular ostium */}
                          <path
                            d="M 271 124 Q 286 112 301 124 L 298 168 Q 286 178 274 168 Z"
                            fill="url(#derm-comedo-plug)"
                            stroke="#F3D9C8"
                            strokeOpacity="0.65"
                            strokeWidth="1.2"
                          />
                          <circle
                            cx="286"
                            cy="152"
                            r="24"
                            fill="none"
                            stroke="#F3D9C8"
                            strokeOpacity="0.52"
                            strokeWidth="1.3"
                            strokeDasharray="4 4"
                          />
                          <path
                            ref={leaderLineRef}
                            d="M 310 150 L 392 150 L 424 128"
                            fill="none"
                            stroke="#F3D9C8"
                            strokeWidth="1.5"
                            strokeOpacity="0.85"
                          />
                          <circle cx="424" cy="128" r="3.5" fill="#E29A86" stroke="#F3D9C8" strokeWidth="1.2" />
                        </>
                      )}

                      {branch === 'dryness' && (
                        <>
                          {/* Compromised lifting stratum corneum tiles */}
                          <g fill="#E29A86" stroke="#7F3E34" strokeWidth="1">
                            <rect x="116" y="95" width="32" height="8" rx="2" transform="rotate(-11 132 99)" />
                            <rect x="152" y="98" width="28" height="8" rx="2" transform="rotate(8 166 102)" />
                            <rect x="358" y="94" width="34" height="8" rx="2" transform="rotate(-12 375 98)" />
                            <rect x="396" y="98" width="30" height="8" rx="2" transform="rotate(9 411 102)" />
                            <rect x="466" y="95" width="32" height="8" rx="2" transform="rotate(-9 482 99)" />
                          </g>
                          {/* Gentle escaping hydration vapor wisps */}
                          <g stroke="#9ED7EA" strokeWidth="1.6" strokeLinecap="round" fill="none" strokeOpacity="0.82">
                            <path d="M 146 88 C 142 74, 152 64, 146 48" />
                            <path d="M 390 86 C 384 70, 396 58, 390 42" />
                            <path d="M 484 88 C 479 74, 489 62, 484 48" />
                          </g>
                          <path
                            ref={leaderLineRef}
                            d="M 412 96 L 468 70 L 522 70"
                            fill="none"
                            stroke="#F3D9C8"
                            strokeWidth="1.5"
                            strokeOpacity="0.85"
                          />
                          <circle cx="522" cy="70" r="3.5" fill="#E29A86" stroke="#F3D9C8" strokeWidth="1.2" />
                        </>
                      )}

                      {branch === 'pigmentation' && (
                        <>
                          {/* Surface dark patch shadow + dendritic melanocyte clusters rising upward */}
                          <ellipse cx="444" cy="108" rx="52" ry="6" fill="#592218" fillOpacity="0.78" />
                          <g fill="#6B2B1E" fillOpacity="0.88">
                            {/* Basal dendritic melanocytes */}
                            <path d="M 400 176 Q 406 164 416 176 Q 408 184 400 176 Z" />
                            <path d="M 442 174 Q 448 160 458 174 Q 450 184 442 174 Z" />
                            <path d="M 476 176 Q 482 164 492 176 Q 484 184 476 176 Z" />
                            {/* Migrating melanin granules */}
                            <circle cx="408" cy="156" r="4.5" />
                            <circle cx="422" cy="144" r="5" />
                            <circle cx="434" cy="128" r="4" />
                            <circle cx="446" cy="152" r="5.5" />
                            <circle cx="456" cy="136" r="4.5" />
                            <circle cx="444" cy="120" r="4" />
                            <circle cx="476" cy="154" r="4.5" />
                            <circle cx="468" cy="134" r="4" />
                            <circle cx="484" cy="142" r="3.5" />
                          </g>
                          <path
                            ref={leaderLineRef}
                            d="M 488 144 L 538 118 L 574 118"
                            fill="none"
                            stroke="#F3D9C8"
                            strokeWidth="1.5"
                            strokeOpacity="0.85"
                          />
                          <circle cx="574" cy="118" r="3.5" fill="#E29A86" stroke="#F3D9C8" strokeWidth="1.2" />
                        </>
                      )}
                    </g>

                    {/* Stage 3: Two translucent therapeutic diffusion bands */}
                    <rect
                      ref={careBandOneRef}
                      x="64"
                      y="108"
                      width="512"
                      height="30"
                      rx="10"
                      fill="url(#derm-care-band)"
                      opacity={isReducedAfter ? 0.34 : 0}
                    />
                    <rect
                      ref={careBandTwoRef}
                      x="92"
                      y="142"
                      width="456"
                      height="26"
                      rx="10"
                      fill="url(#derm-care-band)"
                      opacity={isReducedAfter ? 0.28 : 0}
                    />

                    {/* Stage 4: Sealed Stratum Corneum barrier glow + deflected UV arcs */}
                    <path
                      ref={barrierLineRef}
                      d="M 24 98 L 246 98 Q 270 98 286 121 Q 302 98 326 98 L 616 98"
                      fill="none"
                      stroke="#F3D9C8"
                      strokeWidth="3"
                      strokeLinecap="round"
                      strokeOpacity={isReducedAfter ? 0.94 : undefined}
                    />

                    <g
                      ref={uvGroupRef}
                      opacity={isReducedAfter ? 0.92 : 0}
                      stroke="#F3D9C8"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      fill="none"
                    >
                      <path d="M 136 28 L 180 90 L 222 38" />
                      <path d="M 374 26 L 418 90 L 458 36" />
                      <path d="M 508 32 L 546 90 L 582 42" strokeOpacity="0.78" />
                    </g>

                    {/* Stage 1: Optical consultation scan beam */}
                    <g ref={scanBeamRef} opacity={reducedMotion ? 0 : 0.9}>
                      <rect x="28" y="64" width="584" height="24" fill="url(#derm-scan-beam)" />
                      <line
                        x1="28"
                        y1="88"
                        x2="612"
                        y2="88"
                        stroke="#F3D9C8"
                        strokeWidth="1.8"
                        strokeDasharray="6 5"
                      />
                    </g>

                    {/* Stage 5: Single restrained champagne light sweep */}
                    <rect
                      ref={champagneSweepRef}
                      x="0"
                      y="76"
                      width="190"
                      height="136"
                      fill="url(#derm-champagne-sweep)"
                      opacity="0"
                    />
                  </g>
                </svg>
              </div>
            </div>

            {/* Active Stage Caption + Responsive Step Rail */}
            <div className="lg:col-span-5 shrink-0 space-y-2 sm:space-y-3">
              {!reducedMotion ? (
                <>
                  <div className="rounded-xl sm:rounded-2xl border border-[#F6F9FB]/16 bg-[#133252]/80 p-3 sm:p-4 lg:p-5 space-y-1 sm:space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] sm:text-xs font-bold tabular-nums text-[#E29A86]">
                        {currentStage.index} / 05
                      </span>
                      <span className="text-[11px] sm:text-xs font-medium text-[#F3D9C8]">
                        {t(branchOptions.find((b) => b.id === branch)?.labelKey ?? '')}
                      </span>
                    </div>
                    <h3 className="font-heading text-base sm:text-xl lg:text-2xl font-bold text-[#F6F9FB] leading-snug">
                      {t(currentStage.titleKey)}
                    </h3>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#F6F9FB]/82">
                      {t(currentStage.captionKey)}
                    </p>
                  </div>

                  {/* Mobile & Tablet Compact 5-Step Progress Strip (prevents vertical overflow) */}
                  <div
                    className="grid grid-cols-5 gap-1.5 lg:hidden"
                    aria-label={t(config.journey.headlineKey)}
                  >
                    {stages.map((st, idx) => {
                      const active = idx === activeStage;
                      const past = idx < activeStage;
                      return (
                        <div
                          key={st.id}
                          className={`rounded-lg border px-2 py-1.5 text-center transition-colors ${
                            active
                              ? 'border-[#E29A86] bg-[#133252]'
                              : past
                                ? 'border-[#F3D9C8]/35 bg-[#133252]/45'
                                : 'border-[#F6F9FB]/12 bg-[#0E2D4C]/45'
                          }`}
                        >
                          <span
                            className={`block text-[10px] font-bold tabular-nums ${
                              active
                                ? 'text-[#E29A86]'
                                : past
                                  ? 'text-[#F3D9C8]/85'
                                  : 'text-[#F6F9FB]/45'
                            }`}
                          >
                            {st.index}
                          </span>
                          <span
                            aria-hidden="true"
                            className="mt-1 block h-1 w-full rounded-full"
                            style={{
                              backgroundColor: active
                                ? '#E29A86'
                                : past
                                  ? 'rgba(243, 217, 200, 0.55)'
                                  : 'rgba(246, 249, 251, 0.14)',
                            }}
                          />
                        </div>
                      );
                    })}
                  </div>

                  {/* Desktop Full 5-Step Vertical Rail */}
                  <ol
                    className="hidden lg:block space-y-1.5"
                    aria-label={t(config.journey.headlineKey)}
                  >
                    {stages.map((st, idx) => {
                      const active = idx === activeStage;
                      const past = idx < activeStage;
                      return (
                        <li
                          key={st.id}
                          className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors ${
                            active
                              ? 'bg-[#F6F9FB]/10 text-[#F6F9FB] font-semibold'
                              : past
                                ? 'text-[#F6F9FB]/70'
                                : 'text-[#F6F9FB]/45'
                          }`}
                        >
                          <span
                            className={`h-2 w-2 rounded-full shrink-0 ${
                              active
                                ? 'bg-[#E29A86]'
                                : past
                                  ? 'bg-[#F3D9C8]/75'
                                  : 'bg-[#F6F9FB]/25'
                            }`}
                            aria-hidden="true"
                          />
                          <span className="tabular-nums opacity-75">{st.index}</span>
                          <span className="truncate">{t(st.titleKey)}</span>
                        </li>
                      );
                    })}
                  </ol>
                </>
              ) : (
                <ol className="space-y-2.5 sm:space-y-3">
                  {stages.map((st) => (
                    <li
                      key={st.id}
                      className="rounded-xl border border-[#F6F9FB]/14 bg-[#133252]/65 p-3.5 sm:p-4 space-y-1"
                    >
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold tabular-nums text-[#E29A86]">
                          {st.index}
                        </span>
                        <h3 className="font-heading text-sm sm:text-base font-bold text-[#F6F9FB]">
                          {t(st.titleKey)}
                        </h3>
                      </div>
                      <p className="text-xs sm:text-sm text-[#F6F9FB]/78 leading-relaxed">
                        {t(st.captionKey)}
                      </p>
                    </li>
                  ))}
                </ol>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
