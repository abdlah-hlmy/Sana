'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotionSettings } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

export function ScrollProgressBar() {
  const barRef = useRef<HTMLDivElement>(null);
  const { reducedMotion } = useMotionSettings();

  useEffect(() => {
    const bar = barRef.current;
    if (!bar || reducedMotion) return;

    const ctx = gsap.context(() => {
      gsap.set(bar, { scaleX: 0 });
      ScrollTrigger.create({
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true,
        onUpdate: (self) => {
          gsap.set(bar, { scaleX: self.progress });
        },
      });
    });

    return () => ctx.revert();
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 inset-x-0 z-50 h-[2px] bg-transparent"
    >
      <div
        ref={barRef}
        className="h-full w-full bg-[#2EC4D6] origin-left rtl:origin-right"
        style={{ transform: 'scaleX(0)' }}
      />
    </div>
  );
}
