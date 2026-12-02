import type { ClinicPageConfig } from './types';

export interface ImplantJourneyVariantStage {
  id: string;
  index: string;
  titleKey: string;
  captionKey: string;
}

export interface ImplantsWizardOption {
  id: string;
  labelKey: string;
}

export interface ImplantsClinicExtraConfig {
  journeyVariants: {
    beforeLabelKey: string;
    afterLabelKey: string;
    variants: {
      id: 'single' | 'bridge' | 'arch';
      labelKey: string;
      stages: ImplantJourneyVariantStage[];
    }[];
  };
  wizard: {
    kickerKey: string;
    headlineKey: string;
    subtitleKey: string;
    backKey: string;
    nextKey: string;
    seeSummaryKey: string;
    editKey: string;
    stepLabelKey: string;
    step1QuestionKey: string;
    step1Options: { id: 'one' | 'several' | 'most' | 'unsure'; labelKey: string; bookingReasonId: string }[];
    step2QuestionKey: string;
    step2Options: { id: 'recent' | 'while' | 'years' | 'unsure'; labelKey: string }[];
    step3QuestionKey: string;
    step3Options: { id: 'gums' | 'smoking' | 'medical' | 'grinding' | 'none'; labelKey: string }[];
    result: {
      optionsHeadingKey: string;
      lookAtHeadingKey: string;
      lookAtKeys: string[];
      medicalNoticeKey: string;
      softCtaPromptKey: string;
      softCtaButtonKey: string;
      notePrefixKey: string;
      scenarios: Record<'one' | 'several' | 'most' | 'unsure', { titleKey: string; summaryKey: string }>;
      timingNotes: Record<'recent' | 'while' | 'years' | 'unsure', string>;
      factorNotes: Record<'gums' | 'smoking' | 'medical' | 'grinding', string>;
    };
  };
  anatomy: {
    kickerKey: string;
    headlineKey: string;
    subtitleKey: string;
    materialNoteKey: string;
    parts: {
      id: 'crown' | 'abutment' | 'post';
      labelKey: string;
      bodyKey: string;
    }[];
  };
  options: {
    kickerKey: string;
    headlineKey: string;
    subtitleKey: string;
    columnsHeaderKey: string;
    columns: {
      id: 'single' | 'bridge' | 'arch' | 'denture';
      labelKey: string;
    }[];
    rows: {
      id: 'replaces' | 'suitability' | 'consider' | 'healing';
      labelKey: string;
      values: Record<'single' | 'bridge' | 'arch' | 'denture', string>;
    }[];
    prep: {
      kickerKey: string;
      headlineKey: string;
      noteKey: string;
      items: {
        id: string;
        titleKey: string;
        bodyKey: string;
      }[];
    };
  };
  roadmap: {
    kickerKey: string;
    headlineKey: string;
    subtitleKey: string;
    waitingLabelKey: string;
    milestones: {
      index: string;
      isWaiting?: boolean;
      titleKey: string;
      durationKey: string;
      descriptionKey: string;
    }[];
  };
  careBento: {
    kickerKey: string;
    headlineKey: string;
    subtitleKey: string;
    disclaimerKey: string;
    before: {
      tagKey: string;
      titleKey: string;
      itemsKeys: string[];
    };
    after: {
      tagKey: string;
      titleKey: string;
      itemsKeys: string[];
    };
    longTerm: {
      tagKey: string;
      titleKey: string;
      itemsKeys: string[];
    };
    callUs: {
      tagKey: string;
      titleKey: string;
      itemsKeys: string[];
      callCtaKey: string;
      whatsappCtaKey: string;
    };
  };
}

