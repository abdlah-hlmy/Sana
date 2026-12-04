import type { ClinicPageConfig } from './types';

export interface DentistryConcernItem {
  id: 'cavity' | 'chipped' | 'sensitivity' | 'stains' | 'gaps' | 'lost-filling';
  labelKey: string;
  titleKey: string;
  descriptionKey: string;
  lookAtTitleKey: string;
  lookAtKeys: string[];
}

export interface DentistryTreatmentItem {
  id:
    | 'checkup'
    | 'fillings'
    | 'root-canal'
    | 'crowns-bridges'
    | 'fractured'
    | 'gum-care'
    | 'preventive'
    | 'extractions';
  index: string;
  titleKey: string;
  subtitleKey: string;
  whatItIsKey: string;
  whoItSuitsKey: string;
  considerKey: string;
  quoteNoteKey: string;
}

export interface DentistryShadeStep {
  id: string;
  code: string;
  labelKey: string;
  collarHex: string;
  bodyHex: string;
  edgeHex: string;
  swatchHex: string;
}

export interface DentistryCosmeticItem {
  id: 'whitening' | 'veneers' | 'bonding' | 'smile-design' | 'gum-contouring';
  titleKey: string;
  summaryKey: string;
  goodToKnowTitleKey: string;
  goodToKnowKeys: string[];
}

