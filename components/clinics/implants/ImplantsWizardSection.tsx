'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowLeft, ArrowRight, Check, RotateCcw } from 'lucide-react';
import type { ClinicPageConfig } from '@/data/clinics/types';
import { implantsExtraConfig } from '@/data/clinics/implants';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { SplitReveal } from '@/components/motion/SplitReveal';

interface ImplantsWizardSectionProps {
  config: ClinicPageConfig;
}

type Step1Val = 'one' | 'several' | 'most' | 'unsure';
type Step2Val = 'recent' | 'while' | 'years' | 'unsure';
type Step3Val = 'gums' | 'smoking' | 'medical' | 'grinding' | 'none';

export function ImplantsWizardSection({ config }: ImplantsWizardSectionProps) {
  const t = useTranslations();
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const ArrowNext = isRtl ? ArrowLeft : ArrowRight;
  const ArrowPrev = isRtl ? ArrowRight : ArrowLeft;
  const { wizard } = implantsExtraConfig;

  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [showResult, setShowResult] = useState(false);

  const [step1, setStep1] = useState<Step1Val>('one');
  const [step2, setStep2] = useState<Step2Val>('recent');
  const [step3, setStep3] = useState<Step3Val[]>(['none']);

  const resultHeadingRef = useRef<HTMLHeadingElement>(null);
  const radioRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    if (showResult && resultHeadingRef.current) {
      resultHeadingRef.current.focus();
    }
  }, [showResult]);

  const toggleFactor = (id: Step3Val) => {
    if (id === 'none') {
      setStep3(['none']);
      return;
    }
    setStep3((prev) => {
      const cleaned = prev.filter((item) => item !== 'none');
      if (cleaned.includes(id)) {
        const next = cleaned.filter((item) => item !== id);
        return next.length === 0 ? ['none'] : next;
      }
      return [...cleaned, id];
    });
  };

  const handleRadioKeyDown = <T extends string>(
    e: React.KeyboardEvent<HTMLButtonElement>,
    options: { id: T }[],
    currentIndex: number,
    onSelect: (val: T) => void
  ) => {
    const len = options.length;
    let nextIdx: number | null = null;
    if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
      e.preventDefault();
      nextIdx = (currentIndex + 1) % len;
    } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
      e.preventDefault();
      nextIdx = (currentIndex - 1 + len) % len;
    }
    if (nextIdx !== null) {
      onSelect(options[nextIdx].id);
      radioRefs.current[nextIdx]?.focus();
    }
  };

  const selectedStep1Opt =
    wizard.step1Options.find((o) => o.id === step1) ?? wizard.step1Options[0];
  const selectedStep2Opt =
    wizard.step2Options.find((o) => o.id === step2) ?? wizard.step2Options[0];

  const activeFactors = step3.filter((f): f is Exclude<Step3Val, 'none'> => f !== 'none');
  const scenario = wizard.result.scenarios[step1];
  const timingNoteKey = wizard.result.timingNotes[step2];

  const handleBookWithContext = () => {
    const factorsText =
      activeFactors.length > 0
        ? activeFactors
            .map((f) => {
              const opt = wizard.step3Options.find((o) => o.id === f);
              return opt ? t(opt.labelKey) : '';
            })
            .filter(Boolean)
            .join(' · ')
        : '';

    const noteParts = [
      `${t(selectedStep1Opt.labelKey)}`,
      `${t(selectedStep2Opt.labelKey)}`,
      factorsText,
    ].filter(Boolean);

    const formattedNote = `${t(wizard.result.notePrefixKey)}${noteParts.join(' — ')}`;

    window.dispatchEvent(
      new CustomEvent('sana:prefill-booking', {
        detail: {
          reason: selectedStep1Opt.bookingReasonId,
          note: formattedNote,
        },
      })
    );

    const bookEl = document.getElementById('book');
    if (bookEl) {
      bookEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="your-case"
      className="relative z-20 shrink-0 scroll-mt-28 md:scroll-mt-32 bg-[#F6F9FB] border-b border-[#0A2540]/8 py-16 md:py-24"
    >
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-10">
        <div className="space-y-3 max-w-2xl">
          <RevealOnScroll>
            <p
              className="text-xs sm:text-sm font-semibold"
              style={{ color: config.accentDeepText }}
            >
              {t(wizard.kickerKey)}
            </p>
          </RevealOnScroll>
          <SplitReveal
            as="h2"
            text={t(wizard.headlineKey)}
            className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-[#0A2540] text-balance"
          />
          <RevealOnScroll delay={0.08}>
            <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/75">
              {t(wizard.subtitleKey)}
            </p>
          </RevealOnScroll>
        </div>

        {/* Guided Interactive Card (fixed minimum height to prevent vertical CLS jump) */}
        <RevealOnScroll delay={0.1}>
          <div className="rounded-3xl border border-[#0A2540]/12 bg-[#FFFFFF] p-6 sm:p-9 shadow-[0_24px_60px_-28px_rgba(10,37,64,0.14)] flex flex-col justify-between min-h-[370px] sm:min-h-[340px]">
            {!showResult ? (
              <div className="flex flex-1 flex-col justify-between space-y-7">
                {/* Progress Header */}
                <div className="flex items-center justify-between gap-4 border-b border-[#0A2540]/10 pb-4">
                  <span
                    className="text-xs sm:text-sm font-semibold tabular-nums"
                    style={{ color: config.accentDeepText }}
                  >
                    {t(wizard.stepLabelKey, { current: step + 1, total: 3 })}
                  </span>
                  <div className="flex items-center gap-2" aria-hidden="true">
                    {[0, 1, 2].map((dotIdx) => (
                      <span
                        key={dotIdx}
                        className={`h-2 rounded-full transition-all duration-200 ${
                          dotIdx === step
                            ? 'w-7 bg-[#2B5282]'
                            : dotIdx < step
                              ? 'w-2 bg-[#8DB4E2]'
                              : 'w-2 bg-[#0A2540]/15'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Question Body */}
                <div className="space-y-5 flex-1">
                  {step === 0 && (
                    <div className="space-y-4">
                      <h3
                        id="wizard-q-0"
                        className="font-heading text-xl sm:text-2xl font-bold text-[#0A2540]"
                      >
                        {t(wizard.step1QuestionKey)}
                      </h3>
                      <div
                        role="radiogroup"
                        aria-labelledby="wizard-q-0"
                        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                      >
                        {wizard.step1Options.map((opt, idx) => {
                          const selected = step1 === opt.id;
                          return (
                            <button
                              key={opt.id}
                              ref={(el) => {
                                radioRefs.current[idx] = el;
                              }}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              tabIndex={selected ? 0 : -1}
                              onClick={() => setStep1(opt.id)}
                              onKeyDown={(e) =>
                                handleRadioKeyDown(e, wizard.step1Options, idx, setStep1)
                              }
                              className={`flex min-h-[54px] items-center justify-between gap-3 rounded-xl border px-4 py-3 text-start text-sm font-semibold transition-colors ${
                                selected
                                  ? 'border-[#2B5282] bg-[#EAF1FA] text-[#0A2540]'
                                  : 'border-[#0A2540]/14 bg-[#F6F9FB]/60 text-[#0A2540]/80 hover:border-[#0A2540]/32'
                              }`}
                            >
                              <span>{t(opt.labelKey)}</span>
                              <span
                                aria-hidden="true"
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                                  selected
                                    ? 'border-[#2B5282] bg-[#2B5282] text-[#FFFFFF]'
                                    : 'border-[#0A2540]/25 bg-[#FFFFFF]'
                                }`}
                              >
                                {selected && <span className="h-2 w-2 rounded-full bg-[#FFFFFF]" />}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {step === 1 && (
                    <div className="space-y-4">
                      <h3
                        id="wizard-q-1"
                        className="font-heading text-xl sm:text-2xl font-bold text-[#0A2540]"
                      >
                        {t(wizard.step2QuestionKey)}
                      </h3>
                      <div
                        role="radiogroup"
                        aria-labelledby="wizard-q-1"
                        className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                      >
                        {wizard.step2Options.map((opt, idx) => {
                          const selected = step2 === opt.id;
                          return (
                            <button
                              key={opt.id}
                              ref={(el) => {
                                radioRefs.current[idx] = el;
                              }}
                              type="button"
                              role="radio"
                              aria-checked={selected}
                              tabIndex={selected ? 0 : -1}
                              onClick={() => setStep2(opt.id)}
                              onKeyDown={(e) =>
                                handleRadioKeyDown(e, wizard.step2Options, idx, setStep2)
                              }
                              className={`flex min-h-[54px] items-center justify-between gap-3 rounded-xl border px-4 py-3 text-start text-sm font-semibold transition-colors ${
                                selected
                                  ? 'border-[#2B5282] bg-[#EAF1FA] text-[#0A2540]'
                                  : 'border-[#0A2540]/14 bg-[#F6F9FB]/60 text-[#0A2540]/80 hover:border-[#0A2540]/32'
                              }`}
                            >
                              <span>{t(opt.labelKey)}</span>
                              <span
                                aria-hidden="true"
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                                  selected
                                    ? 'border-[#2B5282] bg-[#2B5282] text-[#FFFFFF]'
                                    : 'border-[#0A2540]/25 bg-[#FFFFFF]'
                                }`}
                              >
                                {selected && <span className="h-2 w-2 rounded-full bg-[#FFFFFF]" />}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {step === 2 && (
                    <div className="space-y-4">
                      <h3
                        id="wizard-q-2"
                        className="font-heading text-xl sm:text-2xl font-bold text-[#0A2540]"
                      >
                        {t(wizard.step3QuestionKey)}
                      </h3>
                      <div
                        role="group"
                        aria-labelledby="wizard-q-2"
                        className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                      >
                        {wizard.step3Options.map((opt) => {
                          const checked = step3.includes(opt.id);
                          return (
                            <button
                              key={opt.id}
                              type="button"
                              role="checkbox"
                              aria-checked={checked}
                              onClick={() => toggleFactor(opt.id)}
                              className={`flex min-h-[48px] items-center justify-between gap-3 rounded-xl border px-4 py-2.5 text-start text-sm font-semibold transition-colors ${
                                checked
                                  ? 'border-[#2B5282] bg-[#EAF1FA] text-[#0A2540]'
                                  : 'border-[#0A2540]/14 bg-[#F6F9FB]/60 text-[#0A2540]/80 hover:border-[#0A2540]/32'
                              }`}
                            >
                              <span>{t(opt.labelKey)}</span>
                              <span
                                aria-hidden="true"
                                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border ${
                                  checked
                                    ? 'border-[#2B5282] bg-[#2B5282] text-[#FFFFFF]'
                                    : 'border-[#0A2540]/25 bg-[#FFFFFF]'
                                }`}
                              >
                                {checked && <Check className="h-3.5 w-3.5" />}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* Wizard Footer Navigation */}
                <div className="flex items-center justify-between gap-4 border-t border-[#0A2540]/10 pt-4">
                  {step > 0 ? (
                    <button
                      type="button"
                      onClick={() => setStep((s) => (s > 0 ? ((s - 1) as 0 | 1) : 0))}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#0A2540]/18 px-4 py-2 text-sm font-semibold text-[#0A2540] hover:bg-[#EDF3F7] transition-colors"
                    >
                      <ArrowPrev className="h-4 w-4" />
                      <span>{t(wizard.backKey)}</span>
                    </button>
                  ) : (
                    <span />
                  )}

                  {step < 2 ? (
                    <button
                      type="button"
                      onClick={() => setStep((s) => (s < 2 ? ((s + 1) as 1 | 2) : 2))}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0A2540] px-6 py-2.5 text-sm font-semibold text-[#F6F9FB] hover:bg-[#133252] transition-colors"
                    >
                      <span>{t(wizard.nextKey)}</span>
                      <ArrowNext className="h-4 w-4 text-[#8DB4E2]" />
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setShowResult(true)}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#0A2540] px-6 py-2.5 text-sm font-semibold text-[#F6F9FB] hover:bg-[#133252] transition-colors"
                    >
                      <span>{t(wizard.seeSummaryKey)}</span>
                      <ArrowNext className="h-4 w-4 text-[#8DB4E2]" />
                    </button>
                  )}
                </div>
              </div>
            ) : (
              /* Accessible Result Panel (polite live region, moves focus cleanly on render) */
              <div aria-live="polite" className="space-y-6">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0A2540]/10 pb-4">
                  <p
                    className="text-xs font-semibold"
                    style={{ color: config.accentDeepText }}
                  >
                    {t(wizard.result.optionsHeadingKey)}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setShowResult(false);
                      setStep(0);
                    }}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0A2540]/70 hover:text-[#0A2540]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{t(wizard.editKey)}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
                  <div className="md:col-span-7 space-y-3">
                    <h3
                      ref={resultHeadingRef}
                      tabIndex={-1}
                      className="font-heading text-xl sm:text-2xl font-bold text-[#0A2540] focus:outline-none"
                    >
                      {t(scenario.titleKey)}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#0A2540]/80">
                      {t(scenario.summaryKey)}
                    </p>
                    <p className="text-xs sm:text-sm leading-relaxed text-[#0A2540]/72">
                      {t(timingNoteKey)}
                    </p>
                    {activeFactors.length > 0 && (
                      <ul className="space-y-1.5 pt-1 text-xs text-[#2B5282] font-medium">
                        {activeFactors.map((fKey) => (
                          <li key={fKey}>• {t(wizard.result.factorNotes[fKey])}</li>
                        ))}
                      </ul>
                    )}
                  </div>

                  <div className="md:col-span-5 rounded-2xl border border-[#8DB4E2]/45 bg-[#EAF1FA]/55 p-4 sm:p-5 space-y-3">
                    <h4 className="font-heading text-sm font-bold text-[#0A2540]">
                      {t(wizard.result.lookAtHeadingKey)}
                    </h4>
                    <ul className="space-y-2 text-xs sm:text-sm text-[#0A2540]/80">
                      {wizard.result.lookAtKeys.map((lKey) => (
                        <li key={lKey} className="flex items-start gap-2">
                          <span
                            className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#2B5282] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{t(lKey)}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Clear Non-Diagnostic Medical Notice */}
                <p className="rounded-xl border border-[#0A2540]/12 bg-[#EDF3F7]/70 px-4 py-3 text-xs leading-relaxed font-medium text-[#0A2540]/82">
                  {t(wizard.result.medicalNoticeKey)}
                </p>

                {/* Soft Consultation Pre-fill CTA */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-[#0A2540]/10 pt-4">
                  <p className="text-xs sm:text-sm text-[#0A2540]/75">
                    {t(wizard.result.softCtaPromptKey)}
                  </p>
                  <button
                    type="button"
                    onClick={handleBookWithContext}
                    className="group inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-[#0A2540] px-5 py-2.5 text-sm font-semibold text-[#F6F9FB] hover:bg-[#133252] transition-colors whitespace-nowrap"
                  >
                    <span>{t(wizard.result.softCtaButtonKey)}</span>
                    <ArrowNext className="h-4 w-4 text-[#8DB4E2] transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
