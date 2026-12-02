'use client';

import dynamic from 'next/dynamic';
import type { ClinicPageConfig } from '@/data/clinics/types';

export const ImplantsSceneLoader = dynamic<{ config: ClinicPageConfig }>(
  () => import('./ImplantsScene').then((mod) => mod.ImplantsScene),
  {
    ssr: false,
    loading: () => (
      <section
        id="journey"
        className="relative bg-[#0A2540] text-[#F6F9FB] border-b border-[#F6F9FB]/10 py-16 md:py-24 min-h-[520px]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="h-[420px] rounded-2xl border border-[#F6F9FB]/12 bg-[#133252]/60 animate-pulse" />
        </div>
      </section>
    ),
  }
);
