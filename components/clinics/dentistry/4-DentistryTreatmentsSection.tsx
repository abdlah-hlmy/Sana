'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Activity,
  ArrowLeft,
  ArrowRight,
  CircleCheck,
  HeartPulse,
  Layers,
  Search,
  Shield,
  ShieldCheck,
} from 'lucide-react';
import type { ClinicPageConfig } from '@/data/clinics/types';
import {
  dentistryExtraConfig,
  type DentistryTreatmentItem,
} from '@/data/clinics/dentistry';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { SplitReveal } from '@/components/motion/SplitReveal';
import { useMotionSettings } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

interface DentistryTreatmentsSectionProps {
  config: ClinicPageConfig;
}

const TREATMENT_ICONS: Record<
  DentistryTreatmentItem['id'],
  React.ComponentType<{ className?: string }>
> = {
  checkup: Search,
  fillings: Layers,
  'root-canal': Activity,
  'crowns-bridges': Shield,
  fractured: CircleCheck,
  'gum-care': HeartPulse,
  preventive: ShieldCheck,
  extractions: CircleCheck,
};

function TreatmentIconSvg({
  id,
  compact = false,
}: {
  id: DentistryTreatmentItem['id'];
  label: string;
  compact?: boolean;
}) {
  const Icon = TREATMENT_ICONS[id];
  return (
    <div
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-xl border border-[#2BB8C9]/30 bg-[#E1F6F8]/70 text-[#117A88] ${
        compact ? 'h-9 w-9' : 'h-12 w-12'
      }`}
    >
      <Icon className={compact ? 'h-4 w-4' : 'h-5 w-5'} />
    </div>
  );
}

export function DentistryTreatmentsSection({
  config,
}: DentistryTreatmentsSectionProps) {
  const t = useTranslations();
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;
  const { reducedMotion } = useMotionSettings();

  const { treatments } = dentistryExtraConfig;
  const items = treatments.items;

  const [activeIdx, setActiveIdx] = useState(0);
  const panelRefs = useRef<(HTMLElement | null)[]>([]);

  // Mobile/Tablet (< lg) horizontal scroll-runway refs
  const mobileRunwayRef = useRef<HTMLDivElement>(null);
  const mobileStickyRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const [runwayHeightPx, setRunwayHeightPx] = useState<number | null>(null);
  const maxTravelRef = useRef(0);
  const activeIdxRef = useRef(0);

  // Desktop (>= lg): Track which vertical detail panel is near viewport center
  useEffect(() => {
    const nodes = panelRefs.current.filter((n): n is HTMLElement => Boolean(n));
    if (!nodes.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute('data-treatment-idx'));
            if (!Number.isNaN(idx)) {
              setActiveIdx(idx);
            }
          }
        }
      },
      { rootMargin: '-35% 0px -45% 0px', threshold: 0.1 }
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  const scrollToPanel = (idx: number) => {
    setActiveIdx(idx);
    const target = panelRefs.current[idx];
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 132;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  };

  // Mobile & Tablet (< 1024px): Measure horizontal track travel and match CSS sticky runway height
  useEffect(() => {
    if (reducedMotion) {
      setRunwayHeightPx(null);
      return;
    }

    const measure = () => {
      if (window.innerWidth >= 1024) {
        setRunwayHeightPx(null);
        return;
      }
      const viewport = viewportRef.current;
      const track = trackRef.current;
      const sticky = mobileStickyRef.current;
      if (!viewport || !track || !sticky) return;

      const vw = viewport.clientWidth;
      const stickyH = sticky.offsetHeight;
      if (vw <= 0 || stickyH <= 0) return;

      const travel = Math.max(0, track.scrollWidth - vw);
      maxTravelRef.current = travel;
      // 1.3x scroll multiplier gives unhurried reading time per card across the horizontal track
      setRunwayHeightPx(Math.round(stickyH + travel * 1.3));
    };

    const raf = window.requestAnimationFrame(measure);
    const ro = new ResizeObserver(measure);
    if (viewportRef.current) ro.observe(viewportRef.current);
    if (trackRef.current) ro.observe(trackRef.current);
    if (mobileStickyRef.current) ro.observe(mobileStickyRef.current);
    window.addEventListener('resize', measure, { passive: true });

    return () => {
      window.cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [reducedMotion, isRtl]);

  // Mobile & Tablet (< 1024px): Scroll-driven horizontal card track synced to CSS sticky bounds
  useEffect(() => {
    const runway = mobileRunwayRef.current;
    const sticky = mobileStickyRef.current;
    const track = trackRef.current;
    if (!runway || !sticky || !track || reducedMotion) return;

    const mm = gsap.matchMedia();

    mm.add('(max-width: 1023px)', () => {
      const applyProgress = (p: number) => {
        const clamped = Math.max(0, Math.min(1, p));
        const travel = maxTravelRef.current;
        const xOffset = isRtl ? clamped * travel : -clamped * travel;
        track.style.transform = `translate3d(${xOffset.toFixed(1)}px, 0, 0)`;

        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${clamped.toFixed(4)})`;
        }

        const nextIdx = Math.min(
          items.length - 1,
          Math.round(clamped * (items.length - 1))
        );
        if (nextIdx !== activeIdxRef.current) {
          activeIdxRef.current = nextIdx;
          setActiveIdx(nextIdx);
        }
      };

      const getStickyTop = () => (window.innerWidth >= 768 ? 108 : 106);

      ScrollTrigger.create({
        trigger: runway,
        start: () => `top ${getStickyTop()}px`,
        end: () => `bottom ${getStickyTop() + sticky.offsetHeight}px`,
        scrub: 0.25,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          applyProgress(self.progress);
        },
      });
    });

    const rafId = window.requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      window.cancelAnimationFrame(rafId);
      mm.revert();
    };
  }, [reducedMotion, isRtl, runwayHeightPx, items.length]);

  return (
    <section
      id="treatments"
      className="relative z-20 shrink-0 scroll-mt-28 md:scroll-mt-32 bg-[#EDF3F7]/75 border-b border-[#0A2540]/8 lg:py-24"
    >
      {/* Desktop (>= lg): Exact original sticky index list on start side + vertical detail panels */}
      <div className="hidden lg:block mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Sticky Start Column */}
          <div className="lg:col-span-4 lg:sticky lg:top-32 space-y-6">
            <div className="space-y-3">
              <RevealOnScroll>
                <p
                  className="text-xs sm:text-sm font-semibold"
                  style={{ color: config.accentDeepText }}
                >
                  {t(treatments.kickerKey)}
                </p>
              </RevealOnScroll>
              <SplitReveal
                as="h2"
                text={t(treatments.headlineKey)}
                className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A2540] text-balance"
              />
              <RevealOnScroll delay={0.08}>
                <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/75">
                  {t(treatments.subtitleKey)}
                </p>
              </RevealOnScroll>
            </div>

            {/* Desktop Sticky Index Navigation */}
            <nav
              aria-label={t(treatments.headlineKey)}
              className="border-t border-b border-[#0A2540]/12 divide-y divide-[#0A2540]/8"
            >
              {items.map((item, idx) => {
                const isActive = idx === activeIdx;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToPanel(idx)}
                    aria-current={isActive ? 'true' : undefined}
                    className={`w-full flex items-start justify-between gap-3 py-2.5 px-2 text-start text-sm transition-colors ${
                      isActive
                        ? 'font-bold text-[#0A2540] bg-[#FFFFFF]/80'
                        : 'font-medium text-[#0A2540]/65 hover:text-[#0A2540]'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0">
                      <span
                        className="text-xs font-bold tabular-nums shrink-0"
                        style={{
                          color: isActive
                            ? config.accentDeepText
                            : 'rgba(10,37,64,0.45)',
                        }}
                      >
                        {item.index}
                      </span>
                      <span className="leading-snug">{t(item.titleKey)}</span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-1.5 w-4 rounded-full shrink-0 transition-opacity ${
                        isActive ? 'opacity-100' : 'opacity-0'
                      }`}
                      style={{ backgroundColor: config.accent }}
                    />
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Desktop Scrolling Detail Panels */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            {items.map((item, idx) => (
              <article
                key={item.id}
                ref={(el) => {
                  panelRefs.current[idx] = el;
                }}
                data-treatment-idx={idx}
                className="rounded-2xl border border-[#0A2540]/10 bg-[#FFFFFF] p-7 space-y-5"
              >
                <div className="flex items-start justify-between gap-6">
                  <div className="space-y-1.5">
                    <span
                      className="text-xs font-bold tabular-nums"
                      style={{ color: config.accentDeepText }}
                    >
                      {item.index}
                    </span>
                    <h3 className="font-heading text-2xl font-bold text-[#0A2540]">
                      {t(item.titleKey)}
                    </h3>
                    <p className="text-sm font-medium text-[#0A2540]/68">
                      {t(item.subtitleKey)}
                    </p>
                  </div>
                  <TreatmentIconSvg id={item.id} label={t(item.titleKey)} />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 border-t border-[#0A2540]/10 pt-5 text-sm leading-relaxed">
                  <div className="space-y-1">
                    <p
                      className="text-xs font-bold"
                      style={{ color: config.accentDeepText }}
                    >
                      {t(treatments.whatItIsLabelKey)}
                    </p>
                    <p className="text-[#0A2540]/82">{t(item.whatItIsKey)}</p>
                  </div>
                  <div className="space-y-1">
                    <p
                      className="text-xs font-bold"
                      style={{ color: config.accentDeepText }}
                    >
                      {t(treatments.whoItSuitsLabelKey)}
                    </p>
                    <p className="text-[#0A2540]/82">{t(item.whoItSuitsKey)}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-bold text-[#0A2540]/65">
                      {t(treatments.considerLabelKey)}
                    </p>
                    <p className="text-[#0A2540]/75">{t(item.considerKey)}</p>
                  </div>
                </div>

                <div className="border-t border-[#0A2540]/10 pt-4 flex items-center justify-between gap-4">
                  <p className="text-xs text-[#0A2540]/65">
                    {t(item.quoteNoteKey)}
                  </p>
                  <a
                    href="#book"
                    className="group inline-flex min-h-[40px] shrink-0 items-center gap-1.5 text-xs font-semibold text-[#0A2540] hover:opacity-80 whitespace-nowrap"
                  >
                    <span>{t(treatments.quoteCtaKey)}</span>
                    <ArrowIcon
                      className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                      style={{ color: config.accentDeepText }}
                    />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile & Tablet (< lg): Button-free vertical-to-horizontal scroll runway */}
      {reducedMotion ? (
        <div className="lg:hidden py-14 px-4 sm:px-6 space-y-6">
          <div className="space-y-2">
            <p
              className="text-xs font-semibold"
              style={{ color: config.accentDeepText }}
            >
              {t(treatments.kickerKey)}
            </p>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-[#0A2540]">
              {t(treatments.headlineKey)}
            </h2>
            <p className="text-xs sm:text-sm text-[#0A2540]/75 leading-relaxed">
              {t(treatments.subtitleKey)}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {items.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl border border-[#0A2540]/10 bg-[#FFFFFF] p-5 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="space-y-0.5">
                      <span
                        className="text-xs font-bold tabular-nums"
                        style={{ color: config.accentDeepText }}
                      >
                        {item.index}
                      </span>
                      <h3 className="font-heading text-lg font-bold text-[#0A2540]">
                        {t(item.titleKey)}
                      </h3>
                      <p className="text-xs text-[#0A2540]/68">
                        {t(item.subtitleKey)}
                      </p>
                    </div>
                    <TreatmentIconSvg
                      id={item.id}
                      label={t(item.titleKey)}
                      compact
                    />
                  </div>
                  <div className="space-y-2 border-t border-[#0A2540]/10 pt-3 text-xs leading-relaxed">
                    <div>
                      <p
                        className="font-bold"
                        style={{ color: config.accentDeepText }}
                      >
                        {t(treatments.whatItIsLabelKey)}
                      </p>
                      <p className="text-[#0A2540]/80">{t(item.whatItIsKey)}</p>
                    </div>
                    <div>
                      <p
                        className="font-bold"
                        style={{ color: config.accentDeepText }}
                      >
                        {t(treatments.whoItSuitsLabelKey)}
                      </p>
                      <p className="text-[#0A2540]/80">
                        {t(item.whoItSuitsKey)}
                      </p>
                    </div>
                    <div>
                      <p className="font-bold text-[#0A2540]/65">
                        {t(treatments.considerLabelKey)}
                      </p>
                      <p className="text-[#0A2540]/75">{t(item.considerKey)}</p>
                    </div>
                  </div>
                </div>
                <div className="border-t border-[#0A2540]/10 pt-3 flex items-center justify-between gap-2">
                  <span className="text-[11px] text-[#0A2540]/65">
                    {t(item.quoteNoteKey)}
                  </span>
                  <a
                    href="#book"
                    className="inline-flex min-h-[38px] shrink-0 items-center gap-1 text-xs font-semibold text-[#0A2540]"
                  >
                    <span>{t(treatments.quoteCtaKey)}</span>
                    <ArrowIcon
                      className="h-3.5 w-3.5"
                      style={{ color: config.accentDeepText }}
                    />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      ) : (
        <div
          ref={mobileRunwayRef}
          style={runwayHeightPx ? { height: `${runwayHeightPx}px` } : undefined}
          className={`lg:hidden relative ${runwayHeightPx ? '' : 'min-h-[460svh]'}`}
        >
          {/* Sticky stage framed cleanly below top SubNav (106px) with full card height and bottom MobileActionBar clearance */}
          <div
            ref={mobileStickyRef}
            className="sticky top-[106px] md:top-[108px] w-full overflow-x-clip flex flex-col justify-start pt-3 pb-16 sm:pt-5 md:pb-8 gap-2.5 sm:gap-3"
          >
            {/* Compact Header + Counter + Linear Track Bar */}
            <div className="px-4 sm:px-6 space-y-1.5 shrink-0">
              <div className="flex items-end justify-between gap-3">
                <div className="space-y-0.5 min-w-0">
                  <p
                    className="text-[11px] sm:text-xs font-semibold"
                    style={{ color: config.accentDeepText }}
                  >
                    {t(treatments.kickerKey)}
                  </p>
                  <h2 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-[#0A2540] leading-snug">
                    {t(treatments.headlineKey)}
                  </h2>
                </div>
                <span
                  className="text-xs sm:text-sm font-bold tabular-nums shrink-0 pb-0.5"
                  style={{ color: config.accentDeepText }}
                >
                  {String(activeIdx + 1).padStart(2, '0')} /{' '}
                  {String(items.length).padStart(2, '0')}
                </span>
              </div>

              <div className="h-[2px] w-full rounded-full bg-[#0A2540]/12 overflow-hidden">
                <div
                  ref={progressBarRef}
                  className="h-full w-full transition-none"
                  style={{
                    backgroundColor: config.accent,
                    transformOrigin: isRtl ? 'right center' : 'left center',
                    transform: 'scaleX(0)',
                  }}
                />
              </div>
            </div>

            {/* Scroll-Driven Horizontal Track (no buttons, full natural card height, no internal scroll) */}
            <div
              ref={viewportRef}
              className="w-full flex items-stretch justify-start overflow-x-clip py-1"
            >
              <div
                ref={trackRef}
                className="flex flex-nowrap w-max items-stretch gap-4 px-4 sm:px-6 will-change-transform"
              >
                {items.map((item) => (
                  <article
                    key={item.id}
                    className="shrink-0 w-[85vw] max-w-[350px] sm:w-[390px] sm:max-w-none rounded-2xl border border-[#0A2540]/10 bg-[#FFFFFF] p-4 sm:p-5 shadow-[0_16px_36px_-22px_rgba(10,37,64,0.16)] flex flex-col justify-between gap-2.5"
                  >
                    <div className="space-y-2 sm:space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="space-y-0.5">
                          <span
                            className="text-xs font-bold tabular-nums"
                            style={{ color: config.accentDeepText }}
                          >
                            {item.index}
                          </span>
                          <h3 className="font-heading text-base sm:text-lg font-bold text-[#0A2540]">
                            {t(item.titleKey)}
                          </h3>
                          <p className="text-[11px] sm:text-xs text-[#0A2540]/68 leading-snug">
                            {t(item.subtitleKey)}
                          </p>
                        </div>
                        <TreatmentIconSvg
                          id={item.id}
                          label={t(item.titleKey)}
                          compact
                        />
                      </div>

                      <div className="space-y-1.5 sm:space-y-2 border-t border-[#0A2540]/10 pt-2 text-xs leading-relaxed">
                        <div>
                          <p
                            className="text-[11px] font-bold"
                            style={{ color: config.accentDeepText }}
                          >
                            {t(treatments.whatItIsLabelKey)}
                          </p>
                          <p className="text-[#0A2540]/82">
                            {t(item.whatItIsKey)}
                          </p>
                        </div>
                        <div>
                          <p
                            className="text-[11px] font-bold"
                            style={{ color: config.accentDeepText }}
                          >
                            {t(treatments.whoItSuitsLabelKey)}
                          </p>
                          <p className="text-[#0A2540]/82">
                            {t(item.whoItSuitsKey)}
                          </p>
                        </div>
                        <div>
                          <p className="text-[11px] font-bold text-[#0A2540]/65">
                            {t(treatments.considerLabelKey)}
                          </p>
                          <p className="text-[#0A2540]/75">
                            {t(item.considerKey)}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="border-t border-[#0A2540]/10 pt-2.5 flex items-center justify-between gap-2 shrink-0">
                      <span className="text-[11px] text-[#0A2540]/65">
                        {t(item.quoteNoteKey)}
                      </span>
                      <a
                        href="#book"
                        className="group inline-flex min-h-[36px] shrink-0 items-center gap-1 text-xs font-semibold text-[#0A2540] whitespace-nowrap"
                      >
                        <span>{t(treatments.quoteCtaKey)}</span>
                        <ArrowIcon
                          className="h-3.5 w-3.5"
                          style={{ color: config.accentDeepText }}
                        />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
