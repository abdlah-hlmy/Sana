'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ClinicPageConfig } from '@/data/clinics/types';
import { implantsExtraConfig } from '@/data/clinics/implants';
import { useMotionSettings } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

type VariantKey = 'single' | 'bridge' | 'arch';

interface ImplantsSceneProps {
  config: ClinicPageConfig;
}

const VARIANT_MEDIA: Record<
  VariantKey,
  { before: string; placed: string; after: string }
> = {
  single: {
    before: '/images/implants-single-before.jpg',
    placed: '/images/implants-single-placed.jpg',
    after: '/images/implants-single-after.jpg',
  },
  bridge: {
    before: '/images/implants-bridge-before.jpg',
    placed: '/images/implants-bridge-placed.jpg',
    after: '/images/implants-bridge-after.jpg',
  },
  arch: {
    before: '/images/implants-arch-before.jpg',
    placed: '/images/implants-arch-placed.jpg',
    after: '/images/implants-arch-after.jpg',
  },
};

const PLANNING_ZONES: Record<
  VariantKey,
  { xs: number[]; topY: number; boneBottomY: number; collarY: number }
> = {
  single: {
    xs: [0.5],
    topY: 0.25,
    boneBottomY: 0.78,
    collarY: 0.43,
  },
  bridge: {
    xs: [0.39, 0.635],
    topY: 0.28,
    boneBottomY: 0.76,
    collarY: 0.44,
  },
  arch: {
    xs: [0.24, 0.34, 0.45, 0.55, 0.66, 0.76],
    topY: 0.32,
    boneBottomY: 0.71,
    collarY: 0.44,
  },
};

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function ImplantsScene({ config }: ImplantsSceneProps) {
  const t = useTranslations();
  const { reducedMotion, isMobile } = useMotionSettings();
  const { journeyVariants } = implantsExtraConfig;

  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameBoxRef = useRef<HTMLDivElement>(null);

  const imgsRef = useRef<
    Record<
      VariantKey,
      {
        before: HTMLImageElement | null;
        placed: HTMLImageElement | null;
        after: HTMLImageElement | null;
      }
    >
  >({
    single: { before: null, placed: null, after: null },
    bridge: { before: null, placed: null, after: null },
    arch: { before: null, placed: null, after: null },
  });

  const progressRef = useRef(0);
  const [variant, setVariant] = useState<VariantKey>('single');
  const variantRef = useRef<VariantKey>('single');
  variantRef.current = variant;

  const [imagesReady, setImagesReady] = useState(false);
  const [activeStage, setActiveStage] = useState(0);
  const [reducedView, setReducedView] = useState<'before' | 'after'>('before');

  const drawFrameAtProgress = useCallback(
    (progress: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const currentVariant = variantRef.current;
      const triplet = imgsRef.current[currentVariant];
      const frames = [triplet.before, triplet.placed, triplet.after];
      const firstValid = frames.find(
        (img) => img && img.complete && img.naturalWidth > 0
      );
      if (!firstValid) return;

      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.65 : 2);
      const rect = canvas.getBoundingClientRect();
      const targetW = Math.max(1, Math.round(rect.width * dpr));
      const targetH = Math.max(1, Math.round(rect.height * dpr));

      if (canvas.width !== targetW || canvas.height !== targetH) {
        canvas.width = targetW;
        canvas.height = targetH;
      }

      const p = clamp01(progress);
      ctx.clearRect(0, 0, targetW, targetH);

      // Full-frame pixel-locked transitions across Before -> Placed -> After:
      // 0.00..0.34: Before (Consultation Scan & Planning)
      // 0.34..0.54: Smooth blend Before -> Placed (Titanium Implant(s) Seated in Bone)
      // 0.54..0.72: Placed (Healing & Osseointegration)
      // 0.72..0.90: Smooth blend Placed -> After (Abutment & Crown/Bridge/Arch)
      // 0.90..1.00: After (Final Result + Metallic Light Sweep)
      let idxA = 0;
      let idxB = 0;
      let mix = 0;

      if (p < 0.34) {
        idxA = 0;
        idxB = 0;
        mix = 0;
      } else if (p < 0.54) {
        idxA = 0;
        idxB = 1;
        mix = smoothstep(0.34, 0.54, p);
      } else if (p < 0.72) {
        idxA = 1;
        idxB = 1;
        mix = 0;
      } else if (p < 0.9) {
        idxA = 1;
        idxB = 2;
        mix = smoothstep(0.72, 0.9, p);
      } else {
        idxA = 2;
        idxB = 2;
        mix = 0;
      }

      const imgA = frames[idxA] && frames[idxA]!.complete ? frames[idxA]! : firstValid;
      const imgB = frames[idxB] && frames[idxB]!.complete ? frames[idxB]! : imgA;

      const focusLift = Math.sin(clamp01((p - 0.14) / 0.72) * Math.PI) * 0.04;
      const zoom = 1 + p * 0.045 + focusLift;

      const drawContained = (img: HTMLImageElement, alpha: number) => {
        const imgAspect = img.naturalWidth / img.naturalHeight;
        const canvasAspect = targetW / targetH;
        let drawW = targetW * zoom;
        let drawH = targetH * zoom;

        if (canvasAspect > imgAspect) {
          drawW = targetW * zoom;
          drawH = drawW / imgAspect;
        } else {
          drawH = targetH * zoom;
          drawW = drawH * imgAspect;
        }

        const dx = (targetW - drawW) / 2;
        const dy = (targetH - drawH) / 2;

        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.drawImage(img, dx, dy, drawW, drawH);
        ctx.restore();
      };

      drawContained(imgA, 1);
      if (idxB !== idxA && mix > 0.004) {
        drawContained(imgB, mix);
      }

      const zone = PLANNING_ZONES[currentVariant];

      // Stage 1 (0.005..0.20): 3D CBCT digital scan beam sweeping smoothly
      if (p >= 0.005 && p < 0.21) {
        const scanP = (p - 0.005) / 0.205;
        const alpha =
          scanP < 0.18
            ? scanP / 0.18
            : scanP > 0.82
              ? (1 - scanP) / 0.18
              : 1;
        const scanY = targetH * (0.18 + scanP * 0.64);
        const beamGrad = ctx.createLinearGradient(
          0,
          scanY - 22 * dpr,
          0,
          scanY + 22 * dpr
        );
        beamGrad.addColorStop(0, 'rgba(141, 180, 226, 0)');
        beamGrad.addColorStop(
          0.5,
          `rgba(141, 180, 226, ${(0.28 * alpha).toFixed(3)})`
        );
        beamGrad.addColorStop(1, 'rgba(141, 180, 226, 0)');

        ctx.save();
        ctx.fillStyle = beamGrad;
        ctx.fillRect(0, scanY - 22 * dpr, targetW, 44 * dpr);

        ctx.strokeStyle = `rgba(221, 229, 238, ${(0.82 * alpha).toFixed(3)})`;
        ctx.lineWidth = Math.max(1.2, 1.8 * dpr);
        ctx.beginPath();
        ctx.moveTo(targetW * 0.14, scanY);
        ctx.lineTo(targetW * 0.86, scanY);
        ctx.stroke();
        ctx.restore();
      }

      // Stage 2 & early Stage 3 (0.16..0.52): Steel-blue #8DB4E2 surgical axis & depth guides
      if (p > 0.16 && p < 0.54) {
        const guideAlpha =
          p < 0.24 ? (p - 0.16) / 0.08 : p > 0.44 ? (0.54 - p) / 0.1 : 1;

        ctx.save();
        ctx.strokeStyle = `rgba(141, 180, 226, ${(0.82 * guideAlpha).toFixed(3)})`;
        ctx.lineWidth = Math.max(1.2, 1.7 * dpr);

        zone.xs.forEach((nx) => {
          const x = targetW * nx;
          const y1 = targetH * zone.topY;
          const y2 = targetH * zone.boneBottomY;

          ctx.setLineDash([5 * dpr, 5 * dpr]);
          ctx.beginPath();
          ctx.moveTo(x, y1);
          ctx.lineTo(x, y2);
          ctx.stroke();

          ctx.setLineDash([]);
          ctx.beginPath();
          ctx.moveTo(x - 14 * dpr, y2);
          ctx.lineTo(x + 14 * dpr, y2);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(x, targetH * zone.collarY, 5.5 * dpr, 0, Math.PI * 2);
          ctx.stroke();
        });
        ctx.restore();
      }

      // Stage 4 (0.53..0.74): Soft osseointegration halo around seated implants
      if (p > 0.52 && p < 0.76) {
        const healPhase = (p - 0.52) / 0.24;
        const healAlpha = Math.sin(healPhase * Math.PI);
        const radius = Math.min(targetW, targetH) * 0.13;

        ctx.save();
        zone.xs.forEach((nx) => {
          const cx = targetW * nx;
          const cy = targetH * ((zone.collarY + zone.boneBottomY) * 0.52);
          const halo = ctx.createRadialGradient(cx, cy, 4 * dpr, cx, cy, radius);
          halo.addColorStop(
            0,
            `rgba(141, 180, 226, ${(0.36 * healAlpha).toFixed(3)})`
          );
          halo.addColorStop(
            0.55,
            `rgba(221, 229, 238, ${(0.14 * healAlpha).toFixed(3)})`
          );
          halo.addColorStop(1, 'rgba(141, 180, 226, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(cx, cy, radius, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();
      }

      // Stage 6 (0.86..0.995): Pale-Titanium Silver (#DDE5EE) metallic specular sweep
      if (p > 0.86 && p < 0.995) {
        const sweepP = (p - 0.86) / 0.135;
        const sx = -targetW * 0.25 + sweepP * targetW * 1.5;
        const grad = ctx.createLinearGradient(
          sx - targetW * 0.18,
          0,
          sx + targetW * 0.18,
          targetH
        );
        grad.addColorStop(0, 'rgba(221, 229, 238, 0)');
        grad.addColorStop(0.5, 'rgba(221, 229, 238, 0.28)');
        grad.addColorStop(1, 'rgba(221, 229, 238, 0)');

        ctx.save();
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, targetW, targetH);
        ctx.restore();
      }
    },
    [isMobile]
  );

  // Preload all 9 pixel-aligned 3D anatomical renders across Single, Bridge, and Arch
  useEffect(() => {
    let cancelled = false;
    let loadedCount = 0;

    (Object.keys(VARIANT_MEDIA) as VariantKey[]).forEach((key) => {
      const urls = VARIANT_MEDIA[key];
      const before = new window.Image();
      const placed = new window.Image();
      const after = new window.Image();
      before.decoding = 'async';
      placed.decoding = 'async';
      after.decoding = 'async';

      const onLoad = () => {
        if (cancelled) return;
        loadedCount += 1;
        if (key === 'single' || loadedCount >= 3) {
          setImagesReady(true);
          drawFrameAtProgress(progressRef.current);
        }
      };

      before.onload = onLoad;
      placed.onload = onLoad;
      after.onload = onLoad;
      before.src = urls.before;
      placed.src = urls.placed;
      after.src = urls.after;

      imgsRef.current[key] = { before, placed, after };
    });

    const handleResize = () => drawFrameAtProgress(progressRef.current);
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      cancelled = true;
      window.removeEventListener('resize', handleResize);
    };
  }, [drawFrameAtProgress]);

  // Subtle 3D perspective pointer tilt on desktop hover
  useEffect(() => {
    const box = frameBoxRef.current;
    if (!box || reducedMotion || isMobile) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const rotXTo = gsap.quickTo(box, 'rotationX', { duration: 0.55, ease: 'power3.out' });
    const rotYTo = gsap.quickTo(box, 'rotationY', { duration: 0.55, ease: 'power3.out' });

    const onMove = (e: PointerEvent) => {
      const rect = box.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      rotYTo(nx * 5);
      rotXTo(-ny * 4);
    };

    const onLeave = () => {
      rotXTo(0);
      rotYTo(0);
    };

    box.addEventListener('pointermove', onMove, { passive: true });
    box.addEventListener('pointerleave', onLeave, { passive: true });
    return () => {
      box.removeEventListener('pointermove', onMove);
      box.removeEventListener('pointerleave', onLeave);
    };
  }, [reducedMotion, isMobile]);

  const syncFromProgress = useCallback(
    (p: number) => {
      const clamped = clamp01(p);
      progressRef.current = clamped;
      drawFrameAtProgress(clamped);



      const nextStage =
        clamped >= 0.88
          ? 5
          : clamped >= 0.72
            ? 4
            : clamped >= 0.54
              ? 3
              : clamped >= 0.34
                ? 2
                : clamped >= 0.16
                  ? 1
                  : 0;
      setActiveStage((prev) => (prev !== nextStage ? nextStage : prev));
    },
    [drawFrameAtProgress]
  );

  // ScrollTrigger scrub across runway
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.45,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          syncFromProgress(self.progress);
        },
      });
    }, section);

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      ctx.revert();
    };
  }, [variant, reducedMotion, syncFromProgress]);

  useEffect(() => {
    if (!reducedMotion) return;
    const p = reducedView === 'after' ? 1 : 0;
    syncFromProgress(p);
  }, [reducedMotion, reducedView, variant, imagesReady, syncFromProgress]);

  const handleVariantSwitch = (next: VariantKey) => {
    if (next === variant) return;
    variantRef.current = next;
    setVariant(next);
    setReducedView('before');
    window.requestAnimationFrame(() => {
      drawFrameAtProgress(progressRef.current);
    });
  };

  const handleStageSelect = (idx: number) => {
    const targetPoints = [0.06, 0.25, 0.46, 0.63, 0.82, 0.96];
    const targetP = targetPoints[idx] ?? 0;

    if (reducedMotion) {
      setReducedView(idx >= 3 ? 'after' : 'before');
      syncFromProgress(targetP);
      return;
    }

    const section = sectionRef.current;
    if (!section) {
      syncFromProgress(targetP);
      return;
    }
    const rect = section.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const runway = Math.max(1, section.offsetHeight - window.innerHeight);
    window.scrollTo({
      top: sectionTop + runway * targetP,
      behavior: 'smooth',
    });
  };

  const activeVariantData =
    journeyVariants.variants.find((v) => v.id === variant) ??
    journeyVariants.variants[0];
  const stages = activeVariantData.stages;
  const currentStage = stages[activeStage] ?? stages[0];
  const fallbackImg = VARIANT_MEDIA[variant].before;

  return (
    <section
      id="journey"
      ref={sectionRef}
      className={`relative z-10 shrink-0 scroll-mt-0 bg-[#0A2540] text-[#F6F9FB] border-b border-[#F6F9FB]/10 ${
        reducedMotion ? 'py-16 md:py-24' : 'h-[255svh] md:h-[345svh]'
      }`}
    >
      <div
        className={
          reducedMotion
            ? 'relative w-full overflow-hidden'
            : 'sticky top-0 h-[100svh] min-h-[540px] w-full overflow-hidden'
        }
      >
        {/* Soft steel-blue ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto h-[340px] w-[min(90vw,680px)] rounded-full opacity-20 blur-3xl"
          style={{
            background: `radial-gradient(circle, ${config.accent} 0%, transparent 72%)`,
          }}
        />

        {/* Safe-area viewport container */}
        <div
          className={`relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col justify-between gap-2 sm:gap-3.5 ${
            reducedMotion
              ? ''
              : 'h-full pt-[114px] pb-[68px] md:pt-[124px] md:pb-8'
          }`}
        >
          {/* Header + Variant Chips */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-2.5 shrink-0">
            <div className="space-y-1 max-w-2xl">
              <p
                className="text-[11px] sm:text-xs font-semibold tracking-wide"
                style={{ color: config.accent }}
              >
                {t(config.journey.kickerKey)}
              </p>
              <h2 className="font-heading text-lg sm:text-3xl lg:text-[2.1rem] font-bold tracking-tight leading-snug text-balance">
                {t(config.journey.headlineKey)}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label={t(config.journey.headlineKey)}
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#F6F9FB]/16 bg-[#071B30] p-1 self-start md:self-auto shrink-0"
            >
              {journeyVariants.variants.map((item) => {
                const isSelected = variant === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleVariantSwitch(item.id)}
                    style={
                      isSelected
                        ? { backgroundColor: config.accent, color: '#0A2540' }
                        : undefined
                    }
                    className={`min-h-[34px] sm:min-h-[38px] rounded-lg px-2.5 sm:px-3.5 py-1 text-[11px] sm:text-xs font-semibold transition-colors whitespace-nowrap ${
                      isSelected
                        ? ''
                        : 'text-[#F6F9FB]/80 hover:text-[#F6F9FB]'
                    }`}
                  >
                    {t(item.labelKey)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Centerpiece 3D Anatomical 60-Frame Scrubbed Stage */}
          <div className="relative flex-1 min-h-0 flex flex-col items-center justify-center">
            {reducedMotion && (
              <div className="mb-2.5 flex items-center justify-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setReducedView('before')}
                  aria-pressed={reducedView === 'before'}
                  className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors ${
                    reducedView === 'before'
                      ? 'bg-[#8DB4E2] text-[#0A2540]'
                      : 'border border-[#F6F9FB]/22 text-[#F6F9FB]/85'
                  }`}
                >
                  {t(journeyVariants.beforeLabelKey)}
                </button>
                <button
                  type="button"
                  onClick={() => setReducedView('after')}
                  aria-pressed={reducedView === 'after'}
                  className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors ${
                    reducedView === 'after'
                      ? 'bg-[#8DB4E2] text-[#0A2540]'
                      : 'border border-[#F6F9FB]/22 text-[#F6F9FB]/85'
                  }`}
                >
                  {t(journeyVariants.afterLabelKey)}
                </button>
              </div>
            )}

            <div
              ref={frameBoxRef}
              style={{ transformStyle: 'preserve-3d', perspective: '900px' }}
              className="relative w-full max-w-3xl aspect-[16/9] max-h-[min(100%,34svh)] sm:max-h-[min(100%,42svh)] lg:max-h-[min(100%,46svh)] rounded-2xl border border-[#F6F9FB]/16 bg-[#071A2F] overflow-hidden shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]"
            >
              {/* Instant pre-paint fallback while 3D renders decode */}
              <Image
                src={fallbackImg}
                alt={t(config.journey.headlineKey)}
                fill
                sizes="(max-width: 1024px) 100vw, 768px"
                referrerPolicy="no-referrer"
                className={`object-contain transition-opacity duration-300 ${
                  imagesReady ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
              />

              {/* Smoothly scrubbed 60-frame 3D anatomical canvas */}
              <canvas
                ref={canvasRef}
                aria-label={t(config.journey.headlineKey)}
                role="img"
                className="relative z-10 block h-full w-full"
              />

              {/* Subtle navy studio vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20"
                style={{
                  boxShadow: 'inset 0 0 42px rgba(10, 37, 64, 0.72)',
                }}
              />

            </div>
          </div>

          {/* Bottom Active Stage Caption & Interactive 6-Stage Progress Rail */}
          <div className="space-y-2 sm:space-y-2.5 shrink-0">
            <div className="min-h-[60px] sm:min-h-[56px] rounded-xl border border-[#F6F9FB]/16 bg-[#133252]/90 px-3.5 py-2 sm:px-5 sm:py-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4">
              <div className="flex items-center gap-2.5 shrink-0">
                <span
                  className="inline-flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-md text-[11px] sm:text-xs font-bold tabular-nums text-[#0A2540]"
                  style={{ backgroundColor: config.accent }}
                >
                  {currentStage.index}
                </span>
                <span className="font-heading text-xs sm:text-base font-bold text-[#F6F9FB]">
                  {t(currentStage.titleKey)}
                </span>
              </div>
              <p className="text-[11px] sm:text-sm text-[#F6F9FB]/85 leading-relaxed line-clamp-2 sm:line-clamp-none">
                {t(currentStage.captionKey)}
              </p>
            </div>

            <div className="grid grid-cols-6 gap-1 sm:gap-2">
              {stages.map((stage, idx) => {
                const isCurrent = idx === activeStage;
                const isPassed = idx < activeStage;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => handleStageSelect(idx)}
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`text-start rounded-lg border px-1.5 py-1.5 sm:px-2.5 sm:py-2 transition-[border-color,background-color,opacity] duration-200 ${
                      isCurrent
                        ? 'border-[#8DB4E2] bg-[#133252] opacity-100'
                        : isPassed
                          ? 'border-[#8DB4E2]/45 bg-[#133252]/75 opacity-90 hover:opacity-100'
                          : 'border-[#F6F9FB]/14 bg-[#0E2D4C]/75 opacity-75 hover:opacity-95'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 mb-0.5">
                      <span
                        className="text-[10px] sm:text-[11px] font-bold tabular-nums"
                        style={{
                          color: isCurrent || isPassed ? config.accent : '#9FB3C8',
                        }}
                      >
                        {stage.index}
                      </span>
                      <span
                        className="h-1 w-2.5 sm:w-4 rounded-full transition-colors duration-200"
                        style={{
                          backgroundColor: isCurrent
                            ? config.accent
                            : isPassed
                              ? 'rgba(141, 180, 226, 0.45)'
                              : 'rgba(246, 249, 251, 0.16)',
                        }}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="hidden sm:block text-[10px] lg:text-xs font-semibold text-[#F6F9FB] leading-snug truncate">
                      {t(stage.titleKey)}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
