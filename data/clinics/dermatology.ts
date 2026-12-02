import type { ClinicPageConfig } from './types';

export interface DermatologyHotspotItem {
  id: 'forehead' | 'cheeks' | 'chin' | 'scalp' | 'eyes';
  labelKey: string;
  titleKey: string;
  concernsKey: string;
  explanationKey: string;
  lookAtKeys: string[];
}

export interface DermatologyTreatmentCardItem {
  id: string;
  index: string;
  titleKey: string;
  shortLabelKey: string;
  whatItIsKey: string;
  whoItSuitsKey: string;
  considerKey: string;
}

export interface DermatologySkinTypeItem {
  id: 'dry' | 'oily' | 'combination' | 'sensitive';
  labelKey: string;
  summaryKey: string;
}

export interface DermatologyRoutineStep {
  stepKey: string;
  titleKey: string;
  noteKey: string;
}

export interface DermatologyClinicExtraConfig {
  journeyBranches: {
    acneLabelKey: string;
    drynessLabelKey: string;
    pigmentationLabelKey: string;
    beforeLabelKey: string;
    afterLabelKey: string;
    acneStages: {
      id: string;
      index: string;
      titleKey: string;
      captionKey: string;
    }[];
    drynessStages: {
      id: string;
      index: string;
      titleKey: string;
      captionKey: string;
    }[];
    pigmentationStages: {
      id: string;
      index: string;
      titleKey: string;
      captionKey: string;
    }[];
  };
  concerns: {
    kickerKey: string;
    headlineKey: string;
    subtitleKey: string;
    commonLabelKey: string;
    explainLabelKey: string;
    lookAtLabelKey: string;
    softCtaPromptKey: string;
    softCtaButtonKey: string;
    items: DermatologyHotspotItem[];
  };
  treatments: {
    kickerKey: string;
    headlineKey: string;
    subtitleKey: string;
    medicalTabKey: string;
    aestheticTabKey: string;
    whatItIsLabelKey: string;
    whoItSuitsLabelKey: string;
    considerLabelKey: string;
    quoteLineKey: string;
    quoteCtaKey: string;
    medical: DermatologyTreatmentCardItem[];
    aesthetic: DermatologyTreatmentCardItem[];
  };
  skincare: {
    kickerKey: string;
    headlineKey: string;
    subtitleKey: string;
    guideTitleKey: string;
    guideDisclaimerKey: string;
    types: DermatologySkinTypeItem[];
    routineTitleKey: string;
    amTabKey: string;
    pmTabKey: string;
    routineFootnoteKey: string;
    amSteps: DermatologyRoutineStep[];
    pmSteps: DermatologyRoutineStep[];
  };
  whenToSeeDoctor: {
    kickerKey: string;
    headlineKey: string;
    subtitleKey: string;
    points: {
      index: string;
      titleKey: string;
      bodyKey: string;
    }[];
    callCtaKey: string;
    whatsappCtaKey: string;
    disclaimerKey: string;
    sunSmartTitleKey: string;
    sunSmartKeys: string[];
  };
}

