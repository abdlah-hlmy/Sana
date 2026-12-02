'use client';

import dynamic from 'next/dynamic';
import type { ClinicPageConfig } from '@/data/clinics/types';

const DentistrySceneDynamic = dynamic(
  () => import('./DentistryScene').then((mod) => mod.DentistryScene),
  {
    ssr: false,
    loading: () => (
      <section
        id="journey"
        aria-busy="true"
        className="relative z-10 shrink-0 bg-[#0A2540] h-[255svh] md:h-[345svh] border-b border-[#F6F9FB]/10"
      >
        <div className="sticky top-0 h-[100svh] min-h-[540px] flex items-center justify-center">
          <div className="mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8 py-16">
            <div className="mx-auto max-w-3xl aspect-[16/9] rounded-2xl border border-[#F6F9FB]/12 bg-[#0E2D4C]/60" />
          </div>
        </div>
      </section>
    ),
  }
);

export function DentistrySceneLoader({ config }: { config: ClinicPageConfig }) {
  return <DentistrySceneDynamic config={config} />;
}
