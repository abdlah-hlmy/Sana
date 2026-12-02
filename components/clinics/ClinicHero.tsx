'use client';

import React, { useEffect, useRef } from 'react';
import Image from 'next/image';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowDown, ArrowLeft, ArrowRight, MessageCircle } from 'lucide-react';
import gsap from 'gsap';
import type { ClinicPageConfig } from '@/data/clinics/types';
import { useMotionSettings } from '@/lib/motion';
import { SplitReveal } from '@/components/motion/SplitReveal';
import { ParallaxLayer } from '@/components/motion/ParallaxLayer';

interface ClinicHeroProps {
  config: ClinicPageConfig;
  heroVisual?: React.ReactNode;
}

export function ClinicHero({ config, heroVisual }: ClinicHeroProps) {
  const t = useTranslations();
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const { reducedMotion, isMobile, durationFactor } = useMotionSettings();

  const sectionRef = useRef<HTMLElement>(null);
  const pointerStageRef = useRef<HTMLDivElement>(null);
  const smileArcRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const smileArc = smileArcRef.current;
    if (!section) return;

    if (reducedMotion) {
      gsap.set(section.querySelectorAll('.braces-hero-stagger'), {
        opacity: 1,
        y: 0,
      });
      if (smileArc) {
        smileArc.style.strokeDashoffset = '0';
      }
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.braces-hero-stagger',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.62 * durationFactor,
          stagger: isMobile ? 0.06 : 0.085,
          delay: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );

      gsap.fromTo(
        '.braces-hero-photo',
        { opacity: 0, scale: 0.97, y: 16 },
        {
          opacity: 1,
          scale: 1,
          y: 0,
          duration: 0.8 * durationFactor,
          delay: 0.2,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );

      if (smileArc) {
        const len = smileArc.getTotalLength();
        gsap.set(smileArc, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(smileArc, {
          strokeDashoffset: 0,
          duration: 1.2 * durationFactor,
          delay: 0.38,
          ease: 'power2.out',
        });
      }
    }, section);

    return () => ctx.revert();
  }, [reducedMotion, isMobile, durationFactor]);

  // Subtle pointer parallax on desktop fine-pointer devices only
  useEffect(() => {
    const section = sectionRef.current;
    const stage = pointerStageRef.current;
    if (!section || !stage || reducedMotion || isMobile) return;
    if (!window.matchMedia('(pointer: fine)').matches) return;

    const xTo = gsap.quickTo(stage, 'x', { duration: 0.75, ease: 'power3.out' });
    const yTo = gsap.quickTo(stage, 'y', { duration: 0.75, ease: 'power3.out' });

    const handleMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      xTo(nx * 14);
      yTo(ny * 10);
    };

    const handleLeave = () => {
      xTo(0);
      yTo(0);
    };

    section.addEventListener('pointermove', handleMove, { passive: true });
    section.addEventListener('pointerleave', handleLeave, { passive: true });
    return () => {
      section.removeEventListener('pointermove', handleMove);
      section.removeEventListener('pointerleave', handleLeave);
    };
  }, [reducedMotion, isMobile]);

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      id="overview"
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F6F9FB] sana-hairline-grid border-b border-[#0A2540]/8 min-h-[calc(100svh-7.5rem)] flex flex-col justify-between"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 pt-8 pb-6 md:pt-14 md:pb-10 flex-1 flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
          {/* Copy Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="braces-hero-stagger flex items-center gap-3">
              <span
                className="h-2 w-8 rounded-full shrink-0"
                style={{ backgroundColor: config.accent }}
                aria-hidden="true"
              />
              <p
                className="text-xs sm:text-sm font-semibold"
                style={{ color: config.accentDeepText }}
              >
                {t(config.hero.kickerKey)}
              </p>
            </div>

            <SplitReveal
              as="h1"
              immediate
              text={t(config.hero.headlineKey)}
              className="font-heading font-bold tracking-tight text-[#0A2540] text-balance leading-[1.15]"
              style={{ fontSize: 'clamp(2.05rem, 4.1vw, 3.55rem)' }}
            />

            <p className="braces-hero-stagger text-base sm:text-lg leading-relaxed text-[#0A2540]/75 max-w-xl">
              {t(config.hero.subheadlineKey)}
            </p>

            {/* Primary & WhatsApp CTAs */}
            <div className="braces-hero-stagger flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#book"
                className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0A2540] px-6 py-3 text-sm sm:text-base font-semibold text-[#F6F9FB] transition-[background-color,transform] duration-150 hover:bg-[#133252] active:scale-[0.98] whitespace-nowrap"
              >
                <span>{t(config.hero.primaryCtaKey)}</span>
                <ArrowIcon
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                  style={{ color: config.accent }}
                />
              </a>

              <a
                href="https://wa.me/966500000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#0A2540]/18 bg-[#F6F9FB] px-5 py-3 text-sm sm:text-base font-semibold text-[#0A2540] transition-[background-color,border-color,transform] duration-150 hover:border-[#0A2540]/40 hover:bg-[#EDF3F7] active:scale-[0.98] whitespace-nowrap"
              >
                <MessageCircle
                  className="h-4 w-4"
                  style={{ color: config.accentDeepText }}
                />
                <span>{t(config.hero.whatsappCtaKey)}</span>
              </a>
            </div>

            {/* Subtle Placeholder Trust Chips */}
            <ul className="braces-hero-stagger flex flex-wrap items-center gap-2 pt-2">
              {config.hero.trustChipsKeys.map((chipKey) => (
                <li
                  key={chipKey}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#0A2540]/10 bg-[#EDF3F7]/75 px-3 py-1.5 text-xs font-medium text-[#0A2540]/80"
                >
                  <span
                    className="h-1.5 w-1.5 rounded-full shrink-0"
                    style={{ backgroundColor: config.accent }}
                    aria-hidden="true"
                  />
                  <span>{t(chipKey)}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Visual Showcase Column */}
          <div className="lg:col-span-6">
            <ParallaxLayer
              speed={isMobile ? 5 : 4}
              start="top top"
              end="bottom top"
              className="relative"
            >
              <div
                ref={pointerStageRef}
                className="braces-hero-photo relative mx-auto max-w-xl"
              >
                {heroVisual ? (
                  heroVisual
                ) : (
                  <>
                    {/* Architectural offset border accent */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -inset-2 sm:-inset-3 rounded-[26px] border border-[#3DD6A5]/35"
                    />

                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl border border-[#0A2540]/12 bg-[#EDF3F7] shadow-[0_28px_64px_-28px_rgba(10,37,64,0.28)]">
                      <Image
                        src="/images/braces-hero-smile.webp"
                        alt={t(config.hero.headlineKey)}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 560px"
                        referrerPolicy="no-referrer"
                        className="object-cover object-center"
                      />

                      {/* Soft bottom gradient scrim so curve accent stays delicate */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0A2540]/45 via-[#0A2540]/10 to-transparent"
                      />

                      {/* Subtle animated mint smile-curve line overlay */}
                      <svg
                        viewBox="0 0 400 72"
                        fill="none"
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-3 inset-x-6 h-10 w-[calc(100%-3rem)]"
                      >
                        <path
                          ref={smileArcRef}
                          d="M 18 22 Q 200 68 382 22"
                          stroke={config.accent}
                          strokeWidth="2.2"
                          strokeLinecap="round"
                        />
                        <circle cx="18" cy="22" r="3" fill={config.accent} />
                        <circle cx="382" cy="22" r="3" fill={config.accent} />
                      </svg>
                    </div>
                  </>
                )}
              </div>
            </ParallaxLayer>
          </div>
        </div>
      </div>

      {/* Bottom Scroll Cue */}
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8 pb-6 pt-2 flex justify-center">
        <a
          href="#journey"
          className="braces-hero-stagger group inline-flex items-center gap-2 rounded-full border border-[#0A2540]/12 bg-[#F6F9FB]/90 px-4 py-2 text-xs font-semibold text-[#0A2540]/75 transition-colors hover:border-[#0A2540]/35 hover:text-[#0A2540]"
        >
          <span>{t(config.hero.scrollCueKey)}</span>
          <ArrowDown
            className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-y-0.5"
            style={{ color: config.accentDeepText }}
          />
        </a>
      </div>
    </section>
  );
}
