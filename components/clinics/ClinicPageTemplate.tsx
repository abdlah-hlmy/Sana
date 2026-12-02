import React from 'react';
import type { ClinicPageConfig } from '@/data/clinics/types';
import { ClinicSubNav } from './ClinicSubNav';
import { ClinicHero } from './ClinicHero';
import { ClinicSuitabilitySection } from './ClinicSuitabilitySection';
import { ClinicTypesSection } from './ClinicTypesSection';
import { ClinicStepsSection } from './ClinicStepsSection';
import { ClinicResultsSection } from './ClinicResultsSection';
import { ClinicDoctorSection } from './ClinicDoctorSection';
import { ClinicFaqSection } from './ClinicFaqSection';
import { ClinicBookingSection } from './ClinicBookingSection';
import { ClinicExploreSection } from './ClinicExploreSection';

interface ClinicPageTemplateProps {
  config: ClinicPageConfig;
  locale: string;
  scene: React.ReactNode;
  heroVisual?: React.ReactNode;
  suitabilitySlot?: React.ReactNode;
  typesSlot?: React.ReactNode;
  cosmeticSlot?: React.ReactNode;
  stepsSectionId?: string;
  stepsSlot?: React.ReactNode;
  afterResultsSlot?: React.ReactNode;
  doctorSlot?: React.ReactNode;
  exploreSlot?: React.ReactNode;
}

export function ClinicPageTemplate({
  config,
  locale,
  scene,
  heroVisual,
  suitabilitySlot,
  typesSlot,
  cosmeticSlot,
  stepsSectionId,
  stepsSlot,
  afterResultsSlot,
  doctorSlot,
  exploreSlot,
}: ClinicPageTemplateProps) {
  return (
    <>
      <ClinicSubNav
        items={config.subNav}
        accent={config.accent}
        accentSoft={config.accentSoft}
      />
      <ClinicHero config={config} heroVisual={heroVisual} />
      {scene}
      {suitabilitySlot ?? <ClinicSuitabilitySection config={config} />}
      {typesSlot ?? <ClinicTypesSection config={config} />}
      {cosmeticSlot}
      {stepsSlot ?? <ClinicStepsSection config={config} sectionId={stepsSectionId} />}
      <ClinicResultsSection config={config} />
      {afterResultsSlot}
      {doctorSlot ?? <ClinicDoctorSection config={config} locale={locale} />}
      <ClinicFaqSection config={config} />
      <ClinicBookingSection config={config} />
      {exploreSlot ?? <ClinicExploreSection config={config} locale={locale} />}
    </>
  );
}
