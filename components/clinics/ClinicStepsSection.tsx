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

interface ClinicStepsSectionProps {
  config: ClinicPageConfig;
  sectionId?: string;
}

export function ClinicStepsSection({
  config,
  sectionId = 'steps',
}: ClinicStepsSectionProps) {
  const t = useTranslations();
  const { reducedMotion } = useMotionSettings();

  const timelineRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGLineElement>(null);
  const [activeUpTo, setActiveUpTo] = useState(0);

  const steps = config.steps.items;

  useEffect(() => {
    const timeline = timelineRef.current;
    const line = lineRef.current;
    if (!timeline) return;

    if (reducedMotion) {
      setActiveUpTo(steps.length - 1);
      if (line) {
        line.style.strokeDashoffset = '0';
      }
      return;
    }

    const ctx = gsap.context(() => {
      if (line) {
        gsap.fromTo(
          line,
          { strokeDashoffset: 1000 },
          {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: timeline,
              start: 'top 68%',
              end: 'bottom 58%',
              scrub: 0.4,
            },
          }
        );
      }

      steps.forEach((_, idx) => {
        const stepNode = timeline.querySelector(`[data-step-idx="${idx}"]`);
        if (!stepNode) return;
        ScrollTrigger.create({
          trigger: stepNode,
          start: 'top 62%',
          onEnter: () => setActiveUpTo((prev) => Math.max(prev, idx)),
          onLeaveBack: () => setActiveUpTo(Math.max(0, idx - 1)),
        });
      });
    }, timeline);

    return () => ctx.revert();
  }, [reducedMotion, steps]);

  return (
    <section
      id={sectionId}
      className="scroll-mt-28 md:scroll-mt-32 bg-[#F6F9FB] border-b border-[#0A2540]/8 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Sticky Editorial Header on Desktop */}
          <div className="lg:col-span-4 space-y-3 lg:sticky lg:top-36 lg:self-start">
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
              className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A2540] text-balance"
            />
            <RevealOnScroll delay={0.08}>
              <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/75">
                {t(config.steps.subtitleKey)}
              </p>
            </RevealOnScroll>
          </div>

          {/* Vertical Timeline */}
          <div ref={timelineRef} className="lg:col-span-8 relative">
            {/* Vertical SVG line aligned through step badges */}
            <svg
              className="pointer-events-none absolute top-6 bottom-6 start-[21px] w-4 h-[calc(100%-48px)]"
              viewBox="0 0 16 1000"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <line
                x1="8"
                y1="0"
                x2="8"
                y2="1000"
                stroke="rgba(10,37,64,0.12)"
                strokeWidth="1.5"
              />
              <line
                ref={lineRef}
                x1="8"
                y1="0"
                x2="8"
                y2="1000"
                stroke={config.accent}
                strokeWidth="2"
                strokeDasharray="1000"
                strokeDashoffset="1000"
              />
            </svg>

            <ol className="space-y-8">
              {steps.map((step, idx) => {
                const isLit = idx <= activeUpTo;
                return (
                  <li
                    key={step.index}
                    data-step-idx={idx}
                    className="relative flex items-start gap-5 sm:gap-6"
                  >
                    <div
                      style={
                        isLit
                          ? {
                              backgroundColor: config.accent,
                              borderColor: config.accent,
                            }
                          : undefined
                      }
                      className={`relative z-10 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border text-xs font-bold tabular-nums transition-[background-color,border-color,color,transform] duration-300 ${
                        isLit
                          ? 'text-[#0A2540] scale-105'
                          : 'border-[#0A2540]/18 bg-[#F6F9FB] text-[#0A2540]/55 scale-100'
                      }`}
                    >
                      {step.index}
                    </div>

                    <div
                      className={`flex-1 rounded-2xl border p-5 sm:p-6 space-y-2 transition-[border-color,background-color,opacity] duration-300 ${
                        isLit
                          ? 'border-[#0A2540]/14 bg-[#FFFFFF]/90 opacity-100'
                          : 'border-[#0A2540]/8 bg-[#EDF3F7]/40 opacity-75'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h3 className="font-heading text-lg sm:text-xl font-bold text-[#0A2540]">
                          {t(step.titleKey)}
                        </h3>
                        <span
                          className="text-xs font-medium"
                          style={{ color: config.accentDeepText }}
                        >
                          {t(step.durationKey)}
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-[#0A2540]/75">
                        {t(step.descriptionKey)}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
