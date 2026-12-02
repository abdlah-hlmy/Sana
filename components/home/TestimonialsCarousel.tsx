'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function TestimonialsCarousel() {
  const t = useTranslations('testimonials');
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const storyKeys = ['0', '1'] as const;

  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    scrollLeft: number;
  }>({ active: false, startX: 0, scrollLeft: 0 });

  const scrollToSlide = useCallback(
    (idx: number) => {
      const track = trackRef.current;
      if (!track) return;
      const clamped = Math.max(0, Math.min(storyKeys.length - 1, idx));
      const slides = track.querySelectorAll<HTMLElement>('[data-carousel-slide]');
      const target = slides[clamped];
      if (!target) return;

      target.scrollIntoView({
        behavior: 'smooth',
        block: 'nearest',
        inline: 'center',
      });
      setActiveIndex(clamped);
    },
    [storyKeys.length]
  );

  // Sync active indicator on native touch swipe or scroll
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const handleScroll = () => {
      const slides = Array.from(
        track.querySelectorAll<HTMLElement>('[data-carousel-slide]')
      );
      if (!slides.length) return;

      const trackRect = track.getBoundingClientRect();
      const trackCenter = trackRect.left + trackRect.width / 2;

      let closestIdx = 0;
      let closestDist = Infinity;

      slides.forEach((slide, idx) => {
        const rect = slide.getBoundingClientRect();
        const slideCenter = rect.left + rect.width / 2;
        const dist = Math.abs(slideCenter - trackCenter);
        if (dist < closestDist) {
          closestDist = dist;
          closestIdx = idx;
        }
      });

      setActiveIndex(closestIdx);
    };

    track.addEventListener('scroll', handleScroll, { passive: true });
    return () => track.removeEventListener('scroll', handleScroll);
  }, []);

  // Desktop pointer drag support
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'touch') return;
    const track = trackRef.current;
    if (!track) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: track.scrollLeft,
    };
    setIsDragging(true);
    track.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    const track = trackRef.current;
    if (!track) return;
    const dx = e.clientX - dragStateRef.current.startX;
    track.scrollLeft = dragStateRef.current.scrollLeft - dx;
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setIsDragging(false);
    trackRef.current?.releasePointerCapture(e.pointerId);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      scrollToSlide(isRtl ? activeIndex - 1 : activeIndex + 1);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      scrollToSlide(isRtl ? activeIndex + 1 : activeIndex - 1);
    }
  };

  const PrevIcon = isRtl ? ChevronRight : ChevronLeft;
  const NextIcon = isRtl ? ChevronLeft : ChevronRight;

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label={t('headline')}
      onKeyDown={handleKeyDown}
      className="rounded-2xl border border-[#0A2540]/10 bg-[#EDF3F7]/75 p-6 sm:p-10 space-y-8"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#0A2540]/10 pb-6">
        <div className="space-y-2">
          <p className="text-xs sm:text-sm font-semibold text-[#158C9B]">
            {t('kicker')}
          </p>
          <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-[#0A2540] text-balance">
            {t('headline')}
          </h2>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
          <p className="text-xs text-[#0A2540]/60 max-w-sm">{t('note')}</p>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label={isRtl ? 'الشريحة السابقة' : 'Previous testimonial'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#0A2540]/15 bg-[#F6F9FB] text-[#0A2540] transition-[background-color,opacity,transform] duration-150 hover:bg-[#DFF4F1]/60 active:scale-[0.96] disabled:opacity-35 disabled:pointer-events-none"
            >
              <PrevIcon className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSlide(activeIndex + 1)}
              disabled={activeIndex === storyKeys.length - 1}
              aria-label={isRtl ? 'الشريحة التالية' : 'Next testimonial'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#0A2540]/15 bg-[#F6F9FB] text-[#0A2540] transition-[background-color,opacity,transform] duration-150 hover:bg-[#DFF4F1]/60 active:scale-[0.96] disabled:opacity-35 disabled:pointer-events-none"
            >
              <NextIcon className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Horizontal Scroll-Snap Carousel with Soft Edge Fade */}
      <div className="sana-edge-fade -mx-2 sm:-mx-4 px-2 sm:px-4">
        <div
          ref={trackRef}
          tabIndex={0}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`sana-no-scrollbar flex gap-5 sm:gap-7 overflow-x-auto snap-x snap-mandatory py-2 px-1 select-none focus-visible:rounded-xl ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {storyKeys.map((key, idx) => {
            const isActive = idx === activeIndex;
            return (
              <blockquote
                key={key}
                data-carousel-slide
                className={`snap-center shrink-0 w-[88%] sm:w-[76%] md:w-[62%] rounded-xl border border-[#0A2540]/10 bg-[#F6F9FB] p-6 sm:p-8 space-y-5 transition-[opacity,transform] duration-300 ${
                  isActive ? 'opacity-100' : 'opacity-75'
                }`}
              >
                <p className="text-base sm:text-xl leading-relaxed text-[#0A2540] font-medium">
                  {t(`items.${key}.quote`)}
                </p>
                <footer className="flex items-center gap-2 text-xs sm:text-sm text-[#0A2540]/65 pt-2 border-t border-[#0A2540]/8">
                  <span className="font-semibold text-[#0A2540]">
                    {t(`items.${key}.author`)}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{t(`items.${key}.clinic`)}</span>
                </footer>
              </blockquote>
            );
          })}
        </div>
      </div>

      {/* Interactive slide indicators */}
      <div className="flex items-center justify-center gap-2">
        {storyKeys.map((key, idx) => {
          const active = idx === activeIndex;
          return (
            <button
              key={key}
              type="button"
              onClick={() => scrollToSlide(idx)}
              aria-label={`${idx + 1} / ${storyKeys.length}`}
              aria-current={active ? 'true' : undefined}
              className="inline-flex h-8 min-w-[36px] items-center justify-center focus-visible:rounded-md"
            >
              <span
                className={`block h-1.5 rounded-full transition-[width,background-color] duration-200 ${
                  active ? 'w-7 bg-[#0A2540]' : 'w-2.5 bg-[#0A2540]/22'
                }`}
              />
            </button>
          );
        })}
      </div>
    </div>
  );
}
