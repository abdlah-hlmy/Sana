'use client';

import dynamic from 'next/dynamic';
import type { ClinicPageConfig } from '@/data/clinics/types';

const BracesSceneDynamic = dynamic(
  () => import('./BracesScene').then((mod) => mod.BracesScene),
  {
    loading: () => (
      <section
        id="journey"
        aria-busy="true"
        className="relative z-10 shrink-0 bg-[#0A2540] h-[255svh] md:h-[340svh] border-b border-[#F6F9FB]/10"
      >
        <div className="sticky top-0 h-[100svh] flex items-center justify-center">
          <div className="mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8 py-16">
            <div className="h-[340px] w-full rounded-2xl border border-[#F6F9FB]/10 bg-[#0E2D4C]/60" />
          </div>
        </div>
      </section>
    ),
  }
);

export function BracesSceneLoader({ config }: { config: ClinicPageConfig }) {
  return <BracesSceneDynamic config={config} />;
}
