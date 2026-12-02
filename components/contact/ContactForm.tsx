'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { Calendar, CheckCircle2, Clock, Loader2, MessageCircle, Send, ShieldCheck } from 'lucide-react';
import { CustomSelect, type CustomSelectOption } from '@/components/ui/CustomSelect';

interface ContactFormProps {
  initialClinicSlug?: string;
}

export function ContactForm({ initialClinicSlug = '' }: ContactFormProps) {
  const t = useTranslations();

  // Clinically organized clinic options with groups
  const clinicOptions: CustomSelectOption[] = [
    {
      group: t('departments.dental.title'),
      value: 'braces',
      label: t('clinics.orthodontics.title'),
    },
    {
      group: t('departments.dental.title'),
      value: 'dentistry',
      label: t('clinics.generalDentistry.title'),
    },
    {
      group: t('departments.dental.title'),
      value: 'implants',
      label: t('clinics.dentalImplants.title'),
    },
    {
      group: t('departments.dermatology.title'),
      value: 'dermatology',
      label: t('clinics.dermatology.title'),
    },
    {
      group: t('departments.dermatology.title'),
      value: 'laser-body',
      label: `${t('clinics.dermatology.pillars.body.title')} (الليزر والعناية)`,
    },
    {
      group: t('departments.dermatology.title'),
      value: 'hair-restoration',
      label: `${t('clinics.dermatology.pillars.hair.title')} (علاجات الشعر)`,
    },
  ];

  const consultationTypeOptions: CustomSelectOption[] = [
    {
      value: 'firstVisit',
      label: t('contact.fields.consultationTypes.firstVisit'),
    },
    {
      value: 'treatment',
      label: t('contact.fields.consultationTypes.treatment'),
    },
    {
      value: 'urgent',
      label: t('contact.fields.consultationTypes.urgent'),
    },
  ];

  const timeOptions: CustomSelectOption[] = [
    {
      value: 'morning',
      label: t('contact.fields.timeMorning'),
    },
    {
      value: 'afternoon',
      label: t('contact.fields.timeAfternoon'),
    },
    {
      value: 'evening',
      label: t('contact.fields.timeEvening'),
    },
  ];

  const validInitialSlug = clinicOptions.some((c) => c.value === initialClinicSlug)
    ? initialClinicSlug
    : '';

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [clinicSlug, setClinicSlug] = useState(validInitialSlug);
  const [consultationType, setConsultationType] = useState('firstVisit');
  const [preferredTime, setPreferredTime] = useState('morning');
  const [notes, setNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [errors, setErrors] = useState<{
    name?: string;
    phone?: string;
    clinic?: string;
    consultationType?: string;
  }>({});

  const [submittedData, setSubmittedData] = useState<{
    name: string;
    clinicName: string;
    typeName: string;
    timeName: string;
    phone: string;
  } | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const nextErrors: {
      name?: string;
      phone?: string;
      clinic?: string;
      consultationType?: string;
    } = {};

    if (!name.trim()) {
      nextErrors.name = t('contact.validation.nameRequired');
    }

    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 9) {
      nextErrors.phone = t('contact.validation.phoneInvalid');
    }

    if (!clinicSlug) {
      nextErrors.clinic = t('contact.validation.clinicRequired');
    }

    if (!consultationType) {
      nextErrors.consultationType = t('contact.validation.consultationTypeRequired');
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    // Simulate swift server processing
    setTimeout(() => {
      const selectedClinic = clinicOptions.find((c) => c.value === clinicSlug);
      const selectedType = consultationTypeOptions.find((o) => o.value === consultationType);
      const selectedTime = timeOptions.find((o) => o.value === preferredTime);

      setSubmittedData({
        name: name.trim(),
        clinicName: selectedClinic ? selectedClinic.label : clinicSlug,
        typeName: selectedType ? selectedType.label : consultationType,
        timeName: selectedTime ? selectedTime.label : preferredTime,
        phone: phone.trim(),
      });
      setIsSubmitting(false);
    }, 600);
  };

  const handleReset = () => {
    setSubmittedData(null);
    setName('');
    setPhone('');
    setClinicSlug('');
    setConsultationType('firstVisit');
    setPreferredTime('morning');
    setNotes('');
    setErrors({});
  };

  if (submittedData) {
    const whatsappText = encodeURIComponent(
      `مرحباً سَنا، أود تأكيد طلب موعدي:\nالاسم: ${submittedData.name}\nالعيادة: ${submittedData.clinicName}\nنوع الزيارة: ${submittedData.typeName}\nالفترة المفضلة: ${submittedData.timeName}`
    );

    return (
      <div className="sana-panel-enter rounded-3xl border border-[#2EC4D6]/35 bg-[#FFFFFF] p-6 sm:p-10 shadow-[0_24px_60px_-24px_rgba(10,37,64,0.12)] space-y-7">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#0A2540]/8">
          <div className="flex items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#DFF4F1] text-[#158C9B]">
              <CheckCircle2 className="h-6 w-6" />
            </div>
            <div>
              <span className="inline-block text-[11px] font-bold tracking-wide text-[#158C9B] uppercase">
                {t('contact.success.badge')}
              </span>
              <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#0A2540]">
                {t('contact.success.title')}
              </h3>
            </div>
          </div>
          <span className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full bg-[#E2F8F0] px-3 py-1 text-xs font-semibold text-[#0E7D5C]">
            <ShieldCheck className="h-3.5 w-3.5" />
            <span>مؤكد مبدئياً</span>
          </span>
        </div>

        <p className="text-sm sm:text-base leading-relaxed text-[#0A2540]/80">
          {t('contact.success.message', {
            name: submittedData.name,
            clinic: submittedData.clinicName,
          })}
        </p>

        {/* Appointment Recap Card */}
        <div className="rounded-2xl border border-[#0A2540]/10 bg-[#EDF3F7]/55 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs sm:text-sm">
          <div className="space-y-1">
            <span className="text-[#0A2540]/55">{t('contact.fields.clinicLabel')}</span>
            <p className="font-semibold text-[#0A2540]">{submittedData.clinicName}</p>
          </div>
          <div className="space-y-1">
            <span className="text-[#0A2540]/55">{t('contact.fields.consultationTypeLabel')}</span>
            <p className="font-semibold text-[#0A2540]">{submittedData.typeName}</p>
          </div>
          <div className="space-y-1">
            <span className="text-[#0A2540]/55">{t('contact.fields.preferredTimeLabel')}</span>
            <p className="font-semibold text-[#0A2540]">{submittedData.timeName}</p>
          </div>
          <div className="space-y-1">
            <span className="text-[#0A2540]/55">{t('contact.fields.phoneLabel')}</span>
            <p className="font-semibold text-[#0A2540] tabular-nums" dir="ltr">
              {submittedData.phone}
            </p>
          </div>
        </div>

        {/* Action CTAs */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2">
          <a
            href={`https://wa.me/966500000000?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-xl bg-[#0A2540] px-6 py-3 text-sm font-semibold text-[#F6F9FB] transition-colors hover:bg-[#133252] shadow-sm"
          >
            <MessageCircle className="h-4 w-4 text-[#2EC4D6]" />
            <span>{t('contact.success.whatsappAction')}</span>
          </a>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-[#0A2540]/18 bg-[#F6F9FB] px-5 py-3 text-sm font-semibold text-[#0A2540] transition-colors hover:bg-[#EDF3F7]"
          >
            {t('contact.success.reset')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-[#0A2540]/12 bg-[#FFFFFF] p-6 sm:p-9 shadow-[0_24px_60px_-24px_rgba(10,37,64,0.08)] space-y-6"
    >
      <div className="space-y-2 pb-4 border-b border-[#0A2540]/8">
        <div className="flex items-center gap-2 text-xs font-semibold text-[#158C9B]">
          <Calendar className="h-4 w-4" />
          <span>{t('contact.formTitle')}</span>
        </div>
        <h2 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-[#0A2540]">
          {t('contact.formSubtitle')}
        </h2>
      </div>

      {/* Row 1: Name and Phone */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label
            htmlFor="booking-name"
            className="block text-xs sm:text-sm font-semibold text-[#0A2540]"
          >
            {t('contact.fields.nameLabel')} <span className="text-red-500">*</span>
          </label>
          <input
            id="booking-name"
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            placeholder={t('contact.fields.namePlaceholder')}
            aria-invalid={Boolean(errors.name)}
            className={`h-12 w-full rounded-xl border px-4 text-sm text-[#0A2540] placeholder:text-[#0A2540]/45 transition-[border-color,background-color,box-shadow] duration-150 focus:bg-[#F6F9FB] focus:outline-none focus:ring-2 focus:ring-[#2EC4D6]/40 ${
              errors.name
                ? 'border-red-400 bg-red-50/20'
                : 'border-[#0A2540]/16 bg-[#EDF3F7]/50 hover:border-[#0A2540]/30'
            }`}
          />
          {errors.name && (
            <p className="text-xs font-medium text-red-600 mt-1" role="alert">
              {errors.name}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="booking-phone"
            className="block text-xs sm:text-sm font-semibold text-[#0A2540]"
          >
            {t('contact.fields.phoneLabel')} <span className="text-red-500">*</span>
          </label>
          <input
            id="booking-phone"
            type="tel"
            dir="ltr"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
            }}
            placeholder={t('contact.fields.phonePlaceholder')}
            aria-invalid={Boolean(errors.phone)}
            className={`h-12 w-full rounded-xl border px-4 text-sm text-[#0A2540] tabular-nums placeholder:text-[#0A2540]/45 transition-[border-color,background-color,box-shadow] duration-150 focus:bg-[#F6F9FB] focus:outline-none focus:ring-2 focus:ring-[#2EC4D6]/40 text-start ${
              errors.phone
                ? 'border-red-400 bg-red-50/20'
                : 'border-[#0A2540]/16 bg-[#EDF3F7]/50 hover:border-[#0A2540]/30'
            }`}
          />
          {errors.phone && (
            <p className="text-xs font-medium text-red-600 mt-1" role="alert">
              {errors.phone}
            </p>
          )}
        </div>
      </div>

      {/* Row 2: Custom Dropdowns for Clinic and Visit Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-1.5">
          <label
            htmlFor="booking-clinic-select"
            className="block text-xs sm:text-sm font-semibold text-[#0A2540]"
          >
            {t('contact.fields.clinicLabel')} <span className="text-red-500">*</span>
          </label>
          <CustomSelect
            id="booking-clinic-select"
            value={clinicSlug}
            onChange={(val) => {
              setClinicSlug(val);
              if (errors.clinic) setErrors((prev) => ({ ...prev, clinic: undefined }));
            }}
            options={clinicOptions}
            placeholder={t('contact.fields.clinicPlaceholder')}
            hasError={Boolean(errors.clinic)}
          />
          {errors.clinic && (
            <p className="text-xs font-medium text-red-600 mt-1" role="alert">
              {errors.clinic}
            </p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="booking-type-select"
            className="block text-xs sm:text-sm font-semibold text-[#0A2540]"
          >
            {t('contact.fields.consultationTypeLabel')} <span className="text-red-500">*</span>
          </label>
          <CustomSelect
            id="booking-type-select"
            value={consultationType}
            onChange={(val) => {
              setConsultationType(val);
              if (errors.consultationType) {
                setErrors((prev) => ({ ...prev, consultationType: undefined }));
              }
            }}
            options={consultationTypeOptions}
            placeholder={t('contact.fields.consultationTypePlaceholder')}
            hasError={Boolean(errors.consultationType)}
          />
          {errors.consultationType && (
            <p className="text-xs font-medium text-red-600 mt-1" role="alert">
              {errors.consultationType}
            </p>
          )}
        </div>
      </div>

      {/* Row 3: Custom Preferred Time Selector */}
      <div className="space-y-2">
        <label
          htmlFor="booking-time-select"
          className="flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#0A2540]"
        >
          <Clock className="h-3.5 w-3.5 text-[#158C9B]" />
          <span>{t('contact.fields.preferredTimeLabel')}</span>
        </label>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {timeOptions.map((opt) => {
            const isSelected = opt.value === preferredTime;
            return (
              <button
                key={opt.value}
                type="button"
                onClick={() => setPreferredTime(opt.value)}
                className={`flex min-h-[46px] items-center justify-between sm:justify-center rounded-xl border px-3.5 py-2 text-xs sm:text-sm font-medium transition-[border-color,background-color,color,box-shadow] duration-150 ${
                  isSelected
                    ? 'border-[#2EC4D6] bg-[#DFF4F1] font-semibold text-[#0A2540] shadow-sm'
                    : 'border-[#0A2540]/14 bg-[#EDF3F7]/50 text-[#0A2540]/75 hover:border-[#0A2540]/30 hover:bg-[#EDF3F7]'
                }`}
              >
                <span>{opt.label}</span>
                {isSelected && (
                  <span className="sm:hidden h-2 w-2 rounded-full bg-[#158C9B]" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Row 4: Notes */}
      <div className="space-y-1.5">
        <label
          htmlFor="booking-notes"
          className="block text-xs sm:text-sm font-semibold text-[#0A2540]"
        >
          {t('contact.fields.notesLabel')}
        </label>
        <textarea
          id="booking-notes"
          rows={3}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder={t('contact.fields.notesPlaceholder')}
          className="w-full rounded-xl border border-[#0A2540]/16 bg-[#EDF3F7]/50 p-4 text-sm text-[#0A2540] placeholder:text-[#0A2540]/45 transition-[border-color,background-color,box-shadow] duration-150 focus:bg-[#F6F9FB] focus:outline-none focus:ring-2 focus:ring-[#2EC4D6]/40"
        />
      </div>

      {/* Submit button + WhatsApp secondary */}
      <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#0A2540] px-8 py-3.5 text-sm sm:text-base font-semibold text-[#F6F9FB] transition-[background-color,transform] duration-150 hover:bg-[#133252] active:scale-[0.99] disabled:opacity-75 shadow-sm"
        >
          {isSubmitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin text-[#2EC4D6]" />
              <span>{t('contact.fields.submitting')}</span>
            </>
          ) : (
            <>
              <span>{t('contact.fields.submit')}</span>
              <Send className="h-4 w-4 text-[#2EC4D6] rtl:rotate-180" />
            </>
          )}
        </button>

        <a
          href="https://wa.me/966500000000"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[50px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-[#0A2540]/16 bg-[#F6F9FB] px-5 py-3.5 text-sm font-semibold text-[#0A2540] transition-[background-color,border-color] duration-150 hover:bg-[#DFF4F1]/60 hover:border-[#2EC4D6]"
        >
          <MessageCircle className="h-4 w-4 text-[#0E7D5C]" />
          <span>{t('contact.fields.whatsappDirect')}</span>
        </a>
      </div>
    </form>
  );
}
