'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';
import type { ClinicSubNavItem } from '@/data/clinics/types';

interface ClinicSubNavProps {
  items: ClinicSubNavItem[];
  accent: string;
  accentSoft: string;
}

export function ClinicSubNav({ items, accent, accentSoft }: ClinicSubNavProps) {
  const t = useTranslations();
  const [activeId, setActiveId] = useState<string>(items[0]?.id ?? 'overview');
  const [headerScrolled, setHeaderScrolled] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setHeaderScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = items.map((item) => item.id);

    const updateSubnavFromScroll = () => {
      const offset = 180;
      let current = sectionIds[0] ?? 'overview';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= offset) {
          current = id;
        }
      }
      setActiveId(current);
    };

    updateSubnavFromScroll();
    window.addEventListener('scroll', updateSubnavFromScroll, { passive: true });
    window.addEventListener('resize', updateSubnavFromScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateSubnavFromScroll);
      window.removeEventListener('resize', updateSubnavFromScroll);
    };
  }, [items]);

  // Keep active tab centered horizontally inside mobile pill bar without affecting vertical scroll
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const activeBtn = track.querySelector<HTMLElement>(`[data-subnav-id="${activeId}"]`);
    if (!activeBtn) return;

    const trackRect = track.getBoundingClientRect();
    const btnRect = activeBtn.getBoundingClientRect();
    const delta =
      btnRect.left + btnRect.width / 2 - (trackRect.left + trackRect.width / 2);

    if (Math.abs(delta) > 12) {
      track.scrollBy({ left: delta, behavior: 'smooth' });
    }
  }, [activeId]);

  const navigateToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (!target) return;
    setActiveId(id);
    const headerOffset =
      id === 'journey' ? 0 : window.innerWidth >= 768 ? 116 : 108;
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  return (
    <nav
      aria-label="Clinic Sections"
      className={`sticky z-30 w-full border-b border-[#0A2540]/10 bg-[#F6F9FB]/92 backdrop-blur-md transition-[top] duration-200 ${
        headerScrolled ? 'top-14 md:top-[60px]' : 'top-14 md:top-[72px]'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div
          ref={trackRef}
          className="sana-no-scrollbar flex items-center gap-1.5 sm:gap-2 md:gap-6 overflow-x-auto py-2 md:py-0 md:h-12"
        >
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                data-subnav-id={item.id}
                onClick={(e) => navigateToSection(e, item.id)}
                aria-current={isActive ? 'true' : undefined}
                style={
                  isActive
                    ? {
                        backgroundColor: accentSoft,
                        borderColor: accent,
                      }
                    : undefined
                }
                className={`relative shrink-0 inline-flex items-center justify-center min-h-[38px] md:min-h-[44px] px-3.5 md:px-2.5 rounded-full md:rounded-none border md:border-0 text-xs sm:text-sm font-medium whitespace-nowrap transition-[color,background-color,border-color] duration-150 ${
                  isActive
                    ? 'text-[#0A2540] font-semibold md:!bg-transparent'
                    : 'border-[#0A2540]/12 bg-[#EDF3F7]/70 md:bg-transparent text-[#0A2540]/68 hover:text-[#0A2540]'
                }`}
              >
                <span>{t(item.labelKey)}</span>
                <span
                  aria-hidden="true"
                  style={{ backgroundColor: accent }}
                  className={`hidden md:block absolute bottom-0 inset-x-0 h-[2px] origin-center transition-transform duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
