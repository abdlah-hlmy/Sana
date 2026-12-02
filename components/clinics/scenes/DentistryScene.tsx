'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useTranslations } from 'next-intl';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ClinicPageConfig } from '@/data/clinics/types';
import { dentistryExtraConfig } from '@/data/clinics/dentistry';
import { useMotionSettings } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

type JourneyBranch = 'cavity' | 'chipped';

interface DentistrySceneProps {
  config: ClinicPageConfig;
}

const CAVITY_FRAMES = [
  '/images/dentistry-molar-before.jpg',
  '/images/dentistry-molar-prep.jpg',
  '/images/dentistry-molar-restored.jpg',
] as const;

const CHIPPED_FRAMES = [
  '/images/dentistry-incisor-chipped.jpg',
  '/images/dentistry-incisor-bonding.jpg',
  '/images/dentistry-incisor-restored.jpg',
] as const;

function clamp01(v: number): number {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

export function DentistryScene({ config }: DentistrySceneProps) {
  const t = useTranslations();
  const { reducedMotion } = useMotionSettings();

  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const frameBoxRef = useRef<HTMLDivElement>(null);

  const cavityImgsRef = useRef<(HTMLImageElement | null)[]>([]);
  const chippedImgsRef = useRef<(HTMLImageElement | null)[]>([]);
  const progressRef = useRef(0);

  const [branch, setBranch] = useState<JourneyBranch>('cavity');
  const branchRef = useRef<JourneyBranch>('cavity');
  branchRef.current = branch;

  const [imagesReady, setImagesReady] = useState(false);
  const [activeStage, setActiveStage] = useState(0);
  const [reducedView, setReducedView] = useState<'before' | 'after'>('before');

  const drawFrameAtProgress = useCallback((progress: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const currentBranch = branchRef.current;
    const imgs =
      currentBranch === 'cavity' ? cavityImgsRef.current : chippedImgsRef.current;

    const firstValid = imgs.find(
      (img) => img && img.complete && img.naturalWidth > 0
    );
    if (!firstValid) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    const targetW = Math.max(1, Math.round(rect.width * dpr));
    const targetH = Math.max(1, Math.round(rect.height * dpr));

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    const p = clamp01(progress);
    ctx.clearRect(0, 0, targetW, targetH);

    // Map 0..1 smoothly across clinical macro photo sequence:
    // 0.00..0.30 -> Frame 0 (fracture / decay checkup & diagnosis)
    // 0.30..0.54 -> Blend Frame 0 -> Frame 1 (prep & placing composite layer)
    // 0.54..0.68 -> Plateau on Frame 1 (composite filling positioned in defect)
    // 0.68..0.90 -> Blend Frame 1 -> Frame 2 (final sculpting & enamel polish)
    // 0.90..1.00 -> Frame 2 (finished natural tooth)
    let idxA = 0;
    let idxB = 0;
    let mix = 0;

    if (p < 0.3) {
      idxA = 0;
      idxB = 0;
      mix = 0;
    } else if (p < 0.54) {
      idxA = 0;
      idxB = 1;
      mix = smoothstep(0.3, 0.54, p);
    } else if (p < 0.68) {
      idxA = 1;
      idxB = 1;
      mix = 0;
    } else if (p < 0.9) {
      idxA = 1;
      idxB = 2;
      mix = smoothstep(0.68, 0.9, p);
    } else {
      idxA = 2;
      idxB = 2;
      mix = 0;
    }

    const imgA = imgs[idxA] && imgs[idxA]!.complete ? imgs[idxA]! : firstValid;
    const imgB = imgs[idxB] && imgs[idxB]!.complete ? imgs[idxB]! : imgA;

    // Gentle optical macro focus zoom across inspection & polish
    const focusBump =
      currentBranch === 'cavity'
        ? Math.sin(clamp01((p - 0.12) / 0.72) * Math.PI) * 0.055
        : Math.sin(clamp01((p - 0.12) / 0.72) * Math.PI) * 0.045;
    const zoom = 1 + p * 0.045 + focusBump;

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
    if (idxB !== idxA && mix > 0.004) {
      drawCover(imgB, mix);
    }

    // Stage 1 (0.01..0.22): Subtle optical aqua scan line gliding across the crown
    if (p > 0.01 && p < 0.23) {
      const scanP = (p - 0.01) / 0.22;
      const alpha =
        scanP < 0.18
          ? scanP / 0.18
          : scanP > 0.82
            ? (1 - scanP) / 0.18
            : 1;
      const scanY = targetH * (0.16 + scanP * 0.68);
      const beamGrad = ctx.createLinearGradient(0, scanY - 18 * dpr, 0, scanY + 18 * dpr);
      beamGrad.addColorStop(0, 'rgba(43, 184, 201, 0)');
      beamGrad.addColorStop(0.5, `rgba(43, 184, 201, ${(0.22 * alpha).toFixed(3)})`);
      beamGrad.addColorStop(1, 'rgba(43, 184, 201, 0)');

      ctx.save();
      ctx.fillStyle = beamGrad;
      ctx.fillRect(0, scanY - 18 * dpr, targetW, 36 * dpr);

      ctx.strokeStyle = `rgba(43, 184, 201, ${(0.72 * alpha).toFixed(3)})`;
      ctx.lineWidth = Math.max(1.2, 1.8 * dpr);
      ctx.beginPath();
      ctx.moveTo(targetW * 0.14, scanY);
      ctx.lineTo(targetW * 0.86, scanY);
      ctx.stroke();
      ctx.restore();
    }

    // Stage 2-3 (0.18..0.60): Precision aqua diagnostic reticle + restorative depth arc
    if (p > 0.18 && p < 0.62) {
      const guideAlpha =
        p < 0.26 ? (p - 0.18) / 0.08 : p > 0.52 ? (0.62 - p) / 0.1 : 1;

      const cx = currentBranch === 'cavity' ? targetW * 0.50 : targetW * 0.465;
      const cy = currentBranch === 'cavity' ? targetH * 0.48 : targetH * 0.61;
      const radius = Math.min(targetW, targetH) * (currentBranch === 'cavity' ? 0.15 : 0.105);

      ctx.save();
      ctx.strokeStyle = `rgba(43, 184, 201, ${(0.68 * guideAlpha).toFixed(3)})`;
      ctx.lineWidth = Math.max(1.2, 1.6 * dpr);
      ctx.setLineDash([5 * dpr, 5 * dpr]);
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      // Subtle architectural cross-axis ticks
      ctx.setLineDash([]);
      ctx.strokeStyle = `rgba(43, 184, 201, ${(0.38 * guideAlpha).toFixed(3)})`;
      ctx.beginPath();
      ctx.moveTo(cx - radius * 1.45, cy);
      ctx.lineTo(cx - radius * 1.08, cy);
      ctx.moveTo(cx + radius * 1.08, cy);
      ctx.lineTo(cx + radius * 1.45, cy);
      ctx.stroke();
      ctx.restore();
    }

    // Stage 4 (0.60..0.82): Subtle aqua bonding horizon contour
    if (p > 0.58 && p < 0.83) {
      const bondAlpha =
        p < 0.66 ? (p - 0.58) / 0.08 : p > 0.76 ? (0.83 - p) / 0.07 : 1;
      ctx.save();
      ctx.strokeStyle = `rgba(43, 184, 201, ${(0.42 * bondAlpha).toFixed(3)})`;
      ctx.lineWidth = Math.max(1.2, 1.5 * dpr);
      ctx.setLineDash([6 * dpr, 6 * dpr]);
      ctx.beginPath();
      ctx.moveTo(targetW * 0.18, targetH * 0.5);
      ctx.quadraticCurveTo(
        targetW * 0.5,
        targetH * 0.56,
        targetW * 0.82,
        targetH * 0.5
      );
      ctx.stroke();
      ctx.restore();
    }

    // Stage 5 (0.82..0.99): Warm soft-gold #E8C98A enamel polish light sweep
    if (p > 0.82 && p < 0.99) {
      const sweepP = (p - 0.82) / 0.17;
      const sx = -targetW * 0.25 + sweepP * targetW * 1.5;
      const grad = ctx.createLinearGradient(
        sx - targetW * 0.18,
        0,
        sx + targetW * 0.18,
        targetH
      );
      grad.addColorStop(0, 'rgba(232, 201, 138, 0)');
      grad.addColorStop(0.46, 'rgba(232, 201, 138, 0.22)');
      grad.addColorStop(0.54, 'rgba(255, 255, 255, 0.26)');
      grad.addColorStop(1, 'rgba(232, 201, 138, 0)');

      ctx.save();
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, targetW, targetH);
      ctx.restore();
    }
  }, []);

  // Preload photorealistic dentistry macro frames for both pathways
  useEffect(() => {
    let cancelled = false;
    let loaded = 0;

    const loadGroup = (
      urls: readonly string[],
      store: React.MutableRefObject<(HTMLImageElement | null)[]>,
      markPrimary: boolean
    ) => {
      store.current = urls.map((src, idx) => {
        const img = new window.Image();
        img.decoding = 'async';
        img.onload = () => {
          if (cancelled) return;
          loaded += 1;
          if ((markPrimary && idx === 0) || loaded >= urls.length) {
            setImagesReady(true);
            drawFrameAtProgress(progressRef.current);
          }
        };
        img.src = src;
        return img;
      });
    };

    loadGroup(CAVITY_FRAMES, cavityImgsRef, true);
    loadGroup(CHIPPED_FRAMES, chippedImgsRef, false);

    const handleResize = () => drawFrameAtProgress(progressRef.current);
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      cancelled = true;
      window.removeEventListener('resize', handleResize);
    };
  }, [drawFrameAtProgress]);

  // Subtle interactive 3D-perspective tilt on desktop hover (never overflows container)
  useEffect(() => {
    const box = frameBoxRef.current;
    if (!box || reducedMotion) return;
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
  }, [reducedMotion]);

  const syncFromProgress = useCallback(
    (p: number) => {
      const clamped = clamp01(p);
      progressRef.current = clamped;
      drawFrameAtProgress(clamped);

      if (clamped >= 0.8) {
        setActiveStage(4);
      } else if (clamped >= 0.58) {
        setActiveStage(3);
      } else if (clamped >= 0.38) {
        setActiveStage(2);
      } else if (clamped >= 0.18) {
        setActiveStage(1);
      } else {
        setActiveStage(0);
      }
    },
    [drawFrameAtProgress]
  );

  // ScrollTrigger scrub across outer scroll runway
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
  }, [branch, reducedMotion, syncFromProgress]);

  useEffect(() => {
    if (!reducedMotion) return;
    const p = reducedView === 'after' ? 1 : 0;
    syncFromProgress(p);
  }, [reducedMotion, reducedView, branch, imagesReady, syncFromProgress]);

  const handleBranchSwitch = (nextBranch: JourneyBranch) => {
    if (nextBranch === branch) return;
    branchRef.current = nextBranch;
    setBranch(nextBranch);
    setReducedView('before');
    window.requestAnimationFrame(() => {
      drawFrameAtProgress(progressRef.current);
    });
  };

  const handleStageSelect = (idx: number) => {
    const stageProgressPoints = [0.06, 0.24, 0.46, 0.62, 0.94];
    const targetP = stageProgressPoints[idx] ?? 0;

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

  const branches = dentistryExtraConfig.journeyBranches;
  const stages =
    branch === 'cavity' ? branches.cavityStages : branches.chippedStages;
  const currentStage = stages[activeStage] ?? stages[0];
  const fallbackImg =
    branch === 'cavity' ? CAVITY_FRAMES[0] : CHIPPED_FRAMES[0];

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
        {/* Subtle aqua-teal ambient backdrop glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 mx-auto h-[340px] w-[min(90vw,680px)] rounded-full opacity-20 blur-3xl"
          style={{
            background: `radial-gradient(circle, ${config.accent} 0%, transparent 72%)`,
          }}
        />

        {/* Safe-area viewport container: respects sticky Header+SubNav on top AND MobileActionBar at bottom */}
        <div
          className={`relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 flex flex-col justify-between gap-2 sm:gap-3.5 ${
            reducedMotion
              ? ''
              : 'h-full pt-[114px] pb-[68px] md:pt-[124px] md:pb-8'
          }`}
        >
          {/* Top Header + Branch Toggle Chips */}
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

            {/* Cavity / Chipped Tooth Switcher */}
            <div
              role="tablist"
              aria-label={t(config.journey.headlineKey)}
              className="inline-flex items-center gap-1 rounded-xl border border-[#F6F9FB]/16 bg-[#071B30] p-1 self-start md:self-auto shrink-0"
            >
              {(
                [
                  { id: 'cavity' as const, labelKey: branches.cavityLabelKey },
                  { id: 'chipped' as const, labelKey: branches.chippedLabelKey },
                ] as const
              ).map((item) => {
                const isSelected = branch === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleBranchSwitch(item.id)}
                    style={
                      isSelected
                        ? { backgroundColor: config.accent, color: '#0A2540' }
                        : undefined
                    }
                    className={`min-h-[36px] sm:min-h-[38px] rounded-lg px-3.5 sm:px-4 py-1 text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap ${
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

          {/* Framed Photorealistic Macro Sequence Stage (bounded strictly inside viewport height on all screens) */}
          <div className="relative flex-1 min-h-0 flex flex-col items-center justify-center">
            {reducedMotion && (
              <div className="mb-2.5 flex items-center justify-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setReducedView('before')}
                  aria-pressed={reducedView === 'before'}
                  className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors ${
                    reducedView === 'before'
                      ? 'bg-[#2BB8C9] text-[#0A2540]'
                      : 'border border-[#F6F9FB]/22 text-[#F6F9FB]/85'
                  }`}
                >
                  {t(branches.beforeLabelKey)}
                </button>
                <button
                  type="button"
                  onClick={() => setReducedView('after')}
                  aria-pressed={reducedView === 'after'}
                  className={`min-h-[38px] rounded-lg px-4 py-1.5 text-xs font-semibold transition-colors ${
                    reducedView === 'after'
                      ? 'bg-[#2BB8C9] text-[#0A2540]'
                      : 'border border-[#F6F9FB]/22 text-[#F6F9FB]/85'
                  }`}
                >
                  {t(branches.afterLabelKey)}
                </button>
              </div>
            )}

            <div
              ref={frameBoxRef}
              style={{ transformStyle: 'preserve-3d', perspective: '900px' }}
              className="relative w-full max-w-3xl aspect-[16/9] max-h-[min(100%,35svh)] sm:max-h-[min(100%,44svh)] lg:max-h-[min(100%,48svh)] rounded-2xl border border-[#F6F9FB]/16 bg-[#071B30] overflow-hidden shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]"
            >
              {/* Instant pre-paint fallback image while high-res photos decode */}
              <Image
                src={fallbackImg}
                alt={t(config.journey.headlineKey)}
                fill
                sizes="(max-width: 1024px) 100vw, 768px"
                referrerPolicy="no-referrer"
                className={`object-cover transition-opacity duration-300 ${
                  imagesReady ? 'opacity-0 pointer-events-none' : 'opacity-100'
                }`}
              />

              {/* Smoothly scrubbed 60-frame real clinical photography canvas */}
              <canvas
                ref={canvasRef}
                aria-label={t(config.journey.headlineKey)}
                role="img"
                className="relative z-10 block h-full w-full"
              />

              {/* Subtle dark navy vignette integrating clinical frame into studio dark canvas */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20"
                style={{
                  boxShadow: 'inset 0 0 42px rgba(10, 37, 64, 0.72)',
                }}
              />

            </div>
          </div>

          {/* Bottom Active Stage Caption & Interactive 5-Stage Progress Rail */}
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

            <div className="grid grid-cols-5 gap-1.5 sm:gap-2.5">
              {stages.map((stage, idx) => {
                const isCurrent = idx === activeStage;
                const isPassed = idx < activeStage;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => handleStageSelect(idx)}
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`text-start rounded-lg border px-2 py-1.5 sm:px-2.5 sm:py-2 transition-[border-color,background-color,opacity] duration-200 ${
                      isCurrent
                        ? 'border-[#2BB8C9] bg-[#133252] opacity-100'
                        : isPassed
                          ? 'border-[#2BB8C9]/45 bg-[#133252]/75 opacity-90 hover:opacity-100'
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
                        className="h-1 w-3 sm:w-5 rounded-full transition-colors duration-200"
                        style={{
                          backgroundColor: isCurrent
                            ? config.accent
                            : isPassed
                              ? 'rgba(43, 184, 201, 0.45)'
                              : 'rgba(246, 249, 251, 0.16)',
                        }}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="text-[10px] sm:text-xs font-semibold text-[#F6F9FB] leading-snug truncate">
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
