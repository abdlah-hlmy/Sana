import React from 'react';
import { LogoMark } from '@/components/brand/LogoMark';

export type PageLoadingVariant = 'home' | 'clinic' | 'page';

interface PageLoadingProps {
  variant?: PageLoadingVariant;
}

export function PageLoading({ variant = 'page' }: PageLoadingProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      className="relative flex-1 bg-[#F6F9FB] sana-hairline-grid"
    >
      {/* Top hairline aqua progress indicator */}
      <div
        aria-hidden="true"
        className="sticky top-0 z-30 h-[2px] w-full overflow-hidden bg-[#0A2540]/8"
      >
        <div className="sana-loading-progress h-full w-1/2 rounded-full bg-gradient-to-r from-[#158C9B] via-[#2EC4D6] to-[#3DD6A5]" />
      </div>

      {/* Subtle centered Sana brand mark pill */}
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-6">
        <div className="inline-flex items-center gap-2.5 rounded-full border border-[#0A2540]/10 bg-white/90 px-3.5 py-1.5 shadow-sm">
          <LogoMark
            size={22}
            variant="full-color"
            aria-hidden="true"
            className="text-[#0A2540]"
          />
          <span className="h-1.5 w-1.5 rounded-full bg-[#2EC4D6] animate-pulse" />
          <span className="sr-only">Loading</span>
        </div>
      </div>

      {variant === 'clinic' && (
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-4">
          {/* ClinicSubNav skeleton */}
          <div className="flex items-center gap-2 overflow-hidden py-2 border-b border-[#0A2540]/8">
            <div className="sana-skeleton h-8 w-24 rounded-full shrink-0" />
            <div className="sana-skeleton h-8 w-28 rounded-full shrink-0" />
            <div className="sana-skeleton h-8 w-24 rounded-full shrink-0" />
            <div className="sana-skeleton h-8 w-28 rounded-full shrink-0 hidden sm:block" />
          </div>
        </div>
      )}

      {variant === 'page' ? (
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-10 md:py-16 space-y-10">
          <div className="max-w-2xl space-y-4">
            <div className="sana-skeleton h-4 w-32 rounded-full" />
            <div className="sana-skeleton h-10 sm:h-12 w-full max-w-xl rounded-xl" />
            <div className="sana-skeleton h-5 w-4/5 rounded-lg" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[0, 1, 2].map((item) => (
              <div
                key={item}
                className="rounded-2xl border border-[#0A2540]/10 bg-white/85 p-5 space-y-4 shadow-sm"
              >
                <div className="sana-skeleton aspect-[16/10] w-full rounded-xl" />
                <div className="sana-skeleton h-5 w-2/3 rounded-lg" />
                <div className="space-y-2">
                  <div className="sana-skeleton h-3.5 w-full rounded" />
                  <div className="sana-skeleton h-3.5 w-5/6 rounded" />
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <>
          {/* Hero Skeleton (Home / Clinic) */}
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 pt-6 pb-14 md:pt-12 md:pb-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* Copy Column Skeleton */}
              <div className="lg:col-span-6 space-y-6">
                <div className="sana-skeleton h-4 w-36 rounded-full" />
                <div className="space-y-3">
                  <div className="sana-skeleton h-10 sm:h-12 w-full rounded-xl" />
                  <div className="sana-skeleton h-10 sm:h-12 w-4/5 rounded-xl" />
                </div>
                <div className="space-y-2 max-w-xl">
                  <div className="sana-skeleton h-4 w-full rounded" />
                  <div className="sana-skeleton h-4 w-5/6 rounded" />
                </div>
                <div className="flex flex-wrap items-center gap-3.5 pt-2">
                  <div className="sana-skeleton h-12 w-40 rounded-lg" />
                  <div className="sana-skeleton h-12 w-36 rounded-lg" />
                </div>
                <div className="pt-5 border-t border-[#0A2540]/10">
                  <div className="sana-skeleton h-4 w-64 rounded" />
                </div>
              </div>

              {/* Hero Visual Card Skeleton */}
              <div className="lg:col-span-6">
                <div className="rounded-3xl border border-[#0A2540]/10 bg-white p-4 sm:p-5 shadow-[0_20px_44px_-22px_rgba(21,140,155,0.12)] space-y-4">
                  <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#0A2540]/6">
                    <div className="sana-skeleton h-4 w-44 rounded" />
                    <div className="sana-skeleton h-6 w-36 rounded-full hidden sm:block" />
                  </div>

                  <div className="sana-skeleton aspect-[16/10] sm:aspect-[16/9] w-full rounded-2xl" />

                  {variant === 'home' && (
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {[0, 1, 2, 3].map((tab) => (
                        <div
                          key={tab}
                          className="sana-skeleton h-11 rounded-xl"
                        />
                      ))}
                    </div>
                  )}

                  <div className="rounded-2xl border border-[#0A2540]/8 bg-[#F6F9FB] p-4 space-y-2.5">
                    <div className="sana-skeleton h-5 w-48 rounded" />
                    <div className="sana-skeleton h-3.5 w-3/4 rounded" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Lower Navy Strip Skeleton */}
          <div className="bg-[#0A2540] py-12 md:py-16">
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              {[0, 1, 2].map((col) => (
                <div
                  key={col}
                  className="rounded-xl border border-white/10 bg-[#133252]/60 p-5 space-y-3"
                >
                  <div className="h-6 w-12 rounded bg-[#2EC4D6]/25 animate-pulse" />
                  <div className="h-5 w-2/3 rounded bg-white/15 animate-pulse" />
                  <div className="h-3.5 w-full rounded bg-white/10 animate-pulse" />
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default PageLoading;
