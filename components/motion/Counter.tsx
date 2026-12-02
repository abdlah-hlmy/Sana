'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotionSettings } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

interface CounterProps {
  target: number;
  padZero?: number;
  prefix?: string;
  suffix?: string;
  duration?: number;
  className?: string;
}

export function Counter({
  target,
  padZero = 0,
  prefix = '',
  suffix = '',
  duration = 1.0,
  className = '',
}: CounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const { reducedMotion, durationFactor } = useMotionSettings();

  const formatValue = (val: number) => {
    const rounded = Math.round(val);
    const numStr =
      padZero > 0 ? String(rounded).padStart(padZero, '0') : String(rounded);
    return `${prefix}${numStr}${suffix}`;
  };

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (reducedMotion) {
      el.textContent = formatValue(target);
      return;
    }

    const state = { val: 0 };
    el.textContent = formatValue(0);

    const ctx = gsap.context(() => {
      gsap.to(state, {
        val: target,
        duration: duration * durationFactor,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
        onUpdate: () => {
          if (ref.current) {
            ref.current.textContent = formatValue(state.val);
          }
        },
        onComplete: () => {
          if (ref.current) {
            ref.current.textContent = formatValue(target);
          }
        },
      });
    }, el);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, padZero, prefix, suffix, duration, reducedMotion, durationFactor]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {formatValue(target)}
    </span>
  );
}
