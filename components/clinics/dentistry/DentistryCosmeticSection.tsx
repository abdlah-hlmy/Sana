'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { ChevronDown } from 'lucide-react';
import type { ClinicPageConfig } from '@/data/clinics/types';
import { dentistryExtraConfig } from '@/data/clinics/dentistry';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { SplitReveal } from '@/components/motion/SplitReveal';

interface DentistryCosmeticSectionProps {
  config: ClinicPageConfig;
}

/**
 * Calibrated enamel-only shade grading parameters.
 * warmth > 0 warms toward ivory (S1/S2); brightnessLift > 0 lifts toward natural pearl (S4-S6).
 * Applied strictly to masked tooth enamel pixels; lips, gums, and skin remain 100% original.
 */
const SHADE_GRADE_PARAMS: readonly {
  warmth: number;
  brightnessLift: number;
  blueLift: number;
  contrastBoost: number;
}[] = [
  { warmth: 0.24, brightnessLift: -0.075, blueLift: -0.15, contrastBoost: 1.02 }, // S1 Warm Natural
  { warmth: 0.13, brightnessLift: -0.035, blueLift: -0.08, contrastBoost: 1.02 }, // S2 Soft Ivory
  { warmth: 0.02, brightnessLift: 0.0, blueLift: 0.0, contrastBoost: 1.0 },       // S3 Balanced Natural
  { warmth: -0.04, brightnessLift: 0.055, blueLift: 0.075, contrastBoost: 1.03 }, // S4 Clean Pearl
  { warmth: -0.08, brightnessLift: 0.105, blueLift: 0.135, contrastBoost: 1.04 }, // S5 Radiant Bright
  { warmth: -0.11, brightnessLift: 0.155, blueLift: 0.195, contrastBoost: 1.06 }, // S6 High-Value Pearl
];

