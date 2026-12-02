'use client';

import React, { useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ArrowLeft, ArrowRight, CheckCircle2, MessageCircle } from 'lucide-react';
import type { ClinicPageConfig } from '@/data/clinics/types';
import { RevealOnScroll } from '@/components/motion/RevealOnScroll';
import { SplitReveal } from '@/components/motion/SplitReveal';
import { CustomSelect, type CustomSelectOption } from '@/components/ui/CustomSelect';

interface ClinicBookingSectionProps {
  config: ClinicPageConfig;
}

export function ClinicBookingSection({ config }: ClinicBookingSectionProps) {
  const t = useTranslations();
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const ArrowIcon = isRtl ? ArrowLeft : ArrowRight;

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [reason, setReason] = useState<string>(
    config.booking.reasons?.[0]?.id ?? ''
  );
  const [notes, setNotes] = useState('');
  const [preferredTime, setPreferredTime] = useState<string>(
    config.booking.times[0]?.id ?? 'morning'
  );
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handlePrefill = (event: Event) => {
      const custom = event as CustomEvent<{ reason?: string; note?: string }>;
      if (!custom.detail) return;
      if (
        custom.detail.reason &&
        config.booking.reasons?.some((r) => r.id === custom.detail.reason)
      ) {
        setReason(custom.detail.reason);
      }
      if (typeof custom.detail.note === 'string') {
        setNotes(custom.detail.note);
      }
      setSubmitted(false);
    };

    window.addEventListener('sana:prefill-booking', handlePrefill);
    return () => window.removeEventListener('sana:prefill-booking', handlePrefill);
  }, [config.booking.reasons]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const digitsCount = phone.replace(/\D/g, '').length;

    if (!trimmedName) {
      setError(t(config.booking.nameErrorKey));
      return;
    }
    if (digitsCount < 9) {
      setError(t(config.booking.phoneErrorKey));
      return;
    }

    setError(null);
    setSubmitted(true);
  };

  const selectedTimeObj =
    config.booking.times.find((tm) => tm.id === preferredTime) ??
    config.booking.times[0];

  const reasonOptions: CustomSelectOption[] = (config.booking.reasons ?? []).map(
    (r) => ({
      value: r.id,
      label: t(r.labelKey),
    })
  );

  return (
    <section
      id="book"
      className="relative scroll-mt-28 md:scroll-mt-32 bg-[#0A2540] text-[#F6F9FB] py-16 md:py-24 border-b border-[#F6F9FB]/10"
    >
      {/* Subtle breathing ambient background light */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div
          className="sana-mint-breathe absolute -top-24 end-[-60px] h-96 w-96 rounded-full blur-3xl"
          style={{ backgroundColor: config.accent }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Copy + WhatsApp Side */}
          <div className="lg:col-span-6 space-y-6">
            <RevealOnScroll>
              <p
                className="text-xs sm:text-sm font-semibold"
                style={{ color: config.accent }}
              >
                {t(config.booking.kickerKey)}
              </p>
            </RevealOnScroll>

            <SplitReveal
              as="h2"
              text={t(config.booking.headlineKey)}
              className="font-heading text-3xl sm:text-4xl font-bold tracking-tight text-balance"
            />

            <RevealOnScroll delay={0.08}>
              <p className="text-sm sm:text-base leading-relaxed text-[#F6F9FB]/78 max-w-xl">
                {t(config.booking.subheadlineKey)}
              </p>
            </RevealOnScroll>

            <RevealOnScroll delay={0.14}>
              <a
                href="https://wa.me/966500000000"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg border border-[#F6F9FB]/24 px-6 py-3 text-sm sm:text-base font-semibold text-[#F6F9FB] transition-[background-color,transform] duration-150 hover:bg-[#F6F9FB]/10 active:scale-[0.98] whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" style={{ color: config.accent }} />
                <span>{t(config.booking.whatsappKey)}</span>
              </a>
            </RevealOnScroll>
          </div>

          {/* Short Booking Form UI */}
          <RevealOnScroll delay={0.1} className="lg:col-span-6">
            <div className="rounded-2xl border border-[#F6F9FB]/14 bg-[#133252]/90 p-6 sm:p-8">
              {submitted ? (
                <div className="space-y-4 py-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2
                      className="h-6 w-6 shrink-0"
                      style={{ color: config.accent }}
                    />
                    <h3 className="font-heading text-xl font-bold text-[#F6F9FB]">
                      {t(config.booking.successTitleKey)}
                    </h3>
                  </div>
                  <p className="text-sm leading-relaxed text-[#F6F9FB]/82">
                    {t(config.booking.successBodyKey, {
                      name: name.trim(),
                      time: selectedTimeObj ? t(selectedTimeObj.labelKey) : '',
                    })}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setError(null);
                    }}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg border border-[#F6F9FB]/22 px-4 py-2 text-xs sm:text-sm font-semibold text-[#F6F9FB] hover:bg-[#F6F9FB]/10 transition-colors"
                  >
                    {t(config.booking.resetKey)}
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  style={{ ['--clinic-accent' as string]: config.accent }}
                  className="space-y-5"
                >
                  <h3 className="font-heading text-lg sm:text-xl font-bold text-[#F6F9FB]">
                    {t(config.booking.formTitleKey)}
                  </h3>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="clinic-book-name"
                      className="block text-xs sm:text-sm font-medium text-[#F6F9FB]/85"
                    >
                      {t(config.booking.nameLabelKey)}
                    </label>
                    <input
                      id="clinic-book-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder={t(config.booking.namePlaceholderKey)}
                      className="w-full min-h-[46px] rounded-lg border border-[#F6F9FB]/18 bg-[#0A2540] px-4 text-sm text-[#F6F9FB] placeholder:text-[#F6F9FB]/40 focus:border-[var(--clinic-accent)] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="clinic-book-phone"
                      className="block text-xs sm:text-sm font-medium text-[#F6F9FB]/85"
                    >
                      {t(config.booking.phoneLabelKey)}
                    </label>
                    <input
                      id="clinic-book-phone"
                      type="tel"
                      dir="ltr"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={t(config.booking.phonePlaceholderKey)}
                      className="w-full min-h-[46px] rounded-lg border border-[#F6F9FB]/18 bg-[#0A2540] px-4 text-sm text-[#F6F9FB] placeholder:text-[#F6F9FB]/40 focus:border-[var(--clinic-accent)] focus:outline-none"
                    />
                  </div>

                  {reasonOptions.length > 0 && config.booking.reasonLabelKey && (
                    <div className="space-y-1.5">
                      <label
                        htmlFor="clinic-book-reason"
                        className="block text-xs sm:text-sm font-medium text-[#F6F9FB]/85"
                      >
                        {t(config.booking.reasonLabelKey)}
                      </label>
                      <CustomSelect
                        id="clinic-book-reason"
                        variant="dark"
                        accentColor={config.accent}
                        value={reason}
                        onChange={setReason}
                        options={reasonOptions}
                        ariaLabel={t(config.booking.reasonLabelKey)}
                      />
                    </div>
                  )}

                  {config.booking.notesLabelKey && (
                    <div className="space-y-1.5">
                      <label
                        htmlFor="clinic-book-notes"
                        className="block text-xs sm:text-sm font-medium text-[#F6F9FB]/85"
                      >
                        {t(config.booking.notesLabelKey)}
                      </label>
                      <textarea
                        id="clinic-book-notes"
                        rows={2}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={
                          config.booking.notesPlaceholderKey
                            ? t(config.booking.notesPlaceholderKey)
                            : undefined
                        }
                        className="w-full rounded-lg border border-[#F6F9FB]/18 bg-[#0A2540] px-4 py-2.5 text-sm text-[#F6F9FB] placeholder:text-[#F6F9FB]/40 focus:border-[var(--clinic-accent)] focus:outline-none resize-y"
                      />
                    </div>
                  )}

                  <fieldset className="space-y-2">
                    <legend className="text-xs sm:text-sm font-medium text-[#F6F9FB]/85">
                      {t(config.booking.timeLabelKey)}
                    </legend>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      {config.booking.times.map((tm) => {
                        const selected = tm.id === preferredTime;
                        return (
                          <button
                            key={tm.id}
                            type="button"
                            onClick={() => setPreferredTime(tm.id)}
                            aria-pressed={selected}
                            style={
                              selected
                                ? {
                                    borderColor: config.accent,
                                    backgroundColor: `${config.accent}29`,
                                  }
                                : undefined
                            }
                            className={`min-h-[42px] rounded-lg border px-3 py-2 text-xs font-medium transition-colors ${
                              selected
                                ? 'text-[#F6F9FB]'
                                : 'border-[#F6F9FB]/15 bg-[#0A2540]/60 text-[#F6F9FB]/75 hover:border-[#F6F9FB]/30'
                            }`}
                          >
                            {t(tm.labelKey)}
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>

                  {error && (
                    <p role="alert" className="text-xs font-medium text-[#F2A7A0]">
                      {error}
                    </p>
                  )}

                  <button
                    type="submit"
                    style={{ backgroundColor: config.accent }}
                    className="group w-full min-h-[48px] inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-sm sm:text-base font-semibold text-[#0A2540] transition-[opacity,transform] duration-150 hover:opacity-95 active:scale-[0.98]"
                  >
                    <span>{t(config.booking.submitKey)}</span>
                    <ArrowIcon className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                  </button>

                  {config.booking.privacyNoteKey && (
                    <p className="text-[11px] leading-relaxed text-[#F6F9FB]/60 text-center">
                      {t(config.booking.privacyNoteKey)}
                    </p>
                  )}
                </form>
              )}
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