export interface DentistryClinicExtraConfig {
  journeyBranches: {
    cavityLabelKey: string;
    chippedLabelKey: string;
    beforeLabelKey: string;
    afterLabelKey: string;
    cavityStages: {
      id: string;
      index: string;
      titleKey: string;
      captionKey: string;
    }[];
    chippedStages: {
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
    softCtaPromptKey: string;
    softCtaButtonKey: string;
    items: DentistryConcernItem[];
  };
  treatments: {
    kickerKey: string;
    headlineKey: string;
    subtitleKey: string;
    whatItIsLabelKey: string;
    whoItSuitsLabelKey: string;
    considerLabelKey: string;
    quoteCtaKey: string;
    items: DentistryTreatmentItem[];
  };
  cosmetic: {
    kickerKey: string;
    headlineKey: string;
    subtitleKey: string;
    shadeGuide: {
      titleKey: string;
      subtitleKey: string;
      disclaimerKey: string;
      sliderAriaKey: string;
      steps: DentistryShadeStep[];
    };
    treatmentsTitleKey: string;
    items: DentistryCosmeticItem[];
  };
  urgent: {
    kickerKey: string;
    headlineKey: string;
    subtitleKey: string;
    tips: {
      index: string;
      titleKey: string;
      bodyKey: string;
    }[];
    callCtaKey: string;
    whatsappCtaKey: string;
    disclaimerKey: string;
  };
}

export const dentistryClinicConfig: ClinicPageConfig = {
  slug: 'dentistry',
  departmentId: 'dental',
  accent: '#2BB8C9',
  accentSoft: '#E1F6F8',
  accentDeepText: '#117A88',
  subNav: [
    { id: 'overview', labelKey: 'clinics.dentistry.subNav.overview' },
    { id: 'journey', labelKey: 'clinics.dentistry.subNav.journey' },
    { id: 'treatments', labelKey: 'clinics.dentistry.subNav.treatments' },
    { id: 'cosmetic', labelKey: 'clinics.dentistry.subNav.cosmetic' },
    { id: 'results', labelKey: 'clinics.dentistry.subNav.results' },
    { id: 'faq', labelKey: 'clinics.dentistry.subNav.faq' },
    { id: 'book', labelKey: 'clinics.dentistry.subNav.book' },
  ],
  seo: {
    titleKey: 'clinics.dentistry.seo.title',
    descriptionKey: 'clinics.dentistry.seo.description',
  },
  hero: {
    kickerKey: 'clinics.dentistry.hero.kicker',
    headlineKey: 'clinics.dentistry.hero.headline',
    subheadlineKey: 'clinics.dentistry.hero.subheadline',
    primaryCtaKey: 'clinics.dentistry.hero.primaryCta',
    whatsappCtaKey: 'clinics.dentistry.hero.whatsappCta',
    trustChipsKeys: [
      'clinics.dentistry.hero.chips.0',
      'clinics.dentistry.hero.chips.1',
      'clinics.dentistry.hero.chips.2',
    ],
    scrollCueKey: 'clinics.dentistry.hero.scrollCue',
  },
  journey: {
    kickerKey: 'clinics.dentistry.journey.kicker',
    headlineKey: 'clinics.dentistry.journey.headline',
    subtitleKey: 'clinics.dentistry.journey.subtitle',
    stages: [
      {
        id: 'checkup',
        index: '01',
        titleKey: 'clinics.dentistry.journey.cavity.stages.0.title',
        captionKey: 'clinics.dentistry.journey.cavity.stages.0.caption',
      },
      {
        id: 'finding',
        index: '02',
        titleKey: 'clinics.dentistry.journey.cavity.stages.1.title',
        captionKey: 'clinics.dentistry.journey.cavity.stages.1.caption',
      },
      {
        id: 'cleaning',
        index: '03',
        titleKey: 'clinics.dentistry.journey.cavity.stages.2.title',
        captionKey: 'clinics.dentistry.journey.cavity.stages.2.caption',
      },
      {
        id: 'restoration',
        index: '04',
        titleKey: 'clinics.dentistry.journey.cavity.stages.3.title',
        captionKey: 'clinics.dentistry.journey.cavity.stages.3.caption',
      },
      {
        id: 'final',
        index: '05',
        titleKey: 'clinics.dentistry.journey.cavity.stages.4.title',
        captionKey: 'clinics.dentistry.journey.cavity.stages.4.caption',
      },
    ],
  },
  suitability: {
    kickerKey: 'clinics.dentistry.concerns.kicker',
    headlineKey: 'clinics.dentistry.concerns.headline',
    subtitleKey: 'clinics.dentistry.concerns.subtitle',
    items: [],
    softCtaPromptKey: 'clinics.dentistry.concerns.softCtaPrompt',
    softCtaButtonKey: 'clinics.dentistry.concerns.softCtaButton',
  },
  types: {
    kickerKey: 'clinics.dentistry.treatments.kicker',
    headlineKey: 'clinics.dentistry.treatments.headline',
    subtitleKey: 'clinics.dentistry.treatments.subtitle',
    suitsLabelKey: 'clinics.dentistry.treatments.whoItSuitsLabel',
    prosLabelKey: 'clinics.dentistry.treatments.whatItIsLabel',
    considerLabelKey: 'clinics.dentistry.treatments.considerLabel',
    quoteLineKey: 'clinics.dentistry.treatments.items.0.quoteNote',
    quoteCtaKey: 'clinics.dentistry.treatments.quoteCta',
    items: [],
  },
  steps: {
    kickerKey: 'clinics.dentistry.steps.kicker',
    headlineKey: 'clinics.dentistry.steps.headline',
    subtitleKey: 'clinics.dentistry.steps.subtitle',
    items: [
      {
        index: '01',
        titleKey: 'clinics.dentistry.steps.items.0.title',
        durationKey: 'clinics.dentistry.steps.items.0.duration',
        descriptionKey: 'clinics.dentistry.steps.items.0.description',
      },
      {
        index: '02',
        titleKey: 'clinics.dentistry.steps.items.1.title',
        durationKey: 'clinics.dentistry.steps.items.1.duration',
        descriptionKey: 'clinics.dentistry.steps.items.1.description',
      },
      {
        index: '03',
        titleKey: 'clinics.dentistry.steps.items.2.title',
        durationKey: 'clinics.dentistry.steps.items.2.duration',
        descriptionKey: 'clinics.dentistry.steps.items.2.description',
      },
      {
        index: '04',
        titleKey: 'clinics.dentistry.steps.items.3.title',
        durationKey: 'clinics.dentistry.steps.items.3.duration',
        descriptionKey: 'clinics.dentistry.steps.items.3.description',
      },
      {
        index: '05',
        titleKey: 'clinics.dentistry.steps.items.4.title',
        durationKey: 'clinics.dentistry.steps.items.4.duration',
        descriptionKey: 'clinics.dentistry.steps.items.4.description',
      },
    ],
  },
  results: {
    kickerKey: 'clinics.dentistry.results.kicker',
    headlineKey: 'clinics.dentistry.results.headline',
    subtitleKey: 'clinics.dentistry.results.subtitle',
    placeholderNoticeKey: 'clinics.dentistry.results.placeholderNotice',
    disclaimerKey: 'clinics.dentistry.results.disclaimer',
    sliderInstructionKey: 'clinics.dentistry.results.sliderInstruction',
    cases: [
      {
        id: 'filling-case',
        labelKey: 'clinics.dentistry.results.cases.0.label',
        captionKey: 'clinics.dentistry.results.cases.0.caption',
        beforeLabelKey: 'clinics.dentistry.results.beforeLabel',
        afterLabelKey: 'clinics.dentistry.results.afterLabel',
        variant: 'filling',
      },
      {
        id: 'bonding-case',
        labelKey: 'clinics.dentistry.results.cases.1.label',
        captionKey: 'clinics.dentistry.results.cases.1.caption',
        beforeLabelKey: 'clinics.dentistry.results.beforeLabel',
        afterLabelKey: 'clinics.dentistry.results.afterLabel',
        variant: 'bonding',
      },
      {
        id: 'whitening-case',
        labelKey: 'clinics.dentistry.results.cases.2.label',
        captionKey: 'clinics.dentistry.results.cases.2.caption',
        beforeLabelKey: 'clinics.dentistry.results.beforeLabel',
        afterLabelKey: 'clinics.dentistry.results.afterLabel',
        variant: 'whitening',
      },
    ],
  },
  doctor: {
    kickerKey: 'clinics.dentistry.doctor.kicker',
    headlineKey: 'clinics.dentistry.doctor.headline',
    placeholderTagKey: 'clinics.dentistry.doctor.placeholderTag',
    avatarSrc: '/images/doctor-dentistry.jpg',
    nameKey: 'clinics.dentistry.doctor.name',
    roleKey: 'clinics.dentistry.doctor.role',
    quoteKey: 'clinics.dentistry.doctor.quote',
    bioKey: 'clinics.dentistry.doctor.bio',
    credentialsTitleKey: 'clinics.dentistry.doctor.credentialsTitle',
    credentialsKeys: [
      'clinics.dentistry.doctor.credentials.0',
      'clinics.dentistry.doctor.credentials.1',
      'clinics.dentistry.doctor.credentials.2',
    ],
    ctaKey: 'clinics.dentistry.doctor.cta',
  },
  faq: {
    kickerKey: 'clinics.dentistry.faq.kicker',
    headlineKey: 'clinics.dentistry.faq.headline',
    subtitleKey: 'clinics.dentistry.faq.subtitle',
    items: [
      {
        id: '0',
        questionKey: 'clinics.dentistry.faq.items.0.question',
        answerKey: 'clinics.dentistry.faq.items.0.answer',
      },
      {
        id: '1',
        questionKey: 'clinics.dentistry.faq.items.1.question',
        answerKey: 'clinics.dentistry.faq.items.1.answer',
      },
      {
        id: '2',
        questionKey: 'clinics.dentistry.faq.items.2.question',
        answerKey: 'clinics.dentistry.faq.items.2.answer',
      },
      {
        id: '3',
        questionKey: 'clinics.dentistry.faq.items.3.question',
        answerKey: 'clinics.dentistry.faq.items.3.answer',
      },
      {
        id: '4',
        questionKey: 'clinics.dentistry.faq.items.4.question',
        answerKey: 'clinics.dentistry.faq.items.4.answer',
      },
      {
        id: '5',
        questionKey: 'clinics.dentistry.faq.items.5.question',
        answerKey: 'clinics.dentistry.faq.items.5.answer',
      },
      {
        id: '6',
        questionKey: 'clinics.dentistry.faq.items.6.question',
        answerKey: 'clinics.dentistry.faq.items.6.answer',
      },
      {
        id: '7',
        questionKey: 'clinics.dentistry.faq.items.7.question',
        answerKey: 'clinics.dentistry.faq.items.7.answer',
      },
    ],
  },
  booking: {
    kickerKey: 'clinics.dentistry.booking.kicker',
    headlineKey: 'clinics.dentistry.booking.headline',
    subheadlineKey: 'clinics.dentistry.booking.subheadline',
    formTitleKey: 'clinics.dentistry.booking.formTitle',
    nameLabelKey: 'clinics.dentistry.booking.nameLabel',
    namePlaceholderKey: 'clinics.dentistry.booking.namePlaceholder',
    phoneLabelKey: 'clinics.dentistry.booking.phoneLabel',
    phonePlaceholderKey: 'clinics.dentistry.booking.phonePlaceholder',
    reasonLabelKey: 'clinics.dentistry.booking.reasonLabel',
    reasons: [
      { id: 'checkup', labelKey: 'clinics.dentistry.booking.reasons.checkup' },
      { id: 'filling', labelKey: 'clinics.dentistry.booking.reasons.filling' },
      { id: 'chipped', labelKey: 'clinics.dentistry.booking.reasons.chipped' },
      { id: 'cosmetic', labelKey: 'clinics.dentistry.booking.reasons.cosmetic' },
      { id: 'sensitivity', labelKey: 'clinics.dentistry.booking.reasons.sensitivity' },
      { id: 'other', labelKey: 'clinics.dentistry.booking.reasons.other' },
    ],
    timeLabelKey: 'clinics.dentistry.booking.timeLabel',
    times: [
      { id: 'morning', labelKey: 'clinics.dentistry.booking.times.morning' },
      { id: 'afternoon', labelKey: 'clinics.dentistry.booking.times.afternoon' },
      { id: 'evening', labelKey: 'clinics.dentistry.booking.times.evening' },
    ],
    submitKey: 'clinics.dentistry.booking.submit',
    whatsappKey: 'clinics.dentistry.booking.whatsapp',
    nameErrorKey: 'clinics.dentistry.booking.nameError',
    phoneErrorKey: 'clinics.dentistry.booking.phoneError',
    successTitleKey: 'clinics.dentistry.booking.successTitle',
    successBodyKey: 'clinics.dentistry.booking.successBody',
    resetKey: 'clinics.dentistry.booking.reset',
  },
  explore: {
    kickerKey: 'clinics.dentistry.explore.kicker',
    headlineKey: 'clinics.dentistry.explore.headline',
    subtitleKey: 'clinics.dentistry.explore.subtitle',
    viewClinicKey: 'clinics.dentistry.explore.viewClinic',
    relatedSlugs: ['braces', 'implants', 'dermatology'],
  },
};

export const dentistryExtraConfig: DentistryClinicExtraConfig = {
  journeyBranches: {
    cavityLabelKey: 'clinics.dentistry.journey.branches.cavity',
    chippedLabelKey: 'clinics.dentistry.journey.branches.chipped',
    beforeLabelKey: 'clinics.dentistry.journey.beforeLabel',
    afterLabelKey: 'clinics.dentistry.journey.afterLabel',
    cavityStages: [
      {
        id: 'checkup',
        index: '01',
        titleKey: 'clinics.dentistry.journey.cavity.stages.0.title',
        captionKey: 'clinics.dentistry.journey.cavity.stages.0.caption',
      },
      {
        id: 'finding',
        index: '02',
        titleKey: 'clinics.dentistry.journey.cavity.stages.1.title',
        captionKey: 'clinics.dentistry.journey.cavity.stages.1.caption',
      },
      {
        id: 'cleaning',
        index: '03',
        titleKey: 'clinics.dentistry.journey.cavity.stages.2.title',
        captionKey: 'clinics.dentistry.journey.cavity.stages.2.caption',
      },
      {
        id: 'restoration',
        index: '04',
        titleKey: 'clinics.dentistry.journey.cavity.stages.3.title',
        captionKey: 'clinics.dentistry.journey.cavity.stages.3.caption',
      },
      {
        id: 'final',
        index: '05',
        titleKey: 'clinics.dentistry.journey.cavity.stages.4.title',
        captionKey: 'clinics.dentistry.journey.cavity.stages.4.caption',
      },
    ],
    chippedStages: [
      {
        id: 'checkup',
        index: '01',
        titleKey: 'clinics.dentistry.journey.chipped.stages.0.title',
        captionKey: 'clinics.dentistry.journey.chipped.stages.0.caption',
      },
      {
        id: 'finding',
        index: '02',
        titleKey: 'clinics.dentistry.journey.chipped.stages.1.title',
        captionKey: 'clinics.dentistry.journey.chipped.stages.1.caption',
      },
      {
        id: 'prep',
        index: '03',
        titleKey: 'clinics.dentistry.journey.chipped.stages.2.title',
        captionKey: 'clinics.dentistry.journey.chipped.stages.2.caption',
      },
      {
        id: 'bonding',
        index: '04',
        titleKey: 'clinics.dentistry.journey.chipped.stages.3.title',
        captionKey: 'clinics.dentistry.journey.chipped.stages.3.caption',
      },
      {
        id: 'final',
        index: '05',
        titleKey: 'clinics.dentistry.journey.chipped.stages.4.title',
        captionKey: 'clinics.dentistry.journey.chipped.stages.4.caption',
      },
    ],
  },
  concerns: {
    kickerKey: 'clinics.dentistry.concerns.kicker',
    headlineKey: 'clinics.dentistry.concerns.headline',
    subtitleKey: 'clinics.dentistry.concerns.subtitle',
    softCtaPromptKey: 'clinics.dentistry.concerns.softCtaPrompt',
    softCtaButtonKey: 'clinics.dentistry.concerns.softCtaButton',
    items: [
      {
        id: 'chipped',
        labelKey: 'clinics.dentistry.concerns.items.chipped.label',
        titleKey: 'clinics.dentistry.concerns.items.chipped.title',
        descriptionKey: 'clinics.dentistry.concerns.items.chipped.description',
        lookAtTitleKey: 'clinics.dentistry.concerns.lookAtTitle',
        lookAtKeys: [
          'clinics.dentistry.concerns.items.chipped.lookAt.0',
          'clinics.dentistry.concerns.items.chipped.lookAt.1',
          'clinics.dentistry.concerns.items.chipped.lookAt.2',
        ],
      },
      {
        id: 'cavity',
        labelKey: 'clinics.dentistry.concerns.items.cavity.label',
        titleKey: 'clinics.dentistry.concerns.items.cavity.title',
        descriptionKey: 'clinics.dentistry.concerns.items.cavity.description',
        lookAtTitleKey: 'clinics.dentistry.concerns.lookAtTitle',
        lookAtKeys: [
          'clinics.dentistry.concerns.items.cavity.lookAt.0',
          'clinics.dentistry.concerns.items.cavity.lookAt.1',
          'clinics.dentistry.concerns.items.cavity.lookAt.2',
        ],
      },
      {
        id: 'sensitivity',
        labelKey: 'clinics.dentistry.concerns.items.sensitivity.label',
        titleKey: 'clinics.dentistry.concerns.items.sensitivity.title',
        descriptionKey: 'clinics.dentistry.concerns.items.sensitivity.description',
        lookAtTitleKey: 'clinics.dentistry.concerns.lookAtTitle',
        lookAtKeys: [
          'clinics.dentistry.concerns.items.sensitivity.lookAt.0',
          'clinics.dentistry.concerns.items.sensitivity.lookAt.1',
          'clinics.dentistry.concerns.items.sensitivity.lookAt.2',
        ],
      },
      {
        id: 'stains',
        labelKey: 'clinics.dentistry.concerns.items.stains.label',
        titleKey: 'clinics.dentistry.concerns.items.stains.title',
        descriptionKey: 'clinics.dentistry.concerns.items.stains.description',
        lookAtTitleKey: 'clinics.dentistry.concerns.lookAtTitle',
        lookAtKeys: [
          'clinics.dentistry.concerns.items.stains.lookAt.0',
          'clinics.dentistry.concerns.items.stains.lookAt.1',
          'clinics.dentistry.concerns.items.stains.lookAt.2',
        ],
      },
      {
        id: 'gaps',
        labelKey: 'clinics.dentistry.concerns.items.gaps.label',
        titleKey: 'clinics.dentistry.concerns.items.gaps.title',
        descriptionKey: 'clinics.dentistry.concerns.items.gaps.description',
        lookAtTitleKey: 'clinics.dentistry.concerns.lookAtTitle',
        lookAtKeys: [
          'clinics.dentistry.concerns.items.gaps.lookAt.0',
          'clinics.dentistry.concerns.items.gaps.lookAt.1',
          'clinics.dentistry.concerns.items.gaps.lookAt.2',
        ],
      },
      {
        id: 'lost-filling',
        labelKey: 'clinics.dentistry.concerns.items.lostFilling.label',
        titleKey: 'clinics.dentistry.concerns.items.lostFilling.title',
        descriptionKey: 'clinics.dentistry.concerns.items.lostFilling.description',
        lookAtTitleKey: 'clinics.dentistry.concerns.lookAtTitle',
        lookAtKeys: [
          'clinics.dentistry.concerns.items.lostFilling.lookAt.0',
          'clinics.dentistry.concerns.items.lostFilling.lookAt.1',
          'clinics.dentistry.concerns.items.lostFilling.lookAt.2',
        ],
      },
    ],
  },
  treatments: {
    kickerKey: 'clinics.dentistry.treatments.kicker',
    headlineKey: 'clinics.dentistry.treatments.headline',
    subtitleKey: 'clinics.dentistry.treatments.subtitle',
    whatItIsLabelKey: 'clinics.dentistry.treatments.whatItIsLabel',
    whoItSuitsLabelKey: 'clinics.dentistry.treatments.whoItSuitsLabel',
    considerLabelKey: 'clinics.dentistry.treatments.considerLabel',
    quoteCtaKey: 'clinics.dentistry.treatments.quoteCta',
    items: [
      {
        id: 'checkup',
        index: '01',
        titleKey: 'clinics.dentistry.treatments.items.0.title',
        subtitleKey: 'clinics.dentistry.treatments.items.0.subtitle',
        whatItIsKey: 'clinics.dentistry.treatments.items.0.whatItIs',
        whoItSuitsKey: 'clinics.dentistry.treatments.items.0.whoItSuits',
        considerKey: 'clinics.dentistry.treatments.items.0.consider',
        quoteNoteKey: 'clinics.dentistry.treatments.items.0.quoteNote',
      },
      {
        id: 'fillings',
        index: '02',
        titleKey: 'clinics.dentistry.treatments.items.1.title',
        subtitleKey: 'clinics.dentistry.treatments.items.1.subtitle',
        whatItIsKey: 'clinics.dentistry.treatments.items.1.whatItIs',
        whoItSuitsKey: 'clinics.dentistry.treatments.items.1.whoItSuits',
        considerKey: 'clinics.dentistry.treatments.items.1.consider',
        quoteNoteKey: 'clinics.dentistry.treatments.items.1.quoteNote',
      },
      {
        id: 'root-canal',
        index: '03',
        titleKey: 'clinics.dentistry.treatments.items.2.title',
        subtitleKey: 'clinics.dentistry.treatments.items.2.subtitle',
        whatItIsKey: 'clinics.dentistry.treatments.items.2.whatItIs',
        whoItSuitsKey: 'clinics.dentistry.treatments.items.2.whoItSuits',
        considerKey: 'clinics.dentistry.treatments.items.2.consider',
        quoteNoteKey: 'clinics.dentistry.treatments.items.2.quoteNote',
      },
      {
        id: 'crowns-bridges',
        index: '04',
        titleKey: 'clinics.dentistry.treatments.items.3.title',
        subtitleKey: 'clinics.dentistry.treatments.items.3.subtitle',
        whatItIsKey: 'clinics.dentistry.treatments.items.3.whatItIs',
        whoItSuitsKey: 'clinics.dentistry.treatments.items.3.whoItSuits',
        considerKey: 'clinics.dentistry.treatments.items.3.consider',
        quoteNoteKey: 'clinics.dentistry.treatments.items.3.quoteNote',
      },
      {
        id: 'fractured',
        index: '05',
        titleKey: 'clinics.dentistry.treatments.items.4.title',
        subtitleKey: 'clinics.dentistry.treatments.items.4.subtitle',
        whatItIsKey: 'clinics.dentistry.treatments.items.4.whatItIs',
        whoItSuitsKey: 'clinics.dentistry.treatments.items.4.whoItSuits',
        considerKey: 'clinics.dentistry.treatments.items.4.consider',
        quoteNoteKey: 'clinics.dentistry.treatments.items.4.quoteNote',
      },
      {
        id: 'gum-care',
        index: '06',
        titleKey: 'clinics.dentistry.treatments.items.5.title',
        subtitleKey: 'clinics.dentistry.treatments.items.5.subtitle',
        whatItIsKey: 'clinics.dentistry.treatments.items.5.whatItIs',
        whoItSuitsKey: 'clinics.dentistry.treatments.items.5.whoItSuits',
        considerKey: 'clinics.dentistry.treatments.items.5.consider',
        quoteNoteKey: 'clinics.dentistry.treatments.items.5.quoteNote',
      },
      {
        id: 'preventive',
        index: '07',
        titleKey: 'clinics.dentistry.treatments.items.6.title',
        subtitleKey: 'clinics.dentistry.treatments.items.6.subtitle',
        whatItIsKey: 'clinics.dentistry.treatments.items.6.whatItIs',
        whoItSuitsKey: 'clinics.dentistry.treatments.items.6.whoItSuits',
        considerKey: 'clinics.dentistry.treatments.items.6.consider',
        quoteNoteKey: 'clinics.dentistry.treatments.items.6.quoteNote',
      },
      {
        id: 'extractions',
        index: '08',
        titleKey: 'clinics.dentistry.treatments.items.7.title',
        subtitleKey: 'clinics.dentistry.treatments.items.7.subtitle',
        whatItIsKey: 'clinics.dentistry.treatments.items.7.whatItIs',
        whoItSuitsKey: 'clinics.dentistry.treatments.items.7.whoItSuits',
        considerKey: 'clinics.dentistry.treatments.items.7.consider',
        quoteNoteKey: 'clinics.dentistry.treatments.items.7.quoteNote',
      },
    ],
  },
  cosmetic: {
    kickerKey: 'clinics.dentistry.cosmetic.kicker',
    headlineKey: 'clinics.dentistry.cosmetic.headline',
    subtitleKey: 'clinics.dentistry.cosmetic.subtitle',
    shadeGuide: {
      titleKey: 'clinics.dentistry.cosmetic.shadeGuide.title',
      subtitleKey: 'clinics.dentistry.cosmetic.shadeGuide.subtitle',
      disclaimerKey: 'clinics.dentistry.cosmetic.shadeGuide.disclaimer',
      sliderAriaKey: 'clinics.dentistry.cosmetic.shadeGuide.sliderAria',
      steps: [
        {
          id: 'shade-0',
          code: 'S1',
          labelKey: 'clinics.dentistry.cosmetic.shadeGuide.steps.0',
          collarHex: '#CBB68E',
          bodyHex: '#E1D2B1',
          edgeHex: '#CFC09F',
          swatchHex: '#DDD0B0',
        },
        {
          id: 'shade-1',
          code: 'S2',
          labelKey: 'clinics.dentistry.cosmetic.shadeGuide.steps.1',
          collarHex: '#D5C39F',
          bodyHex: '#EAE0C8',
          edgeHex: '#D9CEB5',
          swatchHex: '#E7DDC4',
        },
        {
          id: 'shade-2',
          code: 'S3',
          labelKey: 'clinics.dentistry.cosmetic.shadeGuide.steps.2',
          collarHex: '#DFD2B6',
          bodyHex: '#F1EADA',
          edgeHex: '#E3DCCB',
          swatchHex: '#EFE8D7',
        },
        {
          id: 'shade-3',
          code: 'S4',
          labelKey: 'clinics.dentistry.cosmetic.shadeGuide.steps.3',
          collarHex: '#E6DEC9',
          bodyHex: '#F5F1E5',
          edgeHex: '#E8E6DC',
          swatchHex: '#F4F0E4',
        },
        {
          id: 'shade-4',
          code: 'S5',
          labelKey: 'clinics.dentistry.cosmetic.shadeGuide.steps.4',
          collarHex: '#ECE8DA',
          bodyHex: '#F8F6EF',
          edgeHex: '#ECEEEB',
          swatchHex: '#F8F6EE',
        },
        {
          id: 'shade-5',
          code: 'S6',
          labelKey: 'clinics.dentistry.cosmetic.shadeGuide.steps.5',
          collarHex: '#F1EFE7',
          bodyHex: '#FCFBF7',
          edgeHex: '#EFF3F4',
          swatchHex: '#FCFBF7',
        },
      ],
    },
    treatmentsTitleKey: 'clinics.dentistry.cosmetic.treatmentsTitle',
    items: [
      {
        id: 'whitening',
        titleKey: 'clinics.dentistry.cosmetic.items.whitening.title',
        summaryKey: 'clinics.dentistry.cosmetic.items.whitening.summary',
        goodToKnowTitleKey: 'clinics.dentistry.cosmetic.goodToKnowTitle',
        goodToKnowKeys: [
          'clinics.dentistry.cosmetic.items.whitening.notes.0',
          'clinics.dentistry.cosmetic.items.whitening.notes.1',
        ],
      },
      {
        id: 'veneers',
        titleKey: 'clinics.dentistry.cosmetic.items.veneers.title',
        summaryKey: 'clinics.dentistry.cosmetic.items.veneers.summary',
        goodToKnowTitleKey: 'clinics.dentistry.cosmetic.goodToKnowTitle',
        goodToKnowKeys: [
          'clinics.dentistry.cosmetic.items.veneers.notes.0',
          'clinics.dentistry.cosmetic.items.veneers.notes.1',
        ],
      },
      {
        id: 'bonding',
        titleKey: 'clinics.dentistry.cosmetic.items.bonding.title',
        summaryKey: 'clinics.dentistry.cosmetic.items.bonding.summary',
        goodToKnowTitleKey: 'clinics.dentistry.cosmetic.goodToKnowTitle',
        goodToKnowKeys: [
          'clinics.dentistry.cosmetic.items.bonding.notes.0',
          'clinics.dentistry.cosmetic.items.bonding.notes.1',
        ],
      },
      {
        id: 'smile-design',
        titleKey: 'clinics.dentistry.cosmetic.items.smileDesign.title',
        summaryKey: 'clinics.dentistry.cosmetic.items.smileDesign.summary',
        goodToKnowTitleKey: 'clinics.dentistry.cosmetic.goodToKnowTitle',
        goodToKnowKeys: [
          'clinics.dentistry.cosmetic.items.smileDesign.notes.0',
          'clinics.dentistry.cosmetic.items.smileDesign.notes.1',
        ],
      },
      {
        id: 'gum-contouring',
        titleKey: 'clinics.dentistry.cosmetic.items.gumContouring.title',
        summaryKey: 'clinics.dentistry.cosmetic.items.gumContouring.summary',
        goodToKnowTitleKey: 'clinics.dentistry.cosmetic.goodToKnowTitle',
        goodToKnowKeys: [
          'clinics.dentistry.cosmetic.items.gumContouring.notes.0',
          'clinics.dentistry.cosmetic.items.gumContouring.notes.1',
        ],
      },
    ],
  },
  urgent: {
    kickerKey: 'clinics.dentistry.urgent.kicker',
    headlineKey: 'clinics.dentistry.urgent.headline',
    subtitleKey: 'clinics.dentistry.urgent.subtitle',
    tips: [
      {
        index: '01',
        titleKey: 'clinics.dentistry.urgent.tips.0.title',
        bodyKey: 'clinics.dentistry.urgent.tips.0.body',
      },
      {
        index: '02',
        titleKey: 'clinics.dentistry.urgent.tips.1.title',
        bodyKey: 'clinics.dentistry.urgent.tips.1.body',
      },
      {
        index: '03',
        titleKey: 'clinics.dentistry.urgent.tips.2.title',
        bodyKey: 'clinics.dentistry.urgent.tips.2.body',
      },
    ],
    callCtaKey: 'clinics.dentistry.urgent.callCta',
    whatsappCtaKey: 'clinics.dentistry.urgent.whatsappCta',
    disclaimerKey: 'clinics.dentistry.urgent.disclaimer',
  },
};