export const implantsClinicConfig: ClinicPageConfig = {
  slug: 'implants',
  departmentId: 'dental',
  accent: '#8DB4E2',
  accentSoft: '#EAF1FA',
  accentDeepText: '#2B5282',
  subNav: [
    { id: 'overview', labelKey: 'clinics.implants.subNav.overview' },
    { id: 'journey', labelKey: 'clinics.implants.subNav.journey' },
    { id: 'your-case', labelKey: 'clinics.implants.subNav.yourCase' },
    { id: 'anatomy', labelKey: 'clinics.implants.subNav.anatomy' },
    { id: 'options', labelKey: 'clinics.implants.subNav.options' },
    { id: 'results', labelKey: 'clinics.implants.subNav.results' },
    { id: 'faq', labelKey: 'clinics.implants.subNav.faq' },
    { id: 'book', labelKey: 'clinics.implants.subNav.book' },
  ],
  seo: {
    titleKey: 'clinics.implants.seo.title',
    descriptionKey: 'clinics.implants.seo.description',
  },
  hero: {
    kickerKey: 'clinics.implants.hero.kicker',
    headlineKey: 'clinics.implants.hero.headline',
    subheadlineKey: 'clinics.implants.hero.subheadline',
    primaryCtaKey: 'clinics.implants.hero.primaryCta',
    whatsappCtaKey: 'clinics.implants.hero.whatsappCta',
    trustChipsKeys: [
      'clinics.implants.hero.chips.0',
      'clinics.implants.hero.chips.1',
      'clinics.implants.hero.chips.2',
    ],
    scrollCueKey: 'clinics.implants.hero.scrollCue',
  },
  journey: {
    kickerKey: 'clinics.implants.journey.kicker',
    headlineKey: 'clinics.implants.journey.headline',
    subtitleKey: 'clinics.implants.journey.subtitle',
    stages: [0, 1, 2, 3, 4, 5].map((idx) => ({
      id: `single-${idx}`,
      index: `0${idx + 1}`,
      titleKey: `clinics.implants.journey.single.stages.${idx}.title`,
      captionKey: `clinics.implants.journey.single.stages.${idx}.caption`,
    })),
  },
  suitability: {
    kickerKey: 'clinics.implants.wizard.kicker',
    headlineKey: 'clinics.implants.wizard.headline',
    subtitleKey: 'clinics.implants.wizard.subtitle',
    items: [],
    softCtaPromptKey: 'clinics.implants.wizard.result.softCtaPrompt',
    softCtaButtonKey: 'clinics.implants.wizard.result.softCtaButton',
  },
  types: {
    kickerKey: 'clinics.implants.options.kicker',
    headlineKey: 'clinics.implants.options.headline',
    subtitleKey: 'clinics.implants.options.subtitle',
    suitsLabelKey: 'clinics.implants.options.rows.suitability.label',
    prosLabelKey: 'clinics.implants.options.rows.replaces.label',
    considerLabelKey: 'clinics.implants.options.rows.consider.label',
    quoteLineKey: 'clinics.implants.options.prep.note',
    quoteCtaKey: 'clinics.implants.hero.primaryCta',
    items: [],
  },
  steps: {
    kickerKey: 'clinics.implants.roadmap.kicker',
    headlineKey: 'clinics.implants.roadmap.headline',
    subtitleKey: 'clinics.implants.roadmap.subtitle',
    items: [0, 1, 2, 3, 4, 5].map((idx) => ({
      index: `0${idx + 1}`,
      titleKey: `clinics.implants.roadmap.milestones.${idx}.title`,
      durationKey: `clinics.implants.roadmap.milestones.${idx}.duration`,
      descriptionKey: `clinics.implants.roadmap.milestones.${idx}.description`,
    })),
  },
  results: {
    kickerKey: 'clinics.implants.results.kicker',
    headlineKey: 'clinics.implants.results.headline',
    subtitleKey: 'clinics.implants.results.subtitle',
    placeholderNoticeKey: 'clinics.implants.results.placeholderNotice',
    disclaimerKey: 'clinics.implants.results.disclaimer',
    sliderInstructionKey: 'clinics.implants.results.sliderInstruction',
    cases: [
      {
        id: 'implant-single',
        labelKey: 'clinics.implants.results.cases.0.label',
        captionKey: 'clinics.implants.results.cases.0.caption',
        beforeLabelKey: 'clinics.implants.results.beforeLabel',
        afterLabelKey: 'clinics.implants.results.afterLabel',
        variant: 'implant-single',
      },
      {
        id: 'implant-bridge',
        labelKey: 'clinics.implants.results.cases.1.label',
        captionKey: 'clinics.implants.results.cases.1.caption',
        beforeLabelKey: 'clinics.implants.results.beforeLabel',
        afterLabelKey: 'clinics.implants.results.afterLabel',
        variant: 'implant-bridge',
      },
      {
        id: 'implant-arch',
        labelKey: 'clinics.implants.results.cases.2.label',
        captionKey: 'clinics.implants.results.cases.2.caption',
        beforeLabelKey: 'clinics.implants.results.beforeLabel',
        afterLabelKey: 'clinics.implants.results.afterLabel',
        variant: 'implant-arch',
      },
    ],
  },
  doctor: {
    kickerKey: 'clinics.implants.doctor.kicker',
    headlineKey: 'clinics.implants.doctor.headline',
    placeholderTagKey: 'clinics.implants.doctor.placeholderTag',
    avatarSrc: '/images/doctor-implants.jpg',
    nameKey: 'clinics.implants.doctor.name',
    roleKey: 'clinics.implants.doctor.role',
    quoteKey: 'clinics.implants.doctor.quote',
    bioKey: 'clinics.implants.doctor.bio',
    credentialsTitleKey: 'clinics.implants.doctor.credentialsTitle',
    credentialsKeys: [
      'clinics.implants.doctor.credentials.0',
      'clinics.implants.doctor.credentials.1',
      'clinics.implants.doctor.credentials.2',
    ],
    ctaKey: 'clinics.implants.doctor.cta',
  },
  faq: {
    kickerKey: 'clinics.implants.faq.kicker',
    headlineKey: 'clinics.implants.faq.headline',
    subtitleKey: 'clinics.implants.faq.subtitle',
    items: [0, 1, 2, 3, 4, 5, 6, 7].map((idx) => ({
      id: `${idx}`,
      questionKey: `clinics.implants.faq.items.${idx}.question`,
      answerKey: `clinics.implants.faq.items.${idx}.answer`,
    })),
  },
  booking: {
    kickerKey: 'clinics.implants.booking.kicker',
    headlineKey: 'clinics.implants.booking.headline',
    subheadlineKey: 'clinics.implants.booking.subheadline',
    formTitleKey: 'clinics.implants.booking.formTitle',
    nameLabelKey: 'clinics.implants.booking.nameLabel',
    namePlaceholderKey: 'clinics.implants.booking.namePlaceholder',
    phoneLabelKey: 'clinics.implants.booking.phoneLabel',
    phonePlaceholderKey: 'clinics.implants.booking.phonePlaceholder',
    reasonLabelKey: 'clinics.implants.booking.reasonLabel',
    reasons: [
      { id: 'single', labelKey: 'clinics.implants.booking.reasons.single' },
      { id: 'several', labelKey: 'clinics.implants.booking.reasons.several' },
      { id: 'most', labelKey: 'clinics.implants.booking.reasons.most' },
      { id: 'loose', labelKey: 'clinics.implants.booking.reasons.loose' },
      { id: 'unsure', labelKey: 'clinics.implants.booking.reasons.unsure' },
    ],
    notesLabelKey: 'clinics.implants.booking.notesLabel',
    notesPlaceholderKey: 'clinics.implants.booking.notesPlaceholder',
    timeLabelKey: 'clinics.implants.booking.timeLabel',
    times: [
      { id: 'morning', labelKey: 'clinics.implants.booking.times.morning' },
      { id: 'afternoon', labelKey: 'clinics.implants.booking.times.afternoon' },
      { id: 'evening', labelKey: 'clinics.implants.booking.times.evening' },
    ],
    submitKey: 'clinics.implants.booking.submit',
    whatsappKey: 'clinics.implants.booking.whatsapp',
    privacyNoteKey: 'clinics.implants.booking.privacyNote',
    nameErrorKey: 'clinics.implants.booking.nameError',
    phoneErrorKey: 'clinics.implants.booking.phoneError',
    successTitleKey: 'clinics.implants.booking.successTitle',
    successBodyKey: 'clinics.implants.booking.successBody',
    resetKey: 'clinics.implants.booking.reset',
  },
  explore: {
    kickerKey: 'clinics.implants.explore.kicker',
    headlineKey: 'clinics.implants.explore.headline',
    subtitleKey: 'clinics.implants.explore.subtitle',
    viewClinicKey: 'clinics.implants.explore.viewClinic',
    relatedSlugs: ['braces', 'dentistry', 'dermatology'],
  },
};