function smoothstep(edge0: number, edge1: number, x: number): number {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

export function DentistryCosmeticSection({
  config,
}: DentistryCosmeticSectionProps) {
  const t = useTranslations();
  const locale = useLocale();
  const isRtl = locale === 'ar';

  const { cosmetic } = dentistryExtraConfig;
  const shades = cosmetic.shadeGuide.steps;

  const [shadeIdx, setShadeIdx] = useState(2);
  const [openCosmeticId, setOpenCosmeticId] = useState<string | null>(
    cosmetic.items[0]?.id ?? null
  );
  const [canvasReady, setCanvasReady] = useState(false);

  const trackRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const bufferRef = useRef<{
    w: number;
    h: number;
    orig: Uint8ClampedArray;
    mask: Float32Array;
  } | null>(null);

  const activeShade = shades[shadeIdx] ?? shades[0];

  const renderToothShadeCanvas = useCallback((idx: number) => {
    const canvas = canvasRef.current;
    const buf = bufferRef.current;
    if (!canvas || !buf) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { w, h, orig, mask } = buf;
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }

    const grade = SHADE_GRADE_PARAMS[idx] ?? SHADE_GRADE_PARAMS[2];
    const out = ctx.createImageData(w, h);
    const dst = out.data;

    for (let p = 0; p < w * h; p++) {
      const i = p * 4;
      const r0 = orig[i];
      const g0 = orig[i + 1];
      const b0 = orig[i + 2];
      const a0 = orig[i + 3];
      const wt = mask[p];

      if (wt <= 0.002) {
        dst[i] = r0;
        dst[i + 1] = g0;
        dst[i + 2] = b0;
        dst[i + 3] = a0;
        continue;
      }

      // Normalize 0..1
      let rn = r0 / 255;
      let gn = g0 / 255;
      let bn = b0 / 255;

      // Apply enamel-only tone adjustment while preserving surface micro-texture & specular highlights
      const luma = 0.299 * rn + 0.587 * gn + 0.114 * bn;
      const highlightProtect = 1 - Math.max(0, (luma - 0.86) / 0.14) * 0.55;

      if (grade.warmth > 0) {
        // S1-S2: natural warm ivory shift on teeth only
        rn = rn + grade.warmth * 0.12 * highlightProtect;
        gn = gn + grade.warmth * 0.02 * highlightProtect;
        bn = bn + grade.blueLift * 0.72 * highlightProtect;
      } else if (grade.brightnessLift > 0) {
        // S4-S6: reduce yellow chroma & lift pearl value naturally
        const targetNeutral = Math.max(luma, (rn + gn + bn) / 3);
        const neutralBlend = Math.min(0.65, -grade.warmth * 4.2);
        rn = rn * (1 - neutralBlend) + targetNeutral * neutralBlend;
        gn = gn * (1 - neutralBlend) + targetNeutral * neutralBlend;
        bn =
          bn * (1 - neutralBlend) +
          (targetNeutral + grade.blueLift * 0.22) * neutralBlend;
      }

      // Contrast & brightness lift around enamel midtones
      const lift = grade.brightnessLift * highlightProtect;
      rn = (rn - 0.55) * grade.contrastBoost + 0.55 + lift;
      gn = (gn - 0.55) * grade.contrastBoost + 0.55 + lift;
      bn = (bn - 0.55) * grade.contrastBoost + 0.55 + lift + Math.max(0, grade.blueLift * 0.12 * highlightProtect);

      const r1 = Math.max(0, Math.min(255, Math.round(rn * 255)));
      const g1 = Math.max(0, Math.min(255, Math.round(gn * 255)));
      const b1 = Math.max(0, Math.min(255, Math.round(bn * 255)));

      dst[i] = Math.round(r0 + (r1 - r0) * wt);
      dst[i + 1] = Math.round(g0 + (g1 - g0) * wt);
      dst[i + 2] = Math.round(b0 + (b1 - b0) * wt);
      dst[i + 3] = a0;
    }

    ctx.putImageData(out, 0, 0);
  }, []);

  // Load natural smile photo once & build feathered tooth-only pixel mask
  useEffect(() => {
    let cancelled = false;
    const img = new window.Image();
    img.decoding = 'async';
    img.onload = () => {
      if (cancelled) return;
      const targetW = Math.min(760, img.naturalWidth || 760);
      const targetH = Math.round(
        targetW * ((img.naturalHeight || 428) / (img.naturalWidth || 760))
      );

      const off = document.createElement('canvas');
      off.width = targetW;
      off.height = targetH;
      const octx = off.getContext('2d');
      if (!octx) return;

      octx.drawImage(img, 0, 0, targetW, targetH);
      const orig = octx.getImageData(0, 0, targetW, targetH).data;
      const rawMask = new Float32Array(targetW * targetH);

      for (let y = 0; y < targetH; y++) {
        const ny = y / targetH;
        // Upper teeth arch vertical bounds (0.305..0.665); excludes upper gums/lip and lower lip
        if (ny < 0.305 || ny > 0.665) continue;

        for (let x = 0; x < targetW; x++) {
          const nx = x / targetW;
          if (nx < 0.12 || nx > 0.88) continue;

          // Smooth elliptical mouth-arch envelope centered on upper dental arch
          const dx = (nx - 0.5) / 0.365;
          const dy = (ny - 0.485) / 0.18;
          const ell = dx * dx + dy * dy;
          if (ell >= 1.0) continue;

          const archWeight = 1 - smoothstep(0.65, 1.0, ell);

          const i = (y * targetW + x) * 4;
          const r = orig[i] / 255;
          const g = orig[i + 1] / 255;
          const b = orig[i + 2] / 255;

          const luma = 0.299 * r + 0.587 * g + 0.114 * b;
          const pinkness = r - g; // Gums & lips have high R-G (~0.18-0.38); enamel is low (~0.01-0.11)
          const redVsBlue = r - b;

          // Isolate enamel pixels: bright enough (excludes dark mouth interior) AND non-pink (excludes gums/lips)
          const lumaScore = smoothstep(0.42, 0.60, luma);
          const nonPinkScore = 1 - smoothstep(0.085, 0.145, pinkness);
          const nonGumScore = 1 - smoothstep(0.20, 0.29, redVsBlue);

          rawMask[y * targetW + x] =
            archWeight * lumaScore * nonPinkScore * nonGumScore;
        }
      }

      // Fast 2-pass separable box blur (radius 2) for silky-smooth gumline edge feathering
      const tmp = new Float32Array(targetW * targetH);
      const mask = new Float32Array(targetW * targetH);
      for (let y = 0; y < targetH; y++) {
        const rowOffset = y * targetW;
        for (let x = 0; x < targetW; x++) {
          let sum = 0;
          let cnt = 0;
          for (let k = -2; k <= 2; k++) {
            const xx = x + k;
            if (xx >= 0 && xx < targetW) {
              sum += rawMask[rowOffset + xx];
              cnt++;
            }
          }
          tmp[rowOffset + x] = sum / cnt;
        }
      }
      for (let y = 0; y < targetH; y++) {
        for (let x = 0; x < targetW; x++) {
          let sum = 0;
          let cnt = 0;
          for (let k = -2; k <= 2; k++) {
            const yy = y + k;
            if (yy >= 0 && yy < targetH) {
              sum += tmp[yy * targetW + x];
              cnt++;
            }
          }
          mask[y * targetW + x] = sum / cnt;
        }
      }

      bufferRef.current = { w: targetW, h: targetH, orig, mask };
      setCanvasReady(true);
    };
    img.src = '/images/dentistry-smile-natural.jpg';

    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (canvasReady) {
      renderToothShadeCanvas(shadeIdx);
    }
  }, [canvasReady, shadeIdx, renderToothShadeCanvas]);

  const updateShadeFromClientX = (clientX: number) => {
    const track = trackRef.current;
    if (!track) return;
    const rect = track.getBoundingClientRect();
    if (rect.width <= 0) return;
    let ratio = (clientX - rect.left) / rect.width;
    if (isRtl) {
      ratio = 1 - ratio;
    }
    const clamped = Math.max(0, Math.min(1, ratio));
    const idx = Math.round(clamped * (shades.length - 1));
    setShadeIdx(idx);
  };

  const handleSliderPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();
    draggingRef.current = true;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unavailable
    }
    updateShadeFromClientX(e.clientX);
  };

  const handleSliderPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateShadeFromClientX(e.clientX);
  };

  const handleSliderPointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore
    }
  };

  const handleSliderKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const incKey = isRtl ? 'ArrowLeft' : 'ArrowRight';
    const decKey = isRtl ? 'ArrowRight' : 'ArrowLeft';

    if (e.key === incKey || e.key === 'ArrowUp') {
      e.preventDefault();
      setShadeIdx((prev) => Math.min(shades.length - 1, prev + 1));
    } else if (e.key === decKey || e.key === 'ArrowDown') {
      e.preventDefault();
      setShadeIdx((prev) => Math.max(0, prev - 1));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setShadeIdx(0);
    } else if (e.key === 'End') {
      e.preventDefault();
      setShadeIdx(shades.length - 1);
    }
  };

  const thumbPct = (shadeIdx / (shades.length - 1)) * 100;

  return (
    <section
      id="cosmetic"
      className="relative z-20 shrink-0 scroll-mt-28 md:scroll-mt-32 bg-[#FFFFFF] border-b border-[#0A2540]/8 py-16 md:py-24 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Heading Row */}
        <div className="max-w-2xl space-y-3">
          <RevealOnScroll>
            <p
              className="text-xs sm:text-sm font-semibold"
              style={{ color: config.accentDeepText }}
            >
              {t(cosmetic.kickerKey)}
            </p>
          </RevealOnScroll>
          <SplitReveal
            as="h2"
            text={t(cosmetic.headlineKey)}
            className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A2540] text-balance"
          />
          <RevealOnScroll delay={0.08}>
            <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/75">
              {t(cosmetic.subtitleKey)}
            </p>
          </RevealOnScroll>
        </div>

        {/* Asymmetrical Split with Tooth-Only Real-Photo Shade Guide */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left/Start: Interactive Tooth Shade Guide */}
          <RevealOnScroll className="lg:col-span-6 relative">
            <div className="rounded-3xl bg-[#0A2540] text-[#F6F9FB] p-6 sm:p-8 space-y-6 shadow-[0_24px_60px_-24px_rgba(10,37,64,0.3)]">
              <div className="space-y-1.5">
                <h3 className="font-heading text-xl sm:text-2xl font-bold">
                  {t(cosmetic.shadeGuide.titleKey)}
                </h3>
                <p className="text-xs sm:text-sm text-[#F6F9FB]/75 leading-relaxed">
                  {t(cosmetic.shadeGuide.subtitleKey)}
                </p>
              </div>

              {/* Real Smile Photograph with Pixel-Isolated Teeth-Only Shade Canvas */}
              <div className="rounded-2xl border border-[#F6F9FB]/14 bg-[#071B30] p-3.5 sm:p-4 space-y-3">
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#F6F9FB]/12 bg-[#071B30]">
                  {/* Base pre-paint fallback while canvas buffer initializes */}
                  <Image
                    src="/images/dentistry-smile-natural.jpg"
                    alt={t(activeShade.labelKey)}
                    fill
                    sizes="(max-width: 1024px) 100vw, 560px"
                    referrerPolicy="no-referrer"
                    className={`object-cover object-center transition-opacity duration-200 ${
                      canvasReady ? 'opacity-0 pointer-events-none' : 'opacity-100'
                    }`}
                  />

                  <canvas
                    ref={canvasRef}
                    role="img"
                    aria-label={t(activeShade.labelKey)}
                    className={`relative z-10 block h-full w-full object-cover transition-opacity duration-200 ${
                      canvasReady ? 'opacity-100' : 'opacity-0'
                    }`}
                  />

                  {/* Subtle edge vignette */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-20"
                    style={{
                      boxShadow: 'inset 0 0 32px rgba(7, 27, 48, 0.52)',
                    }}
                  />
                </div>

                <div className="flex items-center justify-between w-full px-1 text-xs">
                  <span className="font-mono text-[#2BB8C9] font-semibold">
                    {activeShade.code}
                  </span>
                  <span className="font-semibold text-[#F6F9FB]">
                    {t(activeShade.labelKey)}
                  </span>
                </div>
              </div>

              {/* Draggable + Keyboard ARIA Slider Track */}
              <div className="space-y-4">
                <div
                  ref={trackRef}
                  role="slider"
                  tabIndex={0}
                  aria-label={t(cosmetic.shadeGuide.sliderAriaKey)}
                  aria-valuemin={0}
                  aria-valuemax={shades.length - 1}
                  aria-valuenow={shadeIdx}
                  aria-valuetext={t(activeShade.labelKey)}
                  onPointerDown={handleSliderPointerDown}
                  onPointerMove={handleSliderPointerMove}
                  onPointerUp={handleSliderPointerUp}
                  onPointerCancel={handleSliderPointerUp}
                  onKeyDown={handleSliderKeyDown}
                  className="relative h-11 flex items-center cursor-pointer select-none touch-none focus-visible:outline-2 focus-visible:outline-[#2BB8C9] rounded-lg"
                >
                  <div className="h-3 w-full rounded-full overflow-hidden flex border border-[#F6F9FB]/20">
                    {shades.map((s) => (
                      <div
                        key={s.id}
                        className="flex-1 h-full"
                        style={{ backgroundColor: s.swatchHex }}
                      />
                    ))}
                  </div>
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 -translate-y-1/2 h-7 w-7 rounded-full border-2 border-[#2BB8C9] bg-[#0A2540] shadow-lg transition-[left,right] duration-150"
                    style={
                      isRtl
                        ? { right: `calc(${thumbPct}% - 14px)` }
                        : { left: `calc(${thumbPct}% - 14px)` }
                    }
                  />
                </div>

                {/* Clickable Swatch Buttons */}
                <div className="grid grid-cols-6 gap-2">
                  {shades.map((s, idx) => {
                    const selected = idx === shadeIdx;
                    return (
                      <button
                        key={s.id}
                        type="button"
                        onClick={() => setShadeIdx(idx)}
                        aria-label={t(s.labelKey)}
                        aria-pressed={selected}
                        className={`min-h-[42px] rounded-lg border flex flex-col items-center justify-center gap-1 p-1.5 transition-transform ${
                          selected
                            ? 'border-[#2BB8C9] bg-[#133252] scale-105'
                            : 'border-[#F6F9FB]/15 bg-[#071B30]/70 hover:border-[#F6F9FB]/35'
                        }`}
                      >
                        <span
                          className="h-3.5 w-6 rounded-sm border border-[#0A2540]/20"
                          style={{ backgroundColor: s.swatchHex }}
                          aria-hidden="true"
                        />
                        <span className="text-[10px] font-mono text-[#F6F9FB]/85">
                          {s.code}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="text-xs leading-relaxed text-[#F6F9FB]/70 border-t border-[#F6F9FB]/12 pt-4">
                {t(cosmetic.shadeGuide.disclaimerKey)}
              </p>
            </div>
          </RevealOnScroll>

          {/* Right/End: Cosmetic Options with Inline "Good to Know" Expanders */}
          <div className="lg:col-span-6 lg:pt-6 space-y-5">
            <h3
              className="text-xs font-bold tracking-wide"
              style={{ color: config.accentDeepText }}
            >
              {t(cosmetic.treatmentsTitleKey)}
            </h3>

            <div className="space-y-3">
              {cosmetic.items.map((item) => {
                const isOpen = openCosmeticId === item.id;
                const panelId = `cosmetic-note-${item.id}`;
                return (
                  <div
                    key={item.id}
                    className={`rounded-2xl border transition-[border-color,background-color] duration-200 ${
                      isOpen
                        ? 'border-[#2BB8C9]/65 bg-[#E1F6F8]/35'
                        : 'border-[#0A2540]/12 bg-[#F6F9FB]/75 hover:border-[#0A2540]/28'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() =>
                        setOpenCosmeticId((prev) =>
                          prev === item.id ? null : item.id
                        )
                      }
                      className="w-full min-h-[58px] p-5 flex items-start justify-between gap-4 text-start"
                    >
                      <div className="space-y-1">
                        <h4 className="font-heading text-lg font-bold text-[#0A2540]">
                          {t(item.titleKey)}
                        </h4>
                        <p className="text-sm text-[#0A2540]/75 leading-relaxed">
                          {t(item.summaryKey)}
                        </p>
                      </div>
                      <span
                        className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                          isOpen
                            ? 'border-[#2BB8C9] bg-[#FFFFFF] text-[#0A2540]'
                            : 'border-[#0A2540]/14 text-[#0A2540]/70'
                        }`}
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform duration-200 ${
                            isOpen ? 'rotate-180' : 'rotate-0'
                          }`}
                        />
                      </span>
                    </button>

                    <div
                      id={panelId}
                      className={`grid transition-[grid-template-rows] duration-250 ease-out ${
                        isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 pb-5 pt-3 border-t border-[#0A2540]/10 space-y-2">
                          <p
                            className="text-xs font-bold"
                            style={{ color: config.accentDeepText }}
                          >
                            {t(item.goodToKnowTitleKey)}
                          </p>
                          <ul className="space-y-1.5 text-xs sm:text-sm text-[#0A2540]/80 leading-relaxed">
                            {item.goodToKnowKeys.map((noteKey, idx) => (
                              <li key={noteKey} className="flex items-start gap-2">
                                <span
                                  className="font-bold tabular-nums shrink-0"
                                  style={{ color: config.accentDeepText }}
                                >
                                  0{idx + 1}
                                </span>
                                <span>{t(noteKey)}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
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
