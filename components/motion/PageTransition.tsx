'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { usePathname } from '@/i18n/navigation';
import { useMotionSettings } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion, durationFactor } = useMotionSettings();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reducedMotion) {
      gsap.set(el, { opacity: 1, y: 0 });
      ScrollTrigger.refresh();
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0.72, y: 10 },
        {
          opacity: 1,
          y: 0,
          duration: 0.32 * durationFactor,
          ease: 'power2.out',
          clearProps: 'transform,opacity',
          onComplete: () => {
            ScrollTrigger.refresh();
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [pathname, reducedMotion, durationFactor]);

  return (
    <div ref={ref} className="flex-1 flex flex-col">
      {children}
    </div>
  );
}
