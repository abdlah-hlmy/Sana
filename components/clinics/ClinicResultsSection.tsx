'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { MoveHorizontal } from 'lucide-react';
import type { ClinicPageConfig, ClinicResultCaseItem } from '@/data/clinics/types';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { SplitReveal } from '@/components/motion/SplitReveal';

interface ClinicResultsSectionProps {
  config: ClinicPageConfig;
}

const PHOTO_CASE_IMAGES: Partial<
  Record<
    ClinicResultCaseItem['variant'],
    { before: string; after: string; beforeFilter?: string; afterFilter?: string }
  >
> = {
  crowding: {
    before: '/images/braces-frame-1.webp',
    after: '/images/braces-frame-4.webp',
  },
  spacing: {
    before: '/images/braces-gaps-before.webp',
    after: '/images/braces-frame-4.webp',
  },
  filling: {
    before: '/images/dentistry-molar-before.jpg',
    after: '/images/dentistry-molar-restored.jpg',
  },
  bonding: {
    before: '/images/dentistry-incisor-chipped.jpg',
    after: '/images/dentistry-smile-natural.jpg',
  },
  whitening: {
    before: '/images/dentistry-smile-natural.jpg',
    after: '/images/dentistry-smile-natural.jpg',
    beforeFilter: 'sepia(0.30) saturate(1.26) brightness(0.90) contrast(1.02)',
    afterFilter: 'saturate(0.78) brightness(1.10) contrast(1.05)',
  },
  acne: {
    before: '/images/derm-barrier-before.jpg',
    after: '/images/derm-barrier-after.jpg',
  },
  'skin-texture': {
    before: '/images/derm-barrier-before.jpg',
    after: '/images/derm-barrier-after.jpg',
  },
  pigmentation: {
    before: '/images/derm-pigment-before.jpg',
    after: '/images/derm-pigment-after.jpg',
  },
  'hair-scalp': {
    before: '/images/derm-hair-before.jpg',
    after: '/images/derm-hair-after.jpg',
  },
  'implant-single': {
    before: '/images/implants-single-before.jpg',
    after: '/images/implants-single-after.jpg',
  },
  'implant-bridge': {
    before: '/images/implants-bridge-before.jpg',
    after: '/images/implants-bridge-after.jpg',
  },
  'implant-arch': {
    before: '/images/implants-arch-before.jpg',
    after: '/images/implants-arch-after.jpg',
  },
};

function ResultCaseLayer({
  variant,
  state,
  label,
  accent,
  visible = true,
}: {
  variant: ClinicResultCaseItem['variant'];
  state: 'before' | 'after';
  label: string;
  accent: string;
  visible?: boolean;
}) {
  const media = PHOTO_CASE_IMAGES[variant];
  const imgFilter =
    state === 'before' ? media?.beforeFilter : media?.afterFilter;

  const isAnatomical3D =
    variant === 'acne' ||
    variant === 'skin-texture' ||
    variant === 'pigmentation' ||
    variant === 'hair-scalp' ||
    variant === 'implant-single' ||
    variant === 'implant-bridge' ||
    variant === 'implant-arch';

  return (
    <div
      className="relative h-full w-full pointer-events-none select-none bg-[#0A2540]"
      style={
        isAnatomical3D
          ? {
              backgroundColor: '#061A32',
            }
          : undefined
      }
    >
      {media && (
        <Image
          src={state === 'before' ? media.before : media.after}
          alt={label}
          fill
          draggable={false}
          sizes="(max-width: 1024px) 100vw, 1100px"
          referrerPolicy="no-referrer"
          className={`${
            isAnatomical3D ? 'object-contain' : 'object-cover'
          } object-center pointer-events-none select-none`}
          style={imgFilter ? { filter: imgFilter } : undefined}
        />
      )}
      {!isAnatomical3D && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A2540]/60 via-transparent to-[#0A2540]/45"
        />
      )}
      <span
        style={
          state === 'after'
            ? { backgroundColor: accent, color: '#0A2540' }
            : undefined
        }
        className={`pointer-events-none absolute top-3.5 sm:top-5 z-10 inline-flex items-center gap-2 rounded-md px-2.5 py-1 text-xs font-semibold shadow-sm transition-opacity duration-150 ${
          visible ? 'opacity-100' : 'opacity-0'
        } ${
          state === 'after'
            ? 'right-3.5 sm:right-5'
            : 'left-3.5 sm:left-5 bg-[#0A2540]/90 text-[#F6F9FB] border border-[#F6F9FB]/20'
        }`}
      >
        {label}
      </span>
    </div>
  );
}

