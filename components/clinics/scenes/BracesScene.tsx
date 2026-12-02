'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ClinicPageConfig } from '@/data/clinics/types';
import { useMotionSettings } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

interface BracesSceneProps {
  config: ClinicPageConfig;
}

const FRAME_URLS = [
  '/images/braces-frame-1.webp',
  '/images/braces-frame-2.webp',
  '/images/braces-frame-3.webp',
  '/images/braces-frame-4.webp',
] as const;

export function BracesScene({ config }: BracesSceneProps) {
  const t = useTranslations();
  const { reducedMotion } = useMotionSettings();

  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>([]);
  const progressRef = useRef(0);

  const [imagesReady, setImagesReady] = useState(false);
  const [activeStage, setActiveStage] = useState(0);
  const [reducedView, setReducedView] = useState<'before' | 'after'>('before');

  const drawFrameAtProgress = useCallback((progress: number) => {
    const canvas = canvasRef.current;
    const imgs = imagesRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const firstValid = imgs.find((img) => img && img.complete && img.naturalWidth > 0);
    if (!firstValid) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const targetW = Math.max(1, Math.round(rect.width * dpr));
    const targetH = Math.max(1, Math.round(rect.height * dpr));

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const p = Math.max(0, Math.min(1, progress));
    // Map scroll progress 0..1 across the 4 photorealistic stages (0..3)
    const scaled = p * (FRAME_URLS.length - 1);
    const idxA = Math.min(FRAME_URLS.length - 1, Math.floor(scaled));
    const idxB = Math.min(FRAME_URLS.length - 1, idxA + 1);
    const rawMix = scaled - idxA;
    // Smoothstep easing between keyframe photos so transitions feel fluid like video
    const mix = rawMix * rawMix * (3 - 2 * rawMix);

    const imgA = imgs[idxA] && imgs[idxA]!.complete ? imgs[idxA]! : firstValid;
    const imgB = imgs[idxB] && imgs[idxB]!.complete ? imgs[idxB]! : imgA;

    ctx.clearRect(0, 0, targetW, targetH);

    // Subtle macro camera push-in (1.0 -> 1.055) over the journey
    const zoom = 1 + p * 0.055;

    const drawCover = (img: HTMLImageElement, alpha: number) => {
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

    drawCover(imgA, 1);
    if (idxB !== idxA && mix > 0.005) {
      drawCover(imgB, mix);
    }

    // Subtle architectural alignment horizon guide during Fitting & Adjustment (0.18..0.76)
    if (p > 0.16 && p < 0.8) {
      const guideAlpha =
        p < 0.28
          ? (p - 0.16) / 0.12
          : p > 0.68
            ? (0.8 - p) / 0.12
            : 1;
      ctx.save();
      ctx.strokeStyle = `rgba(61, 214, 165, ${(0.35 * guideAlpha).toFixed(3)})`;
      ctx.lineWidth = Math.max(1, 1.4 * dpr);
      ctx.setLineDash([6 * dpr, 6 * dpr]);
      ctx.beginPath();
      ctx.moveTo(targetW * 0.12, targetH * 0.5);
      ctx.quadraticCurveTo(
        targetW * 0.5,
        targetH * 0.54,
        targetW * 0.88,
        targetH * 0.5
      );
      ctx.stroke();

      // Vertical midline tick
      ctx.beginPath();
      ctx.moveTo(targetW * 0.5, targetH * 0.22);
      ctx.lineTo(targetW * 0.5, targetH * 0.78);
      ctx.stroke();
      ctx.restore();
    }

    // Subtle specular enamel light sweep during Final Smile reveal (0.80..0.98)
    if (p > 0.8 && p < 0.99) {
      const sweepP = (p - 0.8) / 0.19;
      const cx = -targetW * 0.25 + sweepP * targetW * 1.5;
      const grad = ctx.createLinearGradient(
        cx - targetW * 0.18,
        0,
        cx + targetW * 0.18,
        targetH
      );
      grad.addColorStop(0, 'rgba(255,255,255,0)');
      grad.addColorStop(0.5, 'rgba(255,255,255,0.22)');
      grad.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.save();
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, targetW, targetH);
      ctx.restore();
    }
  }, []);

  // Preload all 4 dental keyframe images
  useEffect(() => {
    let cancelled = false;
    let loadedCount = 0;

    imagesRef.current = FRAME_URLS.map((src, idx) => {
      const img = new window.Image();
      img.decoding = 'async';
      img.onload = () => {
        if (cancelled) return;
        loadedCount += 1;
        if (idx === 0 || loadedCount === FRAME_URLS.length) {
          setImagesReady(true);
          drawFrameAtProgress(progressRef.current);
        }
      };
      img.src = src;
      return img;
    });

    const handleResize = () => {
      drawFrameAtProgress(progressRef.current);
    };
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      cancelled = true;
      window.removeEventListener('resize', handleResize);
    };
  }, [drawFrameAtProgress]);

  // ScrollTrigger scrub across outer scroll-runway (CSS sticky stage prevents any overlap with following section)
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
          const p = self.progress;
          progressRef.current = p;
          drawFrameAtProgress(p);

          if (p >= 0.76) {
            setActiveStage(3);
          } else if (p >= 0.46) {
            setActiveStage(2);
          } else if (p >= 0.18) {
            setActiveStage(1);
          } else {
            setActiveStage(0);
          }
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
  }, [reducedMotion, drawFrameAtProgress]);

  // Sync static canvas if reducedMotion toggle changes
  useEffect(() => {
    if (!reducedMotion) return;
    const p = reducedView === 'after' ? 1 : 0;
    progressRef.current = p;
    setActiveStage(reducedView === 'after' ? 3 : 0);
    drawFrameAtProgress(p);
  }, [reducedMotion, reducedView, imagesReady, drawFrameAtProgress]);

  const stages = config.journey.stages;
  const currentStage = stages[activeStage] ?? stages[0];

  return (
    <section
      id="journey"
      ref={sectionRef}
      className={`relative z-10 shrink-0 scroll-mt-0 bg-[#0A2540] text-[#F6F9FB] border-b border-[#F6F9FB]/10 ${
        reducedMotion ? 'py-16 md:py-24' : 'h-[255svh] md:h-[340svh]'
      }`}
    >
      <div
        className={
          reducedMotion
            ? 'relative w-full overflow-hidden'
            : 'sticky top-0 h-[100svh] min-h-[540px] w-full overflow-hidden'
        }
      >
        {/* Subtle mint radial ambient glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto h-[320px] w-[min(90vw,680px)] rounded-full opacity-18 blur-3xl"
          style={{
            background: `radial-gradient(circle, ${config.accent} 0%, transparent 72%)`,
          }}
        />

        {/* Safe-area viewport container: accounts for sticky Header+SubNav on top AND MobileActionBar at bottom */}
        <div
          className={`relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col justify-between gap-2.5 sm:gap-4 ${
            reducedMotion
              ? ''
              : 'h-full pt-[120px] pb-[72px] md:pt-[128px] md:pb-8'
          }`}
        >
        {/* Top Title Block */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 sm:gap-4 shrink-0">
          <div className="space-y-1 sm:space-y-1.5 max-w-2xl">
            <p
              className="text-[11px] sm:text-xs font-semibold tracking-wide"
              style={{ color: config.accent }}
            >
              {t(config.journey.kickerKey)}
            </p>
            <h2 className="font-heading text-xl sm:text-3xl lg:text-[2.15rem] font-bold tracking-tight leading-snug text-balance">
              {t(config.journey.headlineKey)}
            </h2>
          </div>

          <p className="hidden md:block text-xs lg:text-sm leading-relaxed text-[#F6F9FB]/75 max-w-sm">
            {t(config.journey.subtitleKey)}
          </p>
        </div>

        {/* Centerpiece Real-Photo Scrubbed Frame Sequence */}
        <div className="relative flex-1 min-h-0 flex flex-col items-center justify-center">
          {reducedMotion && (
            <div className="mb-2.5 flex items-center justify-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setReducedView('before')}
                aria-pressed={reducedView === 'before'}
                className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors ${
                  reducedView === 'before'
                    ? 'bg-[#3DD6A5] text-[#0A2540]'
                    : 'border border-[#F6F9FB]/22 text-[#F6F9FB]/85'
                }`}
              >
                {t('clinicBraces.journey.beforeLabel')}
              </button>
              <button
                type="button"
                onClick={() => setReducedView('after')}
                aria-pressed={reducedView === 'after'}
                className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors ${
                  reducedView === 'after'
                    ? 'bg-[#3DD6A5] text-[#0A2540]'
                    : 'border border-[#F6F9FB]/22 text-[#F6F9FB]/85'
                }`}
              >
                {t('clinicBraces.journey.afterLabel')}
              </button>
            </div>
          )}

          <div className="relative w-full max-w-3xl aspect-[16/9] max-h-[min(100%,38svh)] sm:max-h-[min(100%,44svh)] lg:max-h-[min(100%,48svh)] rounded-2xl border border-[#F6F9FB]/16 bg-[#071B30] overflow-hidden shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]">
            {/* Instant pre-paint fallback image while WebP frames decode */}
            <Image
              src={FRAME_URLS[0]}
              alt={t(config.journey.headlineKey)}
              fill
              sizes="(max-width: 1024px) 100vw, 768px"
              referrerPolicy="no-referrer"
              className={`object-cover transition-opacity duration-300 ${
                imagesReady ? 'opacity-0 pointer-events-none' : 'opacity-100'
              }`}
            />

            {/* Smoothly scrubbed 60-frame real dental sequence canvas */}
            <canvas
              ref={canvasRef}
              aria-label={t(config.journey.headlineKey)}
              role="img"
              className="relative z-10 block h-full w-full"
            />

            {/* Subtle dark vignette around lip edges for seamless #0A2540 integration */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-20"
              style={{
                boxShadow: 'inset 0 0 42px rgba(10, 37, 64, 0.72)',
              }}
            />

          </div>
        </div>

        {/* Bottom Active Stage Caption & Full-Word 4-Stage Rail */}
        <div className="space-y-2 sm:space-y-3 shrink-0">
          <div className="min-h-[76px] sm:min-h-[62px] rounded-xl border border-[#F6F9FB]/16 bg-[#133252]/85 px-3.5 py-2.5 sm:px-5 sm:py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 sm:gap-4">
            <div className="flex items-center gap-2.5 shrink-0">
              <span
                className="inline-flex h-6 w-6 sm:h-7 sm:w-7 shrink-0 items-center justify-center rounded-md text-[11px] sm:text-xs font-bold tabular-nums text-[#0A2540]"
                style={{ backgroundColor: config.accent }}
              >
                {currentStage.index}
              </span>
              <span className="font-heading text-sm sm:text-base font-bold text-[#F6F9FB]">
                {t(currentStage.titleKey)}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#F6F9FB]/85 leading-relaxed">
              {t(currentStage.captionKey)}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 sm:gap-3">
            {stages.map((stage, idx) => {
              const isCurrent = idx === activeStage;
              const isPassed = idx < activeStage;
              return (
                <div
                  key={stage.id}
                  className={`rounded-lg border px-2.5 py-2 transition-[border-color,background-color,opacity] duration-200 ${
                    isCurrent
                      ? 'border-[#3DD6A5] bg-[#133252] opacity-100'
                      : isPassed
                        ? 'border-[#3DD6A5]/45 bg-[#133252]/55 opacity-90'
                        : 'border-[#F6F9FB]/14 bg-[#0E2D4C]/55 opacity-70'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-0.5">
                    <span
                      className="text-[11px] font-bold tabular-nums"
                      style={{
                        color: isCurrent || isPassed ? config.accent : '#9FB3C8',
                      }}
                    >
                      {stage.index}
                    </span>
                    <span
                      className="h-1 w-5 sm:w-6 rounded-full transition-colors duration-200"
                      style={{
                        backgroundColor: isCurrent
                          ? config.accent
                          : isPassed
                            ? 'rgba(61, 214, 165, 0.45)'
                            : 'rgba(246, 249, 251, 0.16)',
                      }}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="text-[11px] sm:text-xs font-semibold text-[#F6F9FB] leading-snug">
                    {t(stage.titleKey)}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
        </div>
      </div>
    </section>
  );
}