export const dermatologyClinicConfig: ClinicPageConfig = {
  slug: 'dermatology',
  departmentId: 'dermatology',
  accent: '#E29A86',
  accentSoft: '#FBF0EC',
  accentDeepText: '#8E3E2E',
  subNav: [
    { id: 'overview', labelKey: 'clinics.dermatology.subNav.overview' },
    { id: 'journey', labelKey: 'clinics.dermatology.subNav.journey' },
    { id: 'concerns', labelKey: 'clinics.dermatology.subNav.concerns' },
    { id: 'treatments', labelKey: 'clinics.dermatology.subNav.treatments' },
    { id: 'skincare', labelKey: 'clinics.dermatology.subNav.skincare' },
    { id: 'results', labelKey: 'clinics.dermatology.subNav.results' },
    { id: 'faq', labelKey: 'clinics.dermatology.subNav.faq' },
    { id: 'book', labelKey: 'clinics.dermatology.subNav.book' },
  ],
  seo: {
    titleKey: 'clinics.dermatology.seo.title',
    descriptionKey: 'clinics.dermatology.seo.description',
  },
  hero: {
    kickerKey: 'clinics.dermatology.hero.kicker',
    headlineKey: 'clinics.dermatology.hero.headline',
    subheadlineKey: 'clinics.dermatology.hero.subheadline',
    primaryCtaKey: 'clinics.dermatology.hero.primaryCta',
    whatsappCtaKey: 'clinics.dermatology.hero.whatsappCta',
    trustChipsKeys: [
      'clinics.dermatology.hero.chips.0',
      'clinics.dermatology.hero.chips.1',
      'clinics.dermatology.hero.chips.2',
    ],
    scrollCueKey: 'clinics.dermatology.hero.scrollCue',
  },
  journey: {
    kickerKey: 'clinics.dermatology.journey.kicker',
    headlineKey: 'clinics.dermatology.journey.headline',
    subtitleKey: 'clinics.dermatology.journey.subtitle',
    stages: [
      {
        id: 'consultation',
        index: '01',
        titleKey: 'clinics.dermatology.journey.acne.stages.0.title',
        captionKey: 'clinics.dermatology.journey.acne.stages.0.caption',
      },
      {
        id: 'concern',
        index: '02',
        titleKey: 'clinics.dermatology.journey.acne.stages.1.title',
        captionKey: 'clinics.dermatology.journey.acne.stages.1.caption',
      },
      {
        id: 'plan',
        index: '03',
        titleKey: 'clinics.dermatology.journey.acne.stages.2.title',
        captionKey: 'clinics.dermatology.journey.acne.stages.2.caption',
      },
      {
        id: 'barrier',
        index: '04',
        titleKey: 'clinics.dermatology.journey.acne.stages.3.title',
        captionKey: 'clinics.dermatology.journey.acne.stages.3.caption',
      },
      {
        id: 'healthy',
        index: '05',
        titleKey: 'clinics.dermatology.journey.acne.stages.4.title',
        captionKey: 'clinics.dermatology.journey.acne.stages.4.caption',
      },
    ],
  },
  suitability: {
    kickerKey: 'clinics.dermatology.concerns.kicker',
    headlineKey: 'clinics.dermatology.concerns.headline',
    subtitleKey: 'clinics.dermatology.concerns.subtitle',
    items: [],
    softCtaPromptKey: 'clinics.dermatology.concerns.softCtaPrompt',
    softCtaButtonKey: 'clinics.dermatology.concerns.softCtaButton',
  },
  types: {
    kickerKey: 'clinics.dermatology.treatments.kicker',
    headlineKey: 'clinics.dermatology.treatments.headline',
    subtitleKey: 'clinics.dermatology.treatments.subtitle',
    suitsLabelKey: 'clinics.dermatology.treatments.whoItSuitsLabel',
    prosLabelKey: 'clinics.dermatology.treatments.whatItIsLabel',
    considerLabelKey: 'clinics.dermatology.treatments.considerLabel',
    quoteLineKey: 'clinics.dermatology.treatments.quoteLine',
    quoteCtaKey: 'clinics.dermatology.treatments.quoteCta',
    items: [],
  },
  steps: {
    kickerKey: 'clinics.dermatology.steps.kicker',
    headlineKey: 'clinics.dermatology.steps.headline',
    subtitleKey: 'clinics.dermatology.steps.subtitle',
    items: [
      {
        index: '01',
        titleKey: 'clinics.dermatology.steps.items.0.title',
        durationKey: 'clinics.dermatology.steps.items.0.duration',
        descriptionKey: 'clinics.dermatology.steps.items.0.description',
      },
      {
        index: '02',
        titleKey: 'clinics.dermatology.steps.items.1.title',
        durationKey: 'clinics.dermatology.steps.items.1.duration',
        descriptionKey: 'clinics.dermatology.steps.items.1.description',
      },
      {
        index: '03',
        titleKey: 'clinics.dermatology.steps.items.2.title',
        durationKey: 'clinics.dermatology.steps.items.2.duration',
        descriptionKey: 'clinics.dermatology.steps.items.2.description',
      },
      {
        index: '04',
        titleKey: 'clinics.dermatology.steps.items.3.title',
        durationKey: 'clinics.dermatology.steps.items.3.duration',
        descriptionKey: 'clinics.dermatology.steps.items.3.description',
      },
      {
        index: '05',
        titleKey: 'clinics.dermatology.steps.items.4.title',
        durationKey: 'clinics.dermatology.steps.items.4.duration',
        descriptionKey: 'clinics.dermatology.steps.items.4.description',
      },
    ],
  },
  results: {
    kickerKey: 'clinics.dermatology.results.kicker',
    headlineKey: 'clinics.dermatology.results.headline',
    subtitleKey: 'clinics.dermatology.results.subtitle',
    placeholderNoticeKey: 'clinics.dermatology.results.placeholderNotice',
    disclaimerKey: 'clinics.dermatology.results.disclaimer',
    sliderInstructionKey: 'clinics.dermatology.results.sliderInstruction',
    cases: [
      {
        id: 'barrier-case',
        labelKey: 'clinics.dermatology.results.cases.0.label',
        captionKey: 'clinics.dermatology.results.cases.0.caption',
        beforeLabelKey: 'clinics.dermatology.results.beforeLabel',
        afterLabelKey: 'clinics.dermatology.results.afterLabel',
        variant: 'skin-texture',
      },
      {
        id: 'pigmentation-case',
        labelKey: 'clinics.dermatology.results.cases.1.label',
        captionKey: 'clinics.dermatology.results.cases.1.caption',
        beforeLabelKey: 'clinics.dermatology.results.beforeLabel',
        afterLabelKey: 'clinics.dermatology.results.afterLabel',
        variant: 'pigmentation',
      },
      {
        id: 'hair-scalp-case',
        labelKey: 'clinics.dermatology.results.cases.2.label',
        captionKey: 'clinics.dermatology.results.cases.2.caption',
        beforeLabelKey: 'clinics.dermatology.results.beforeLabel',
        afterLabelKey: 'clinics.dermatology.results.afterLabel',
        variant: 'hair-scalp',
      },
    ],
  },
  doctor: {
    kickerKey: 'clinics.dermatology.doctor.kicker',
    headlineKey: 'clinics.dermatology.doctor.headline',
    placeholderTagKey: 'clinics.dermatology.doctor.placeholderTag',
    avatarSrc: '/images/doctor-dermatology.jpg',
    nameKey: 'clinics.dermatology.doctor.name',
    roleKey: 'clinics.dermatology.doctor.role',
    quoteKey: 'clinics.dermatology.doctor.quote',
    bioKey: 'clinics.dermatology.doctor.bio',
    credentialsTitleKey: 'clinics.dermatology.doctor.credentialsTitle',
    credentialsKeys: [
      'clinics.dermatology.doctor.credentials.0',
      'clinics.dermatology.doctor.credentials.1',
      'clinics.dermatology.doctor.credentials.2',
    ],
    ctaKey: 'clinics.dermatology.doctor.cta',
  },
  faq: {
    kickerKey: 'clinics.dermatology.faq.kicker',
    headlineKey: 'clinics.dermatology.faq.headline',
    subtitleKey: 'clinics.dermatology.faq.subtitle',
    items: [
      { id: '0', questionKey: 'clinics.dermatology.faq.items.0.question', answerKey: 'clinics.dermatology.faq.items.0.answer' },
      { id: '1', questionKey: 'clinics.dermatology.faq.items.1.question', answerKey: 'clinics.dermatology.faq.items.1.answer' },
      { id: '2', questionKey: 'clinics.dermatology.faq.items.2.question', answerKey: 'clinics.dermatology.faq.items.2.answer' },
      { id: '3', questionKey: 'clinics.dermatology.faq.items.3.question', answerKey: 'clinics.dermatology.faq.items.3.answer' },
      { id: '4', questionKey: 'clinics.dermatology.faq.items.4.question', answerKey: 'clinics.dermatology.faq.items.4.answer' },
      { id: '5', questionKey: 'clinics.dermatology.faq.items.5.question', answerKey: 'clinics.dermatology.faq.items.5.answer' },
      { id: '6', questionKey: 'clinics.dermatology.faq.items.6.question', answerKey: 'clinics.dermatology.faq.items.6.answer' },
      { id: '7', questionKey: 'clinics.dermatology.faq.items.7.question', answerKey: 'clinics.dermatology.faq.items.7.answer' },
    ],
  },
  booking: {
    kickerKey: 'clinics.dermatology.booking.kicker',
    headlineKey: 'clinics.dermatology.booking.headline',
    subheadlineKey: 'clinics.dermatology.booking.subheadline',
    formTitleKey: 'clinics.dermatology.booking.formTitle',
    nameLabelKey: 'clinics.dermatology.booking.nameLabel',
    namePlaceholderKey: 'clinics.dermatology.booking.namePlaceholder',
    phoneLabelKey: 'clinics.dermatology.booking.phoneLabel',
    phonePlaceholderKey: 'clinics.dermatology.booking.phonePlaceholder',
    reasonLabelKey: 'clinics.dermatology.booking.reasonLabel',
    reasons: [
      { id: 'acne', labelKey: 'clinics.dermatology.booking.reasons.acne' },
      { id: 'pigmentation', labelKey: 'clinics.dermatology.booking.reasons.pigmentation' },
      { id: 'eczema', labelKey: 'clinics.dermatology.booking.reasons.eczema' },
      { id: 'hair', labelKey: 'clinics.dermatology.booking.reasons.hair' },
      { id: 'aesthetic', labelKey: 'clinics.dermatology.booking.reasons.aesthetic' },
      { id: 'mole', labelKey: 'clinics.dermatology.booking.reasons.mole' },
      { id: 'other', labelKey: 'clinics.dermatology.booking.reasons.other' },
    ],
    timeLabelKey: 'clinics.dermatology.booking.timeLabel',
    times: [
      { id: 'morning', labelKey: 'clinics.dermatology.booking.times.morning' },
      { id: 'afternoon', labelKey: 'clinics.dermatology.booking.times.afternoon' },
      { id: 'evening', labelKey: 'clinics.dermatology.booking.times.evening' },
    ],
    submitKey: 'clinics.dermatology.booking.submit',
    whatsappKey: 'clinics.dermatology.booking.whatsapp',
    privacyNoteKey: 'clinics.dermatology.booking.privacyNote',
    nameErrorKey: 'clinics.dermatology.booking.nameError',
    phoneErrorKey: 'clinics.dermatology.booking.phoneError',
    successTitleKey: 'clinics.dermatology.booking.successTitle',
    successBodyKey: 'clinics.dermatology.booking.successBody',
    resetKey: 'clinics.dermatology.booking.reset',
  },
  explore: {
    kickerKey: 'clinics.dermatology.explore.kicker',
    headlineKey: 'clinics.dermatology.explore.headline',
    subtitleKey: 'clinics.dermatology.explore.subtitle',
    viewClinicKey: 'clinics.dermatology.explore.viewClinic',
    relatedSlugs: ['braces', 'dentistry', 'implants'],
  },
};