export function ClinicResultsSection({ config }: ClinicResultsSectionProps) {
  const t = useTranslations();
  const locale = useLocale();
  const isRtl = locale === 'ar';

  const cases = config.results.cases;
  const [activeCaseIdx, setActiveCaseIdx] = useState(0);
  const [sliderPos, setSliderPos] = useState(50); // percentage 0..100 from left edge
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const activeCase = cases[activeCaseIdx] ?? cases[0];

  const updateFromClientX = (clientX: number) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    if (rect.width <= 0) return;
    const rawPct = ((clientX - rect.left) / rect.width) * 100;
    setSliderPos(Math.max(4, Math.min(96, Math.round(rawPct * 10) / 10)));
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.button !== 0 && e.pointerType === 'mouse') return;
    e.preventDefault();
    draggingRef.current = true;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer capture is unavailable
    }
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      // Ignore if pointer capture already released
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setSliderPos((p) => Math.max(4, p - 5));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setSliderPos((p) => Math.min(96, p + 5));
    } else if (e.key === 'Home') {
      e.preventDefault();
      setSliderPos(4);
    } else if (e.key === 'End') {
      e.preventDefault();
      setSliderPos(96);
    }
  };

  return (
    <section
      id="results"
      className="scroll-mt-28 md:scroll-mt-32 border-b border-[#0A2540]/8 py-16 md:py-24"
      style={{ backgroundColor: `${config.accentSoft}73` }}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <RevealOnScroll>
              <p
                className="text-xs sm:text-sm font-semibold"
                style={{ color: config.accentDeepText }}
              >
                {t(config.results.kickerKey)}
              </p>
            </RevealOnScroll>
            <SplitReveal
              as="h2"
              text={t(config.results.headlineKey)}
              className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A2540] text-balance"
            />
            <RevealOnScroll delay={0.08}>
              <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/75">
                {t(config.results.subtitleKey)}
              </p>
            </RevealOnScroll>
          </div>

          {/* Case Switcher */}
          <div role="tablist" aria-label={t(config.results.headlineKey)} className="flex flex-wrap gap-2 self-start lg:self-auto">
            {cases.map((item, idx) => {
              const active = idx === activeCaseIdx;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setActiveCaseIdx(idx);
                    setSliderPos(50);
                  }}
                  style={
                    active
                      ? { backgroundColor: '#0A2540', color: '#F6F9FB' }
                      : undefined
                  }
                  className={`min-h-[42px] rounded-lg border px-4 py-2 text-xs sm:text-sm font-semibold transition-colors ${
                    active
                      ? 'border-[#0A2540]'
                      : 'border-[#0A2540]/15 bg-[#F6F9FB] text-[#0A2540]/75 hover:border-[#0A2540]/35'
                  }`}
                >
                  {t(item.labelKey)}
                </button>
              );
            })}
          </div>
        </div>

        {/* Accessible Touch + Mouse Before / After Slider */}
        <RevealOnScroll className="space-y-4">
          <div
            ref={containerRef}
            role="slider"
            tabIndex={0}
            aria-label={t(config.results.sliderInstructionKey)}
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(sliderPos)}
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            onDragStart={(e) => e.preventDefault()}
            onKeyDown={handleKeyDown}
            dir="ltr"
            className="relative aspect-[16/9] max-h-[380px] sm:max-h-[440px] w-full overflow-hidden rounded-2xl border border-[#0A2540]/14 select-none touch-none cursor-ew-resize focus-visible:outline-2"
          >
            {/* Base layer: After (visible on right side sliderPos..100%) */}
            <div className="absolute inset-0 z-0 pointer-events-none select-none">
              <ResultCaseLayer
                variant={activeCase.variant}
                state="after"
                label={t(activeCase.afterLabelKey)}
                accent={config.accent}
                visible={sliderPos < 86}
              />
            </div>

            {/* Clipped top layer: Before (visible on left side 0..sliderPos%) */}
            <div
              className="absolute inset-0 z-10 pointer-events-none select-none"
              style={{
                clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
              }}
            >
              <ResultCaseLayer
                variant={activeCase.variant}
                state="before"
                label={t(activeCase.beforeLabelKey)}
                accent={config.accent}
                visible={sliderPos > 14}
              />
            </div>

            {/* Divider line + Drag Handle */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 z-20 w-[2px]"
              style={{ left: `${sliderPos}%`, backgroundColor: config.accent }}
            >
              <div
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border-2 bg-[#0A2540] text-[#F6F9FB] shadow-lg"
                style={{ borderColor: config.accent }}
              >
                <MoveHorizontal className="h-4 w-4" style={{ color: config.accent }} />
              </div>
            </div>
          </div>

          <div
            dir={isRtl ? 'rtl' : 'ltr'}
            className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs sm:text-sm text-[#0A2540]/75"
          >
            <p className="font-medium text-[#0A2540]">
              {t(activeCase.captionKey)}
            </p>
            <p className="text-xs text-[#0A2540]/60">
              {t(config.results.sliderInstructionKey)}
            </p>
          </div>

          <div className="rounded-xl border border-[#0A2540]/10 bg-[#F6F9FB] px-4 py-3 text-xs leading-relaxed text-[#0A2540]/70 space-y-1">
            <p>{t(config.results.placeholderNoticeKey)}</p>
            <p className="font-semibold text-[#0A2540]/85">
              {t(config.results.disclaimerKey)}
            </p>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
