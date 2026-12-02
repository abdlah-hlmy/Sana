'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotionSettings } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

interface ParallaxLayerProps {
  children: React.ReactNode;
  className?: string;
  speed?: number; // yPercent range on desktop (half on mobile)
  start?: string;
  end?: string;
}

export function ParallaxLayer({
  children,
  className = '',
  speed = 6,
  start = 'top bottom',
  end = 'bottom top',
}: ParallaxLayerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { reducedMotion, isMobile } = useMotionSettings();

  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return;

    const amount = isMobile ? speed * 0.45 : speed;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: amount },
        {
          yPercent: -amount,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start,
            end,
            scrub: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [speed, start, end, reducedMotion, isMobile]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
