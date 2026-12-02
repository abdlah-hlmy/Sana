'use client';

import { useEffect, useState } from 'react';
import { useLocale } from 'next-intl';

export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function isMobileViewport(): boolean {
  if (typeof window === 'undefined') return false;
  return window.innerWidth < 768;
}

export function useMotionSettings() {
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setReducedMotion(mq.matches);
      setIsMobile(window.innerWidth < 768);
    };
    update();

    mq.addEventListener('change', update);
    window.addEventListener('resize', update, { passive: true });
    return () => {
      mq.removeEventListener('change', update);
      window.removeEventListener('resize', update);
    };
  }, []);

  return {
    locale,
    isRtl,
    dirSign: isRtl ? -1 : 1,
    reducedMotion,
    isMobile,
    durationFactor: isMobile ? 0.78 : 1,
  };
}