export const dermatologyExtraConfig: DermatologyClinicExtraConfig = {
  journeyBranches: {
    acneLabelKey: 'clinics.dermatology.journey.branches.acne',
    drynessLabelKey: 'clinics.dermatology.journey.branches.dryness',
    pigmentationLabelKey: 'clinics.dermatology.journey.branches.pigmentation',
    beforeLabelKey: 'clinics.dermatology.journey.beforeLabel',
    afterLabelKey: 'clinics.dermatology.journey.afterLabel',
    acneStages: [0, 1, 2, 3, 4].map((idx) => ({
      id: `acne-${idx}`,
      index: `0${idx + 1}`,
      titleKey: `clinics.dermatology.journey.acne.stages.${idx}.title`,
      captionKey: `clinics.dermatology.journey.acne.stages.${idx}.caption`,
    })),
    drynessStages: [0, 1, 2, 3, 4].map((idx) => ({
      id: `dryness-${idx}`,
      index: `0${idx + 1}`,
      titleKey: `clinics.dermatology.journey.dryness.stages.${idx}.title`,
      captionKey: `clinics.dermatology.journey.dryness.stages.${idx}.caption`,
    })),
    pigmentationStages: [0, 1, 2, 3, 4].map((idx) => ({
      id: `pigment-${idx}`,
      index: `0${idx + 1}`,
      titleKey: `clinics.dermatology.journey.pigmentation.stages.${idx}.title`,
      captionKey: `clinics.dermatology.journey.pigmentation.stages.${idx}.caption`,
    })),
  },
  concerns: {
    kickerKey: 'clinics.dermatology.concerns.kicker',
    headlineKey: 'clinics.dermatology.concerns.headline',
    subtitleKey: 'clinics.dermatology.concerns.subtitle',
    commonLabelKey: 'clinics.dermatology.concerns.commonLabel',
    explainLabelKey: 'clinics.dermatology.concerns.explainLabel',
    lookAtLabelKey: 'clinics.dermatology.concerns.lookAtLabel',
    softCtaPromptKey: 'clinics.dermatology.concerns.softCtaPrompt',
    softCtaButtonKey: 'clinics.dermatology.concerns.softCtaButton',
    items: (['forehead', 'cheeks', 'chin', 'scalp', 'eyes'] as const).map((id) => ({
      id,
      labelKey: `clinics.dermatology.concerns.items.${id}.label`,
      titleKey: `clinics.dermatology.concerns.items.${id}.title`,
      concernsKey: `clinics.dermatology.concerns.items.${id}.concerns`,
      explanationKey: `clinics.dermatology.concerns.items.${id}.explanation`,
      lookAtKeys: [0, 1, 2].map(
        (idx) => `clinics.dermatology.concerns.items.${id}.lookAt.${idx}`
      ),
    })),
  },
  treatments: {
    kickerKey: 'clinics.dermatology.treatments.kicker',
    headlineKey: 'clinics.dermatology.treatments.headline',
    subtitleKey: 'clinics.dermatology.treatments.subtitle',
    medicalTabKey: 'clinics.dermatology.treatments.tabs.medical',
    aestheticTabKey: 'clinics.dermatology.treatments.tabs.aesthetic',
    whatItIsLabelKey: 'clinics.dermatology.treatments.whatItIsLabel',
    whoItSuitsLabelKey: 'clinics.dermatology.treatments.whoItSuitsLabel',
    considerLabelKey: 'clinics.dermatology.treatments.considerLabel',
    quoteLineKey: 'clinics.dermatology.treatments.quoteLine',
    quoteCtaKey: 'clinics.dermatology.treatments.quoteCta',
    medical: [0, 1, 2, 3, 4, 5, 6].map((idx) => ({
      id: `medical-${idx}`,
      index: `0${idx + 1}`,
      titleKey: `clinics.dermatology.treatments.medical.${idx}.title`,
      shortLabelKey: `clinics.dermatology.treatments.medical.${idx}.shortLabel`,
      whatItIsKey: `clinics.dermatology.treatments.medical.${idx}.whatItIs`,
      whoItSuitsKey: `clinics.dermatology.treatments.medical.${idx}.whoItSuits`,
      considerKey: `clinics.dermatology.treatments.medical.${idx}.consider`,
    })),
    aesthetic: [0, 1, 2, 3, 4, 5].map((idx) => ({
      id: `aesthetic-${idx}`,
      index: `0${idx + 1}`,
      titleKey: `clinics.dermatology.treatments.aesthetic.${idx}.title`,
      shortLabelKey: `clinics.dermatology.treatments.aesthetic.${idx}.shortLabel`,
      whatItIsKey: `clinics.dermatology.treatments.aesthetic.${idx}.whatItIs`,
      whoItSuitsKey: `clinics.dermatology.treatments.aesthetic.${idx}.whoItSuits`,
      considerKey: `clinics.dermatology.treatments.aesthetic.${idx}.consider`,
    })),
  },
  skincare: {
    kickerKey: 'clinics.dermatology.skincare.kicker',
    headlineKey: 'clinics.dermatology.skincare.headline',
    subtitleKey: 'clinics.dermatology.skincare.subtitle',
    guideTitleKey: 'clinics.dermatology.skincare.guideTitle',
    guideDisclaimerKey: 'clinics.dermatology.skincare.guideDisclaimer',
    types: (['dry', 'oily', 'combination', 'sensitive'] as const).map((id) => ({
      id,
      labelKey: `clinics.dermatology.skincare.types.${id}.label`,
      summaryKey: `clinics.dermatology.skincare.types.${id}.summary`,
    })),
    routineTitleKey: 'clinics.dermatology.skincare.routineTitle',
    amTabKey: 'clinics.dermatology.skincare.amTab',
    pmTabKey: 'clinics.dermatology.skincare.pmTab',
    routineFootnoteKey: 'clinics.dermatology.skincare.routineFootnote',
    amSteps: [0, 1, 2].map((idx) => ({
      stepKey: `clinics.dermatology.skincare.amSteps.${idx}.step`,
      titleKey: `clinics.dermatology.skincare.amSteps.${idx}.title`,
      noteKey: `clinics.dermatology.skincare.amSteps.${idx}.note`,
    })),
    pmSteps: [0, 1, 2].map((idx) => ({
      stepKey: `clinics.dermatology.skincare.pmSteps.${idx}.step`,
      titleKey: `clinics.dermatology.skincare.pmSteps.${idx}.title`,
      noteKey: `clinics.dermatology.skincare.pmSteps.${idx}.note`,
    })),
  },
  whenToSeeDoctor: {
    kickerKey: 'clinics.dermatology.whenToSeeDoctor.kicker',
    headlineKey: 'clinics.dermatology.whenToSeeDoctor.headline',
    subtitleKey: 'clinics.dermatology.whenToSeeDoctor.subtitle',
    points: [0, 1, 2].map((idx) => ({
      index: `0${idx + 1}`,
      titleKey: `clinics.dermatology.whenToSeeDoctor.points.${idx}.title`,
      bodyKey: `clinics.dermatology.whenToSeeDoctor.points.${idx}.body`,
    })),
    callCtaKey: 'clinics.dermatology.whenToSeeDoctor.callCta',
    whatsappCtaKey: 'clinics.dermatology.whenToSeeDoctor.whatsappCta',
    disclaimerKey: 'clinics.dermatology.whenToSeeDoctor.disclaimer',
    sunSmartTitleKey: 'clinics.dermatology.whenToSeeDoctor.sunSmartTitle',
    sunSmartKeys: [0, 1, 2].map(
      (idx) => `clinics.dermatology.whenToSeeDoctor.sunSmart.${idx}`
    ),
  },
};
