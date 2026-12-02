'use client';

import dynamic from 'next/dynamic';
import type { ClinicPageConfig } from '@/data/clinics/types';

const DermatologySceneDynamic = dynamic(
  () => import('./DermatologyScene').then((mod) => mod.DermatologyScene),
  {
    ssr: false,
    loading: () => (
      <section
        id="journey"
        aria-busy="true"
        className="relative z-10 shrink-0 bg-[#0A2540] h-[260svh] md:h-[360svh] border-b border-[#F6F9FB]/10"
      >
        <div className="sticky top-0 h-[100svh] min-h-[580px] flex items-center justify-center">
          <div className="mx-auto max-w-6xl w-full px-4 sm:px-6 lg:px-8 py-16">
            <div className="mx-auto max-w-3xl aspect-[16/9] rounded-2xl border border-[#F6F9FB]/12 bg-[#0E2D4C]/60" />
          </div>
        </div>
      </section>
    ),
  }
);

export function DermatologySceneLoader({ config }: { config: ClinicPageConfig }) {
  return <DermatologySceneDynamic config={config} />;
}
