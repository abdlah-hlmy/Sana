'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotionSettings } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

export type RevealDirection = 'up' | 'start' | 'end' | 'none';

interface RevealOnScrollProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  duration?: number;
  distance?: number;
  direction?: RevealDirection;
  immediate?: boolean;
}

export function RevealOnScroll({
  children,
  className = '',
  delay = 0,
  duration = 0.68,
  distance = 24,
  direction = 'up',
  immediate = false,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { dirSign, reducedMotion, durationFactor } = useMotionSettings();

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reducedMotion) {
      gsap.fromTo(
        el,
        { opacity: 0.92 },
        {
          opacity: 1,
          duration: 0.2,
          clearProps: 'opacity',
        }
      );
      return;
    }

    const fromVars: gsap.TweenVars = { opacity: 0 };
    const toVars: gsap.TweenVars = {
      opacity: 1,
      duration: duration * durationFactor,
      delay,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
    };

    if (direction === 'up') {
      fromVars.y = distance;
      toVars.y = 0;
    } else if (direction === 'start') {
      fromVars.x = -distance * dirSign;
      toVars.x = 0;
    } else if (direction === 'end') {
      fromVars.x = distance * dirSign;
      toVars.x = 0;
    }

    if (!immediate) {
      toVars.scrollTrigger = {
        trigger: el,
        start: 'top 88%',
        once: true,
      };
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(el, fromVars, toVars);
    }, el);

    return () => ctx.revert();
  }, [delay, duration, distance, direction, immediate, dirSign, reducedMotion, durationFactor]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
