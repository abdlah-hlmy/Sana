'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ClinicPageConfig } from '@/data/clinics/types';
import { useMotionSettings } from '@/lib/motion';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { SplitReveal } from '@/components/motion/SplitReveal';

gsap.registerPlugin(ScrollTrigger);

interface DermatologyCareJourneySectionProps {
  config: ClinicPageConfig;
  sectionId?: string;
}

export function DermatologyCareJourneySection({
  config,
  sectionId = 'care-journey',
}: DermatologyCareJourneySectionProps) {
  const t = useTranslations();
  const { reducedMotion } = useMotionSettings();

  const runwayRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);

  const steps = config.steps.items;

  useEffect(() => {
    if (reducedMotion) return;
    const runway = runwayRef.current;
    if (!runway) return;

    const ctx = gsap.context(() => {
      const cards = cardRefs.current.filter(
        (node): node is HTMLDivElement => node !== null
      );
      if (cards.length < 2) return;

      // Card 0 sits ready; Cards 1..4 enter smoothly stacked using transform + opacity only
      cards.forEach((card, idx) => {
        if (idx === 0) {
          gsap.set(card, { yPercent: 0, scale: 1, opacity: 1 });
        } else {
          gsap.set(card, { yPercent: 108, scale: 0.98, opacity: 0 });
        }
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: runway,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.5,
          onUpdate: (self) => {
            const p = self.progress;
            const nextIdx = Math.min(
              steps.length - 1,
              Math.floor(p * steps.length)
            );
            setActiveIdx((prev) => (prev !== nextIdx ? nextIdx : prev));
          },
        },
      });

      const slice = 1 / Math.max(1, cards.length - 1);
      for (let i = 1; i < cards.length; i++) {
        const startAt = (i - 1) * slice;
        const currentCard = cards[i];
        const prevCard = cards[i - 1];

        tl.to(
          currentCard,
          {
            yPercent: i * 3.5,
            scale: 1,
            opacity: 1,
            duration: slice * 0.85,
            ease: 'power2.out',
          },
          startAt
        );

        tl.to(
          prevCard,
          {
            scale: 0.95 - (cards.length - i) * 0.004,
            opacity: 0.35,
            duration: slice * 0.85,
            ease: 'power2.out',
          },
          startAt
        );
      }
    }, runway);

    return () => ctx.revert();
  }, [reducedMotion, steps.length]);

  if (reducedMotion) {
    return (
      <section
        id={sectionId}
        className="relative z-20 shrink-0 scroll-mt-28 md:scroll-mt-32 bg-[#F6F9FB] border-b border-[#0A2540]/8 py-16 md:py-24"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="max-w-2xl space-y-3">
            <p
              className="text-xs sm:text-sm font-semibold"
              style={{ color: config.accentDeepText }}
            >
              {t(config.steps.kickerKey)}
            </p>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A2540] text-balance">
              {t(config.steps.headlineKey)}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/75">
              {t(config.steps.subtitleKey)}
            </p>
          </div>

          <ol className="space-y-4">
            {steps.map((step) => (
              <li
                key={step.index}
                className="rounded-2xl border border-[#0A2540]/12 bg-[#FFFFFF] p-6 space-y-2"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    className="text-xs font-bold tabular-nums"
                    style={{ color: config.accentDeepText }}
                  >
                    {step.index}
                  </span>
                  <span className="text-xs text-[#0A2540]/65">
                    {t(step.durationKey)}
                  </span>
                </div>
                <h3 className="font-heading text-lg font-bold text-[#0A2540]">
                  {t(step.titleKey)}
                </h3>
                <p className="text-sm leading-relaxed text-[#0A2540]/78">
                  {t(step.descriptionKey)}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    );
  }

  return (
    <section
      id={sectionId}
      ref={runwayRef}
      className="relative z-20 shrink-0 scroll-mt-28 md:scroll-mt-32 bg-[#F6F9FB] border-b border-[#0A2540]/8 h-[240svh] md:h-[300svh]"
    >
      <div className="sticky top-0 h-[100svh] min-h-[520px] flex flex-col justify-between lg:justify-center overflow-hidden pt-[114px] pb-[70px] md:pt-[122px] md:pb-8">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-7 lg:gap-12 items-center">
            {/* Editorial Title + Step Progress List */}
            <div className="lg:col-span-5 space-y-5">
              <div className="space-y-2.5">
                <RevealOnScroll>
                  <p
                    className="text-xs sm:text-sm font-semibold"
                    style={{ color: config.accentDeepText }}
                  >
                    {t(config.steps.kickerKey)}
                  </p>
                </RevealOnScroll>
                <SplitReveal
                  as="h2"
                  text={t(config.steps.headlineKey)}
                  className="font-heading text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-[#0A2540] text-balance"
                />
                <p className="text-xs sm:text-sm leading-relaxed text-[#0A2540]/75">
                  {t(config.steps.subtitleKey)}
                </p>
              </div>

              <ol className="hidden lg:block space-y-2 border-t border-[#0A2540]/10 pt-4">
                {steps.map((st, idx) => {
                  const isCurrent = idx === activeIdx;
                  return (
                    <li
                      key={st.index}
                      className={`flex items-center gap-3 text-xs sm:text-sm transition-opacity ${
                        isCurrent
                          ? 'opacity-100 font-semibold text-[#0A2540]'
                          : idx < activeIdx
                            ? 'opacity-65 text-[#0A2540]'
                            : 'opacity-40 text-[#0A2540]'
                      }`}
                    >
                      <span
                        className="h-2 w-2 rounded-full shrink-0"
                        style={{
                          backgroundColor: isCurrent
                            ? config.accent
                            : 'rgba(10,37,64,0.25)',
                        }}
                        aria-hidden="true"
                      />
                      <span className="tabular-nums">{st.index}</span>
                      <span>{t(st.titleKey)}</span>
                    </li>
                  );
                })}
              </ol>
            </div>

            {/* Stacked Card Stage */}
            <div className="lg:col-span-7">
              <div className="relative h-[300px] sm:h-[330px] w-full">
                {steps.map((step, idx) => (
                  <div
                    key={step.index}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    style={{ zIndex: idx + 1 }}
                    className="absolute inset-x-0 top-0 rounded-3xl border border-[#0A2540]/14 bg-[#FFFFFF] p-6 sm:p-9 shadow-[0_24px_50px_-26px_rgba(10,37,64,0.22)] will-change-transform"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#0A2540]/10 pb-4 mb-5">
                      <span
                        className="text-xs font-bold tabular-nums"
                        style={{ color: config.accentDeepText }}
                      >
                        {step.index} / 0{steps.length}
                      </span>
                      <span className="text-xs font-medium text-[#0A2540]/65">
                        {t(step.durationKey)}
                      </span>
                    </div>

                    <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0A2540] mb-3">
                      {t(step.titleKey)}
                    </h3>
                    <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/80">
                      {t(step.descriptionKey)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
