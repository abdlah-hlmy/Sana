export interface ClinicSubNavItem {
  id: string;
  labelKey: string;
}

export interface ClinicConditionItem {
  id: 'crowding' | 'gaps' | 'overbite' | 'underbite';
  labelKey: string;
  titleKey: string;
  descriptionKey: string;
}

export interface ClinicTreatmentTypeItem {
  id: 'metal' | 'ceramic' | 'aligners';
  labelKey: string;
  titleKey: string;
  subtitleKey: string;
  suitsKey: string;
  prosKeys: string[];
  considerKeys: string[];
}

export interface ClinicStepItem {
  index: string;
  titleKey: string;
  durationKey: string;
  descriptionKey: string;
}

export interface ClinicResultCaseItem {
  id: string;
  labelKey: string;
  captionKey: string;
  beforeLabelKey: string;
  afterLabelKey: string;
  variant:
    | 'crowding'
    | 'spacing'
    | 'filling'
    | 'bonding'
    | 'whitening'
    | 'acne'
    | 'pigmentation'
    | 'skin-texture'
    | 'hair-scalp'
    | 'implant-single'
    | 'implant-bridge'
    | 'implant-arch';
}

export interface ClinicFaqItem {
  id: string;
  questionKey: string;
  answerKey: string;
}

export interface ClinicPageConfig {
  slug: string;
  departmentId: string;
  accent: string;
  accentSoft: string;
  accentDeepText: string;
  subNav: ClinicSubNavItem[];
  seo: {
    titleKey: string;
    descriptionKey: string;
  };
  hero: {
    kickerKey: string;
    headlineKey: string;
    subheadlineKey: string;
    primaryCtaKey: string;
    whatsappCtaKey: string;
    trustChipsKeys: string[];
    scrollCueKey: string;
  };
  journey: {
    kickerKey: string;
    headlineKey: string;
    subtitleKey: string;
    stages: {
      id: string;
      index: string;
      titleKey: string;
      captionKey: string;
    }[];
  };
  suitability: {
    kickerKey: string;
    headlineKey: string;
    subtitleKey: string;
    items: ClinicConditionItem[];
    softCtaPromptKey: string;
    softCtaButtonKey: string;
  };
  types: {
    kickerKey: string;
    headlineKey: string;
    subtitleKey: string;
    suitsLabelKey: string;
    prosLabelKey: string;
    considerLabelKey: string;
    quoteLineKey: string;
    quoteCtaKey: string;
    items: ClinicTreatmentTypeItem[];
  };
  steps: {
    kickerKey: string;
    headlineKey: string;
    subtitleKey: string;
    items: ClinicStepItem[];
  };
  results: {
    kickerKey: string;
    headlineKey: string;
    subtitleKey: string;
    placeholderNoticeKey: string;
    disclaimerKey: string;
    sliderInstructionKey: string;
    cases: ClinicResultCaseItem[];
  };
  doctor: {
    kickerKey: string;
    headlineKey: string;
    placeholderTagKey: string;
    avatarSrc?: string;
    nameKey: string;
    roleKey: string;
    quoteKey: string;
    bioKey: string;
    credentialsTitleKey: string;
    credentialsKeys: string[];
    ctaKey: string;
  };
  faq: {
    kickerKey: string;
    headlineKey: string;
    subtitleKey: string;
    items: ClinicFaqItem[];
  };
  booking: {
    kickerKey: string;
    headlineKey: string;
    subheadlineKey: string;
    formTitleKey: string;
    nameLabelKey: string;
    namePlaceholderKey: string;
    phoneLabelKey: string;
    phonePlaceholderKey: string;
    reasonLabelKey?: string;
    reasonPlaceholderKey?: string;
    reasons?: {
      id: string;
      labelKey: string;
    }[];
    notesLabelKey?: string;
    notesPlaceholderKey?: string;
    timeLabelKey: string;
    times: {
      id: 'morning' | 'afternoon' | 'evening';
      labelKey: string;
    }[];
    submitKey: string;
    whatsappKey: string;
    privacyNoteKey?: string;
    nameErrorKey: string;
    phoneErrorKey: string;
    successTitleKey: string;
    successBodyKey: string;
    resetKey: string;
  };
  explore: {
    kickerKey: string;
    headlineKey: string;
    subtitleKey: string;
    viewClinicKey: string;
    relatedSlugs: string[];
  };
}
