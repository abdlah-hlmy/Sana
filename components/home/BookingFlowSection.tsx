'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from '@/i18n/navigation';
import { useMotionSettings } from '@/lib/motion';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { SplitReveal } from '@/components/motion/SplitReveal';

gsap.registerPlugin(ScrollTrigger);

export function BookingFlowSection() {
  const t = useTranslations('bookingFlow');
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const { reducedMotion } = useMotionSettings();

  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const desktopLineRef = useRef<SVGLineElement>(null);
  const mobileLineRef = useRef<SVGLineElement>(null);
  const [activeStep, setActiveStep] = useState<number>(0);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const desktopLine = desktopLineRef.current;
    const mobileLine = mobileLineRef.current;
    if (!section || !track) return;

    if (reducedMotion) {
      setActiveStep(2);
      if (desktopLine) desktopLine.style.strokeDashoffset = '0';
      if (mobileLine) mobileLine.style.strokeDashoffset = '0';
      return;
    }

    const ctx = gsap.context(() => {
      if (desktopLine) {
        gsap.fromTo(
          desktopLine,
          { strokeDashoffset: 900 },
          {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: track,
              start: 'top 78%',
              end: 'bottom 58%',
              scrub: 0.5,
            },
          }
        );
      }

      if (mobileLine) {
        gsap.fromTo(
          mobileLine,
          { strokeDashoffset: 360 },
          {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: track,
              start: 'top 78%',
              end: 'bottom 58%',
              scrub: 0.5,
            },
          }
        );
      }

      ScrollTrigger.create({
        trigger: track,
        start: 'top 80%',
        end: 'bottom 55%',
        scrub: true,
        onUpdate: (self) => {
          const p = self.progress;
          if (p >= 0.66) {
            setActiveStep(2);
          } else if (p >= 0.3) {
            setActiveStep(1);
          } else {
            setActiveStep(0);
          }
        },
      });
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  const stepKeys = ['0', '1', '2'] as const;
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section ref={sectionRef} className="bg-[#0A2540] text-[#F6F9FB] py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3 max-w-xl">
            <RevealOnScroll>
              <p className="text-xs sm:text-sm font-semibold text-[#2EC4D6]">
                {t('kicker')}
              </p>
            </RevealOnScroll>
            <SplitReveal
              as="h2"
              text={t('headline')}
              className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-balance"
            />
          </div>

          <RevealOnScroll delay={0.1}>
            <Link
              href="/contact#book"
              className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#2EC4D6] px-5 py-2.5 text-sm font-semibold text-[#0A2540] transition-[opacity,transform] duration-150 hover:opacity-92 active:scale-[0.98] whitespace-nowrap self-start md:self-auto"
            >
              <span>{t('cta')}</span>
              <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
            </Link>
          </RevealOnScroll>
        </div>

        <div ref={trackRef} className="relative">
          {/* Desktop horizontal SVG scrubbed progression line (mirrored in RTL) */}
          <svg
            className="hidden md:block absolute top-5 inset-x-0 w-full h-4 pointer-events-none rtl:-scale-x-100"
            viewBox="0 0 900 16"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line
              x1="0"
              y1="8"
              x2="900"
              y2="8"
              stroke="rgba(246,249,251,0.14)"
              strokeWidth="1"
            />
            <line
              ref={desktopLineRef}
              x1="0"
              y1="8"
              x2="900"
              y2="8"
              stroke="#2EC4D6"
              strokeWidth="1.5"
              strokeDasharray="900"
              strokeDashoffset="900"
            />
          </svg>

          {/* Mobile vertical SVG scrubbed progression line */}
          <svg
            className="md:hidden absolute top-5 bottom-12 start-[21px] w-4 h-[calc(100%-64px)] pointer-events-none"
            viewBox="0 0 16 360"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <line
              x1="8"
              y1="0"
              x2="8"
              y2="360"
              stroke="rgba(246,249,251,0.14)"
              strokeWidth="1"
            />
            <line
              ref={mobileLineRef}
              x1="8"
              y1="0"
              x2="8"
              y2="360"
              stroke="#2EC4D6"
              strokeWidth="1.5"
              strokeDasharray="360"
              strokeDashoffset="360"
            />
          </svg>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10">
            {stepKeys.map((key, idx) => {
              const isActive = idx <= activeStep;
              return (
                <div
                  key={key}
                  className="relative flex md:block items-start gap-4 md:space-y-4 transition-opacity duration-300"
                  style={{ opacity: isActive ? 1 : 0.65 }}
                >
                  <div
                    className={`relative z-10 inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border text-sm font-bold tabular-nums transition-[background-color,border-color,color,transform] duration-300 ease-out ${
                      isActive
                        ? 'border-[#2EC4D6] bg-[#2EC4D6] text-[#0A2540] scale-105'
                        : 'border-[#2EC4D6]/35 bg-[#0A2540] text-[#2EC4D6] scale-100'
                    }`}
                  >
                    {t(`steps.${key}.index`)}
                  </div>

                  <div className="space-y-2 pt-1 md:pt-0">
                    <h3 className="font-heading text-xl font-semibold text-[#F6F9FB]">
                      {t(`steps.${key}.title`)}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#F6F9FB]/75">
                      {t(`steps.${key}.description`)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
