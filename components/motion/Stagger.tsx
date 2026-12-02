'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotionSettings } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

interface StaggerProps {
  children: React.ReactNode;
  className?: string;
  stagger?: number;
  distance?: number;
  direction?: 'up' | 'start';
  delay?: number;
}

export function Stagger({
  children,
  className = '',
  stagger = 0.08,
  distance = 22,
  direction = 'up',
  delay = 0,
}: StaggerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { dirSign, reducedMotion, isMobile, durationFactor } = useMotionSettings();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const items = el.querySelectorAll<HTMLElement>('[data-stagger-item]');
    const targets = items.length ? items : Array.from(el.children);
    if (!targets.length) return;

    if (reducedMotion) {
      gsap.set(targets, { opacity: 1, x: 0, y: 0 });
      return;
    }

    const fromVars: gsap.TweenVars =
      direction === 'start'
        ? { opacity: 0, x: -distance * dirSign }
        : { opacity: 0, y: distance };

    const toVars: gsap.TweenVars = {
      opacity: 1,
      x: 0,
      y: 0,
      duration: 0.62 * durationFactor,
      stagger: isMobile ? stagger * 0.72 : stagger,
      delay,
      ease: 'power3.out',
      clearProps: 'transform,opacity',
      scrollTrigger: {
        trigger: el,
        start: 'top 86%',
        once: true,
      },
    };

    const ctx = gsap.context(() => {
      gsap.fromTo(targets, fromVars, toVars);
    }, el);

    return () => ctx.revert();
  }, [stagger, distance, direction, delay, dirSign, reducedMotion, isMobile, durationFactor]);

  return (
    <div ref={containerRef} className={className}>
      {children}
    </div>
  );
}
