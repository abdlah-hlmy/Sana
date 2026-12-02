'use client';

import React, { useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { MessageCircle, Phone } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { ClinicPageConfig } from '@/data/clinics/types';
import { implantsExtraConfig } from '@/data/clinics/implants';
import { useMotionSettings } from '@/lib/motion';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { SplitReveal } from '@/components/motion/SplitReveal';

gsap.registerPlugin(ScrollTrigger);

interface ImplantsCareBentoSectionProps {
  config: ClinicPageConfig;
}

export function ImplantsCareBentoSection({ config }: ImplantsCareBentoSectionProps) {
  const t = useTranslations();
  const { reducedMotion } = useMotionSettings();
  const { careBento } = implantsExtraConfig;
  const ticksContainerRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const list = ticksContainerRef.current;
    if (!list) return;

    const paths = Array.from(list.querySelectorAll<SVGPathElement>('.bento-tick-path'));
    if (reducedMotion) {
      paths.forEach((p) => {
        p.style.strokeDashoffset = '0';
      });
      return;
    }

    const ctx = gsap.context(() => {
      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      gsap.to(paths, {
        strokeDashoffset: 0,
        duration: 0.55,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: list,
          start: 'top 78%',
          once: true,
        },
      });
    }, list);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="care-guidance"
      className="relative z-20 shrink-0 bg-[#F6F9FB] border-b border-[#0A2540]/8 py-16 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-3 max-w-2xl">
          <RevealOnScroll>
            <p
              className="text-xs sm:text-sm font-semibold"
              style={{ color: config.accentDeepText }}
            >
              {t(careBento.kickerKey)}
            </p>
          </RevealOnScroll>
          <SplitReveal
            as="h2"
            text={t(careBento.headlineKey)}
            className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A2540] text-balance"
          />
          <RevealOnScroll delay={0.08}>
            <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/75">
              {t(careBento.subtitleKey)}
            </p>
          </RevealOnScroll>
        </div>

        {/* Calm Asymmetrical 4-Tile Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* Tile A (7 cols): Before we start — SVG stroke-dashoffset checklist */}
          <RevealOnScroll className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-[#0A2540]/12 bg-[#FFFFFF] p-6 sm:p-8 shadow-sm">
            <div className="space-y-5">
              <div className="space-y-1.5 border-b border-[#0A2540]/10 pb-4">
                <p className="text-xs font-semibold text-[#2B5282]">
                  {t(careBento.before.tagKey)}
                </p>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0A2540]">
                  {t(careBento.before.titleKey)}
                </h3>
              </div>

              <ul ref={ticksContainerRef} className="space-y-3.5">
                {careBento.before.itemsKeys.map((itemKey) => (
                  <li
                    key={itemKey}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#0A2540]/85"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="mt-0.5 h-5 w-5 shrink-0"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle cx="12" cy="12" r="10" fill="#EAF1FA" stroke="#8DB4E2" strokeWidth="1.2" />
                      <path
                        className="bento-tick-path"
                        d="M 7.5 12.2 L 10.6 15.2 L 16.5 9"
                        stroke="#2B5282"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span>{t(itemKey)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealOnScroll>

          {/* Tile B (5 cols): After placement */}
          <RevealOnScroll
            delay={0.06}
            className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-[#0A2540]/12 bg-[#EDF3F7]/80 p-6 sm:p-8"
          >
            <div className="space-y-4">
              <div className="space-y-1.5 border-b border-[#0A2540]/10 pb-4">
                <p className="text-xs font-semibold text-[#2B5282]">
                  {t(careBento.after.tagKey)}
                </p>
                <h3 className="font-heading text-xl font-bold text-[#0A2540]">
                  {t(careBento.after.titleKey)}
                </h3>
              </div>

              <ul className="space-y-3 text-sm leading-relaxed text-[#0A2540]/80">
                {careBento.after.itemsKeys.map((itemKey, idx) => (
                  <li key={itemKey} className="flex items-start gap-2.5">
                    <span className="text-xs font-bold tabular-nums text-[#2B5282] pt-0.5 shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{t(itemKey)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealOnScroll>

          {/* Tile C (5 cols): Long-term care */}
          <RevealOnScroll
            delay={0.1}
            className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-[#8DB4E2]/45 bg-[#EAF1FA]/65 p-6 sm:p-8"
          >
            <div className="space-y-4">
              <div className="space-y-1.5 border-b border-[#0A2540]/10 pb-4">
                <p className="text-xs font-semibold text-[#2B5282]">
                  {t(careBento.longTerm.tagKey)}
                </p>
                <h3 className="font-heading text-xl font-bold text-[#0A2540]">
                  {t(careBento.longTerm.titleKey)}
                </h3>
              </div>

              <ul className="space-y-3 text-sm leading-relaxed text-[#0A2540]/82">
                {careBento.longTerm.itemsKeys.map((itemKey) => (
                  <li key={itemKey} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-[#2B5282] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{t(itemKey)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </RevealOnScroll>

          {/* Tile D (7 cols): Contact us promptly if — calm navy card with Call + WhatsApp CTAs */}
          <RevealOnScroll
            delay={0.14}
            className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-[#8DB4E2]/40 bg-[#0A2540] text-[#F6F9FB] p-6 sm:p-8 space-y-6"
          >
            <div className="space-y-4">
              <div className="space-y-1.5 border-b border-[#F6F9FB]/12 pb-4">
                <p className="text-xs font-semibold text-[#8DB4E2]">
                  {t(careBento.callUs.tagKey)}
                </p>
                <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#F6F9FB]">
                  {t(careBento.callUs.titleKey)}
                </h3>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm leading-relaxed text-[#F6F9FB]/84">
                {careBento.callUs.itemsKeys.map((itemKey) => (
                  <li key={itemKey} className="flex items-start gap-2.5">
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-[#8DB4E2] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{t(itemKey)}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="tel:+966110000000"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#8DB4E2] px-5 py-2.5 text-sm font-semibold text-[#0A2540] transition-opacity hover:opacity-90 whitespace-nowrap"
              >
                <Phone className="h-4 w-4" />
                <span>{t(careBento.callUs.callCtaKey)}</span>
              </a>

              <a
                href="https://wa.me/966500000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border border-[#F6F9FB]/24 px-5 py-2.5 text-sm font-semibold text-[#F6F9FB] transition-colors hover:bg-[#F6F9FB]/10 whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4 text-[#8DB4E2]" />
                <span>{t(careBento.callUs.whatsappCtaKey)}</span>
              </a>
            </div>
          </RevealOnScroll>
        </div>

        <p className="text-xs leading-relaxed text-[#0A2540]/65">
          {t(careBento.disclaimerKey)}
        </p>
      </div>
    </section>
  );
}
