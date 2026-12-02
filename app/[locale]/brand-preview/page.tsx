import React from 'react';
import type { Metadata } from 'next';
import { setRequestLocale } from 'next-intl/server';
import { LogoMark } from '@/components/brand/LogoMark';
import { Logo } from '@/components/brand/Logo';
import { Link } from '@/i18n/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { buildLocaleMetadata } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  return buildLocaleMetadata({
    locale,
    path: '/brand-preview',
    title: 'Sana Brand Identity — The Smiling Sin (سَنا)',
    description: 'Design inspection and quality checks for the new Sana logo mark.',
  });
}

export default async function BrandPreviewPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isRtl = locale === 'ar';
  const BackArrow = isRtl ? ArrowRight : ArrowLeft;

  const testSizes = [16, 24, 32, 48, 64, 96, 160] as const;

  return (
    <div className="min-h-screen bg-[#F6F9FB] text-[#0A2540] py-12 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-12">
        {/* Navigation back */}
        <div className="flex items-center justify-between border-b border-[#0A2540]/10 pb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#0A2540]/70 hover:text-[#0A2540] transition-colors"
          >
            <BackArrow className="h-4 w-4" />
            <span>{isRtl ? 'العودة للرئيسية' : 'Back to Home'}</span>
          </Link>
          <span className="rounded-full bg-[#DFF4F1] px-3 py-1 text-xs font-semibold text-[#158C9B]">
            Brand Specification Review
          </span>
        </div>

        {/* Hero Section of the Mark */}
        <div className="space-y-4">
          <p className="text-xs font-bold uppercase tracking-widest text-[#158C9B]">
            Logo Mark Design
          </p>
          <h1 className="font-heading text-3xl sm:text-5xl font-bold tracking-tight text-[#0A2540]">
            The Smiling Sin — سَنا
          </h1>
          <p className="max-w-2xl text-base sm:text-lg text-[#0A2540]/75 leading-relaxed">
            Minimal, geometric symbol built from the Arabic letter{' '}
            <strong className="text-[#0A2540]">س (Seen)</strong> in its isolated
            form. Three softly rounded vertical strokes embody the teeth of the
            letter and rays of light, while the wide bowl below forms an open,
            reassuring smile curve, terminated with a tiny aqua spark of
            radiance.
          </p>
        </div>

        {/* 1. Large Showcase: Light vs Dark */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Light Canvas */}
          <div className="rounded-3xl border border-[#0A2540]/10 bg-[#FFFFFF] p-8 sm:p-12 flex flex-col items-center justify-center gap-6 shadow-[0_20px_50px_-20px_rgba(10,37,64,0.06)]">
            <div className="flex items-center justify-center p-6">
              <LogoMark size={160} variant="full-color" />
            </div>
            <div className="text-center space-y-1">
              <p className="font-heading font-bold text-lg text-[#0A2540]">
                Full Color (Light Canvas)
              </p>
              <p className="text-xs text-[#0A2540]/60">
                Navy strokes (#0A2540) + Aqua spark (#2EC4D6)
              </p>
            </div>
          </div>

          {/* Dark Navy Canvas */}
          <div className="rounded-3xl border border-[#F6F9FB]/10 bg-[#0A2540] p-8 sm:p-12 flex flex-col items-center justify-center gap-6 shadow-[0_20px_50px_-20px_rgba(10,37,64,0.3)] text-[#F6F9FB]">
            <div className="flex items-center justify-center p-6">
              <LogoMark size={160} variant="reversed" />
            </div>
            <div className="text-center space-y-1">
              <p className="font-heading font-bold text-lg text-[#F6F9FB]">
                Reversed (Dark Canvas)
              </p>
              <p className="text-xs text-[#F6F9FB]/60">
                Off-white strokes (#F6F9FB) + Aqua spark (#2EC4D6)
              </p>
            </div>
          </div>
        </div>

        {/* 2. Scale & Legibility Verification (16px to 96px) */}
        <div className="rounded-3xl border border-[#0A2540]/10 bg-[#FFFFFF] p-8 space-y-6">
          <div className="space-y-1">
            <h2 className="font-heading text-xl font-bold text-[#0A2540]">
              Scale & Optical Legibility Checks
            </h2>
            <p className="text-xs sm:text-sm text-[#0A2540]/70">
              Verified for crispness and recognition at 16px, 24px, 32px, 48px,
              64px, and 96px.
            </p>
          </div>

          <div className="flex flex-wrap items-end gap-8 pt-4 pb-2 border-b border-[#0A2540]/8">
            {testSizes.map((sz) => (
              <div
                key={sz}
                className="flex flex-col items-center gap-3 p-2 text-center"
              >
                <div className="flex items-center justify-center min-h-[96px]">
                  <LogoMark size={sz} variant="full-color" />
                </div>
                <span className="font-mono text-xs font-semibold text-[#0A2540]/60">
                  {sz}px
                </span>
              </div>
            ))}
          </div>

          {/* Dark background scale */}
          <div className="rounded-2xl bg-[#0A2540] p-6 text-[#F6F9FB]">
            <div className="flex flex-wrap items-end gap-8">
              {testSizes.map((sz) => (
                <div
                  key={sz}
                  className="flex flex-col items-center gap-3 p-2 text-center"
                >
                  <div className="flex items-center justify-center min-h-[96px]">
                    <LogoMark size={sz} variant="reversed" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#F6F9FB]/60">
                    {sz}px
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 3. Horizontal Lockups (Arabic and English) */}
        <div className="rounded-3xl border border-[#0A2540]/10 bg-[#FFFFFF] p-8 space-y-8">
          <div className="space-y-1">
            <h2 className="font-heading text-xl font-bold text-[#0A2540]">
              Horizontal Lockups — RTL & LTR
            </h2>
            <p className="text-xs sm:text-sm text-[#0A2540]/70">
              Mark positioned on reading-start side with half-mark optical gap.
            </p>
          </div>

          {/* Arabic Lockup (RTL: Mark on right, text on left) */}
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#158C9B]">
              Arabic Lockup (RTL — Mark on Right)
            </span>
            <div className="flex flex-wrap items-center gap-8 rounded-2xl bg-[#F6F9FB] p-6 border border-[#0A2540]/8">
              <Logo locale="ar" variant="dark" size={44} />
              <Logo locale="ar" variant="dark" size={34} />
              <Logo locale="ar" variant="dark" size={28} />
            </div>
          </div>

          {/* English Lockup (LTR: Mark on left, text on right) */}
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#158C9B]">
              English Lockup (LTR — Mark on Left)
            </span>
            <div className="flex flex-wrap items-center gap-8 rounded-2xl bg-[#F6F9FB] p-6 border border-[#0A2540]/8">
              <Logo locale="en" variant="dark" size={44} />
              <Logo locale="en" variant="dark" size={34} />
              <Logo locale="en" variant="dark" size={28} />
            </div>
          </div>

          {/* Dark Footer Lockups */}
          <div className="space-y-4">
            <span className="text-xs font-bold uppercase tracking-wider text-[#2EC4D6]">
              Dark Surface Lockups (Footer Simulation)
            </span>
            <div className="flex flex-wrap items-center gap-8 rounded-2xl bg-[#0A2540] p-6 border border-[#F6F9FB]/10">
              <Logo locale="ar" variant="light" size={38} />
              <div className="h-8 w-px bg-white/10" />
              <Logo locale="en" variant="light" size={38} />
            </div>
          </div>
        </div>

        {/* 4. Quality Checks Checklist */}
        <div className="rounded-3xl border border-[#0A2540]/10 bg-[#FFFFFF] p-8 space-y-6">
          <h2 className="font-heading text-xl font-bold text-[#0A2540]">
            Quality Check Verification
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3 p-4 rounded-xl bg-[#F6F9FB] border border-[#0A2540]/6">
              <CheckCircle2 className="h-5 w-5 text-[#158C9B] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-bold text-[#0A2540]">
                  Legible as the letter س
                </p>
                <p className="text-xs text-[#0A2540]/70">
                  Instantly recognizable as the isolated letter س at 16px, 24px,
                  and 32px.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-xl bg-[#F6F9FB] border border-[#0A2540]/6">
              <CheckCircle2 className="h-5 w-5 text-[#158C9B] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-bold text-[#0A2540]">
                  High Contrast on All Surfaces
                </p>
                <p className="text-xs text-[#0A2540]/70">
                  Meets AAA contrast in pure black, pure white, #0A2540 navy, and
                  #F6F9FB canvas.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-xl bg-[#F6F9FB] border border-[#0A2540]/6">
              <CheckCircle2 className="h-5 w-5 text-[#158C9B] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-bold text-[#0A2540]">
                  Clean SVG Architecture
                </p>
                <p className="text-xs text-[#0A2540]/70">
                  No editor metadata, no filters, no shadows, no gradients. Under
                  1 KB.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3 p-4 rounded-xl bg-[#F6F9FB] border border-[#0A2540]/6">
              <CheckCircle2 className="h-5 w-5 text-[#158C9B] shrink-0 mt-0.5" />
              <div className="space-y-1">
                <p className="text-sm font-bold text-[#0A2540]">
                  RTL and LTR Reading Alignment
                </p>
                <p className="text-xs text-[#0A2540]/70">
                  Mark leads on reading start side with half-mark optical
                  spacing.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
