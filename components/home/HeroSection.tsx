'use client';

import React, { useEffect, useRef } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { Link } from '@/i18n/navigation';
import { useMotionSettings } from '@/lib/motion';
import { SplitReveal } from '@/components/motion/SplitReveal';
import { HeroVisual } from '@/components/home/HeroVisual';

export function HeroSection() {
  const t = useTranslations('hero');
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const { reducedMotion, isMobile, durationFactor } = useMotionSettings();

  const containerRef = useRef<HTMLElement>(null);
  const sparkLayerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (reducedMotion) {
      gsap.set(container.querySelectorAll('.hero-stagger'), {
        opacity: 1,
        y: 0,
      });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.hero-stagger',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.62 * durationFactor,
          stagger: isMobile ? 0.06 : 0.09,
          delay: 0.14,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );

      gsap.fromTo(
        '.hero-visual-frame',
        { opacity: 0.78, y: 16, scale: 0.985 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.8 * durationFactor,
          delay: 0.12,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        }
      );
    }, container);

    return () => ctx.revert();
  }, [reducedMotion, isMobile, durationFactor]);

  // Subtle pointer parallax on background spark motif on desktop
  useEffect(() => {
    const container = containerRef.current;
    const sparkEl = sparkLayerRef.current;
    if (!container || !sparkEl || reducedMotion || isMobile) return;

    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!hasFinePointer) return;

    const sparkXTo = gsap.quickTo(sparkEl, 'x', { duration: 1.0, ease: 'power3.out' });
    const sparkYTo = gsap.quickTo(sparkEl, 'y', { duration: 1.0, ease: 'power3.out' });

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      sparkXTo(nx * -20);
      sparkYTo(ny * -14);
    };

    const onPointerLeave = () => {
      sparkXTo(0);
      sparkYTo(0);
    };

    container.addEventListener('pointermove', onPointerMove, { passive: true });
    container.addEventListener('pointerleave', onPointerLeave, { passive: true });

    return () => {
      container.removeEventListener('pointermove', onPointerMove);
      container.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [reducedMotion, isMobile]);

  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden bg-[#F6F9FB] sana-hairline-grid border-b border-[#0A2540]/8"
    >
      {/* Subtle warm ambient radiance & wellness ripples behind hero */}
      <div
        ref={sparkLayerRef}
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 end-[-6%] h-[480px] w-[480px] sm:h-[620px] sm:w-[620px] opacity-75 transform-gpu"
      >
        <div className="relative h-full w-full">
          {/* Gentle warm aqua and daylight glow (radial gradient avoids heavy mobile GPU blur) */}
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background:
                'radial-gradient(circle at 42% 42%, rgba(46, 196, 214, 0.16) 0%, rgba(223, 244, 241, 0.36) 42%, transparent 72%)',
            }}
          />
          <svg
            viewBox="0 0 500 500"
            fill="none"
            className="h-full w-full sana-spark-drift opacity-35 will-change-transform"
          >
            {/* Concentric gentle wellness arcs suggesting radiance and smile curves */}
            <circle
              cx="250"
              cy="250"
              r="200"
              stroke="#2EC4D6"
              strokeOpacity="0.12"
              strokeWidth="1.2"
              strokeDasharray="4 8"
            />
            <circle
              cx="250"
              cy="250"
              r="135"
              stroke="#158C9B"
              strokeOpacity="0.10"
              strokeWidth="1"
            />
            <path
              d="M 120 270 C 170 350, 330 350, 380 270"
              stroke="#2EC4D6"
              strokeOpacity="0.22"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-10 pb-14 md:pt-16 md:pb-20 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Copy Column */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-8 md:mt-10">
            <div className="space-y-6">
              <p className="hero-stagger text-xs sm:text-sm font-medium text-[#158C9B]">
                {t('kicker')}
              </p>

              <SplitReveal
                as="h1"
                immediate
                text={t('headline')}
                className="font-heading font-bold tracking-tight text-[#0A2540] text-balance leading-[1.15]"
                style={{ fontSize: 'clamp(2.15rem, 4.2vw, 3.65rem)' }}
              />

              <p className="hero-stagger text-base sm:text-lg leading-relaxed text-[#0A2540]/75 max-w-xl">
                {t('subheadline')}
              </p>

              <div className="hero-stagger flex flex-wrap items-center gap-3.5 pt-2">
                <Link
                  href="/contact#book"
                  className="group inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#0A2540] px-6 py-3 text-sm sm:text-base font-semibold text-[#F6F9FB] transition-[background-color,transform] duration-150 hover:bg-[#133252] active:scale-[0.98] whitespace-nowrap"
                >
                  <span>{t('primaryCta')}</span>
                  <ArrowIcon className="h-4 w-4 text-[#2EC4D6] transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                </Link>

                <a
                  href="#departments"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-lg border border-[#0A2540]/18 bg-[#F6F9FB] px-6 py-3 text-sm sm:text-base font-semibold text-[#0A2540] transition-[background-color,border-color,transform] duration-150 hover:border-[#0A2540]/40 hover:bg-[#DFF4F1]/55 active:scale-[0.98] whitespace-nowrap"
                >
                  {t('secondaryCta')}
                </a>
              </div>
            </div>

            <div className="hero-stagger pt-6 border-t border-[#0A2540]/10">
              <p className="text-xs sm:text-sm font-medium text-[#0A2540]/65">
                {t('trustLine')}
              </p>
            </div>
          </div>

          {/* Interactive Architectural Prism Visual Column */}
          <div className="lg:col-span-6 relative flex items-center">
            <div className="hero-visual-frame w-full">
              <HeroVisual />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
