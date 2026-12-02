'use client';

import React from 'react';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';

interface MotionRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function MotionReveal({
  children,
  className = '',
  delay = 0,
  y = 24,
}: MotionRevealProps) {
  return (
    <RevealOnScroll className={className} delay={delay} distance={y}>
      {children}
    </RevealOnScroll>
  );
}
