'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useMotionSettings } from '@/lib/motion';

gsap.registerPlugin(ScrollTrigger);

interface SplitRevealProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3' | 'p';
  className?: string;
  style?: React.CSSProperties;
  immediate?: boolean;
  delay?: number;
}

export function SplitReveal({
  text,
  as = 'h2',
  className = '',
  style,
  immediate = false,
  delay = 0,
}: SplitRevealProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { reducedMotion, isMobile, durationFactor } = useMotionSettings();
  const words = text.trim().split(/\s+/);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const wordNodes = el.querySelectorAll<HTMLElement>('[data-split-word]');
    if (!wordNodes.length) return;

    if (reducedMotion) {
      gsap.set(wordNodes, { yPercent: 0, opacity: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      const tweenVars: gsap.TweenVars = {
        yPercent: 0,
        opacity: 1,
        duration: 0.65 * durationFactor,
        stagger: isMobile ? 0.028 : 0.04,
        delay,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      };

      if (!immediate) {
        tweenVars.scrollTrigger = {
          trigger: el,
          start: 'top 88%',
          once: true,
        };
      }

      gsap.fromTo(
        wordNodes,
        { yPercent: 105, opacity: 0 },
        tweenVars
      );
    }, el);

    return () => ctx.revert();
  }, [text, immediate, delay, reducedMotion, isMobile, durationFactor]);

  const Tag = as;

  return (
    <Tag
      ref={containerRef as React.RefObject<never>}
      className={className}
      style={style}
      aria-label={text}
    >
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span className="inline-block overflow-hidden align-top py-[0.04em] -my-[0.04em]">
            <span data-split-word className="inline-block">
              {word}
            </span>
          </span>
          {idx < words.length - 1 ? ' ' : null}
        </React.Fragment>
      ))}
    </Tag>
  );
}