export const implantsExtraConfig: ImplantsClinicExtraConfig = {
  journeyVariants: {
    beforeLabelKey: 'clinics.implants.journey.beforeLabel',
    afterLabelKey: 'clinics.implants.journey.afterLabel',
    variants: [
      {
        id: 'single',
        labelKey: 'clinics.implants.journey.variants.single',
        stages: [0, 1, 2, 3, 4, 5].map((idx) => ({
          id: `single-${idx}`,
          index: `0${idx + 1}`,
          titleKey: `clinics.implants.journey.single.stages.${idx}.title`,
          captionKey: `clinics.implants.journey.single.stages.${idx}.caption`,
        })),
      },
      {
        id: 'bridge',
        labelKey: 'clinics.implants.journey.variants.bridge',
        stages: [0, 1, 2, 3, 4, 5].map((idx) => ({
          id: `bridge-${idx}`,
          index: `0${idx + 1}`,
          titleKey: `clinics.implants.journey.bridge.stages.${idx}.title`,
          captionKey: `clinics.implants.journey.bridge.stages.${idx}.caption`,
        })),
      },
      {
        id: 'arch',
        labelKey: 'clinics.implants.journey.variants.arch',
        stages: [0, 1, 2, 3, 4, 5].map((idx) => ({
          id: `arch-${idx}`,
          index: `0${idx + 1}`,
          titleKey: `clinics.implants.journey.arch.stages.${idx}.title`,
          captionKey: `clinics.implants.journey.arch.stages.${idx}.caption`,
        })),
      },
    ],
  },
  wizard: {
    kickerKey: 'clinics.implants.wizard.kicker',
    headlineKey: 'clinics.implants.wizard.headline',
    subtitleKey: 'clinics.implants.wizard.subtitle',
    backKey: 'clinics.implants.wizard.back',
    nextKey: 'clinics.implants.wizard.next',
    seeSummaryKey: 'clinics.implants.wizard.seeSummary',
    editKey: 'clinics.implants.wizard.edit',
    stepLabelKey: 'clinics.implants.wizard.stepLabel',
    step1QuestionKey: 'clinics.implants.wizard.steps.0.question',
    step1Options: [
      { id: 'one', labelKey: 'clinics.implants.wizard.steps.0.options.one', bookingReasonId: 'single' },
      { id: 'several', labelKey: 'clinics.implants.wizard.steps.0.options.several', bookingReasonId: 'several' },
      { id: 'most', labelKey: 'clinics.implants.wizard.steps.0.options.most', bookingReasonId: 'most' },
      { id: 'unsure', labelKey: 'clinics.implants.wizard.steps.0.options.unsure', bookingReasonId: 'unsure' },
    ],
    step2QuestionKey: 'clinics.implants.wizard.steps.1.question',
    step2Options: [
      { id: 'recent', labelKey: 'clinics.implants.wizard.steps.1.options.recent' },
      { id: 'while', labelKey: 'clinics.implants.wizard.steps.1.options.while' },
      { id: 'years', labelKey: 'clinics.implants.wizard.steps.1.options.years' },
      { id: 'unsure', labelKey: 'clinics.implants.wizard.steps.1.options.unsure' },
    ],
    step3QuestionKey: 'clinics.implants.wizard.steps.2.question',
    step3Options: [
      { id: 'gums', labelKey: 'clinics.implants.wizard.steps.2.options.gums' },
      { id: 'smoking', labelKey: 'clinics.implants.wizard.steps.2.options.smoking' },
      { id: 'medical', labelKey: 'clinics.implants.wizard.steps.2.options.medical' },
      { id: 'grinding', labelKey: 'clinics.implants.wizard.steps.2.options.grinding' },
      { id: 'none', labelKey: 'clinics.implants.wizard.steps.2.options.none' },
    ],
    result: {
      optionsHeadingKey: 'clinics.implants.wizard.result.optionsHeading',
      lookAtHeadingKey: 'clinics.implants.wizard.result.lookAtHeading',
      lookAtKeys: [
        'clinics.implants.wizard.result.lookAtItems.0',
        'clinics.implants.wizard.result.lookAtItems.1',
        'clinics.implants.wizard.result.lookAtItems.2',
        'clinics.implants.wizard.result.lookAtItems.3',
      ],
      medicalNoticeKey: 'clinics.implants.wizard.result.medicalNotice',
      softCtaPromptKey: 'clinics.implants.wizard.result.softCtaPrompt',
      softCtaButtonKey: 'clinics.implants.wizard.result.softCtaButton',
      notePrefixKey: 'clinics.implants.wizard.result.notePrefix',
      scenarios: {
        one: {
          titleKey: 'clinics.implants.wizard.result.scenarios.one.title',
          summaryKey: 'clinics.implants.wizard.result.scenarios.one.summary',
        },
        several: {
          titleKey: 'clinics.implants.wizard.result.scenarios.several.title',
          summaryKey: 'clinics.implants.wizard.result.scenarios.several.summary',
        },
        most: {
          titleKey: 'clinics.implants.wizard.result.scenarios.most.title',
          summaryKey: 'clinics.implants.wizard.result.scenarios.most.summary',
        },
        unsure: {
          titleKey: 'clinics.implants.wizard.result.scenarios.unsure.title',
          summaryKey: 'clinics.implants.wizard.result.scenarios.unsure.summary',
        },
      },
      timingNotes: {
        recent: 'clinics.implants.wizard.result.timingNotes.recent',
        while: 'clinics.implants.wizard.result.timingNotes.while',
        years: 'clinics.implants.wizard.result.timingNotes.years',
        unsure: 'clinics.implants.wizard.result.timingNotes.unsure',
      },
      factorNotes: {
        gums: 'clinics.implants.wizard.result.factorNotes.gums',
        smoking: 'clinics.implants.wizard.result.factorNotes.smoking',
        medical: 'clinics.implants.wizard.result.factorNotes.medical',
        grinding: 'clinics.implants.wizard.result.factorNotes.grinding',
      },
    },
  },
  anatomy: {
    kickerKey: 'clinics.implants.anatomy.kicker',
    headlineKey: 'clinics.implants.anatomy.headline',
    subtitleKey: 'clinics.implants.anatomy.subtitle',
    materialNoteKey: 'clinics.implants.anatomy.materialNote',
    parts: [
      {
        id: 'crown',
        labelKey: 'clinics.implants.anatomy.parts.0.label',
        bodyKey: 'clinics.implants.anatomy.parts.0.body',
      },
      {
        id: 'abutment',
        labelKey: 'clinics.implants.anatomy.parts.1.label',
        bodyKey: 'clinics.implants.anatomy.parts.1.body',
      },
      {
        id: 'post',
        labelKey: 'clinics.implants.anatomy.parts.2.label',
        bodyKey: 'clinics.implants.anatomy.parts.2.body',
      },
    ],
  },
  options: {
    kickerKey: 'clinics.implants.options.kicker',
    headlineKey: 'clinics.implants.options.headline',
    subtitleKey: 'clinics.implants.options.subtitle',
    columnsHeaderKey: 'clinics.implants.options.columnsHeader',
    columns: [
      { id: 'single', labelKey: 'clinics.implants.options.columns.single' },
      { id: 'bridge', labelKey: 'clinics.implants.options.columns.bridge' },
      { id: 'arch', labelKey: 'clinics.implants.options.columns.arch' },
      { id: 'denture', labelKey: 'clinics.implants.options.columns.denture' },
    ],
    rows: [
      {
        id: 'replaces',
        labelKey: 'clinics.implants.options.rows.replaces.label',
        values: {
          single: 'clinics.implants.options.rows.replaces.values.single',
          bridge: 'clinics.implants.options.rows.replaces.values.bridge',
          arch: 'clinics.implants.options.rows.replaces.values.arch',
          denture: 'clinics.implants.options.rows.replaces.values.denture',
        },
      },
      {
        id: 'suitability',
        labelKey: 'clinics.implants.options.rows.suitability.label',
        values: {
          single: 'clinics.implants.options.rows.suitability.values.single',
          bridge: 'clinics.implants.options.rows.suitability.values.bridge',
          arch: 'clinics.implants.options.rows.suitability.values.arch',
          denture: 'clinics.implants.options.rows.suitability.values.denture',
        },
      },
      {
        id: 'consider',
        labelKey: 'clinics.implants.options.rows.consider.label',
        values: {
          single: 'clinics.implants.options.rows.consider.values.single',
          bridge: 'clinics.implants.options.rows.consider.values.bridge',
          arch: 'clinics.implants.options.rows.consider.values.arch',
          denture: 'clinics.implants.options.rows.consider.values.denture',
        },
      },
      {
        id: 'healing',
        labelKey: 'clinics.implants.options.rows.healing.label',
        values: {
          single: 'clinics.implants.options.rows.healing.values.single',
          bridge: 'clinics.implants.options.rows.healing.values.bridge',
          arch: 'clinics.implants.options.rows.healing.values.arch',
          denture: 'clinics.implants.options.rows.healing.values.denture',
        },
      },
    ],
    prep: {
      kickerKey: 'clinics.implants.options.prep.kicker',
      headlineKey: 'clinics.implants.options.prep.headline',
      noteKey: 'clinics.implants.options.prep.note',
      items: [0, 1, 2].map((idx) => ({
        id: `prep-${idx}`,
        titleKey: `clinics.implants.options.prep.items.${idx}.title`,
        bodyKey: `clinics.implants.options.prep.items.${idx}.body`,
      })),
    },
  },
  roadmap: {
    kickerKey: 'clinics.implants.roadmap.kicker',
    headlineKey: 'clinics.implants.roadmap.headline',
    subtitleKey: 'clinics.implants.roadmap.subtitle',
    waitingLabelKey: 'clinics.implants.roadmap.waitingLabel',
    milestones: [0, 1, 2, 3, 4, 5].map((idx) => ({
      index: `0${idx + 1}`,
      isWaiting: idx === 4,
      titleKey: `clinics.implants.roadmap.milestones.${idx}.title`,
      durationKey: `clinics.implants.roadmap.milestones.${idx}.duration`,
      descriptionKey: `clinics.implants.roadmap.milestones.${idx}.description`,
    })),
  },
  careBento: {
    kickerKey: 'clinics.implants.careBento.kicker',
    headlineKey: 'clinics.implants.careBento.headline',
    subtitleKey: 'clinics.implants.careBento.subtitle',
    disclaimerKey: 'clinics.implants.careBento.disclaimer',
    before: {
      tagKey: 'clinics.implants.careBento.tiles.before.tag',
      titleKey: 'clinics.implants.careBento.tiles.before.title',
      itemsKeys: [0, 1, 2, 3, 4].map(
        (i) => `clinics.implants.careBento.tiles.before.items.${i}`
      ),
    },
    after: {
      tagKey: 'clinics.implants.careBento.tiles.after.tag',
      titleKey: 'clinics.implants.careBento.tiles.after.title',
      itemsKeys: [0, 1, 2, 3].map(
        (i) => `clinics.implants.careBento.tiles.after.items.${i}`
      ),
    },
    longTerm: {
      tagKey: 'clinics.implants.careBento.tiles.longTerm.tag',
      titleKey: 'clinics.implants.careBento.tiles.longTerm.title',
      itemsKeys: [0, 1, 2].map(
        (i) => `clinics.implants.careBento.tiles.longTerm.items.${i}`
      ),
    },
    callUs: {
      tagKey: 'clinics.implants.careBento.tiles.callUs.tag',
      titleKey: 'clinics.implants.careBento.tiles.callUs.title',
      itemsKeys: [0, 1, 2, 3].map(
        (i) => `clinics.implants.careBento.tiles.callUs.items.${i}`
      ),
      callCtaKey: 'clinics.implants.careBento.tiles.callUs.callCta',
      whatsappCtaKey: 'clinics.implants.careBento.tiles.callUs.whatsappCta',
    },
  },
};
