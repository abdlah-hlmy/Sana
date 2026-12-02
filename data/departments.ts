export type ClinicStatus = 'coming_soon' | 'live';
export type DepartmentStatus = 'active' | 'upcoming';

export interface ClinicPillar {
  id: string;
  titleKey: string;
  descriptionKey: string;
}

export interface Clinic {
  slug: string;
  departmentId: string;
  index: string;
  accent: string;
  accentSoft: string;
  status: ClinicStatus;
  titleKey: string;
  shortTitleKey: string;
  taglineKey: string;
  descriptionKey: string;
  phasePreviewKey: string;
  imageSrc: string;
  imageAltKey: string;
  highlightsKeys: string[];
  pillars?: ClinicPillar[];
}

export interface Department {
  id: string;
  index: string;
  status: DepartmentStatus;
  layoutVariant: 'dental-showcase' | 'dermatology-pillars' | 'upcoming-band';
  accent: string;
  titleKey: string;
  eyebrowKey: string;
  descriptionKey: string;
  imageSrc?: string;
  imageAltKey?: string;
  clinics: Clinic[];
}

export const departments: Department[] = [
  {
    id: 'dental',
    index: '01',
    status: 'active',
    layoutVariant: 'dental-showcase',
    accent: '#2EC4D6',
    titleKey: 'departments.dental.title',
    eyebrowKey: 'departments.dental.eyebrow',
    descriptionKey: 'departments.dental.description',
    imageSrc: '/images/sana-dental-suite.jpg',
    imageAltKey: 'departments.dental.imageAlt',
    clinics: [
      {
        slug: 'dentistry',
        departmentId: 'dental',
        index: '01',
        accent: '#2BB8C9',
        accentSoft: '#E1F6F8',
        status: 'live',
        titleKey: 'clinics.generalDentistry.title',
        shortTitleKey: 'clinics.generalDentistry.shortTitle',
        taglineKey: 'clinics.generalDentistry.tagline',
        descriptionKey: 'clinics.generalDentistry.description',
        phasePreviewKey: 'clinics.generalDentistry.phasePreview',
        imageSrc: '/images/sana-dental-suite.jpg',
        imageAltKey: 'clinics.generalDentistry.imageAlt',
        highlightsKeys: [
          'clinics.generalDentistry.highlights.0',
          'clinics.generalDentistry.highlights.1',
          'clinics.generalDentistry.highlights.2',
        ],
      },
      {
        slug: 'implants',
        departmentId: 'dental',
        index: '02',
        accent: '#8DB4E2',
        accentSoft: '#EAF1FA',
        status: 'live',
        titleKey: 'clinics.dentalImplants.title',
        shortTitleKey: 'clinics.dentalImplants.shortTitle',
        taglineKey: 'clinics.dentalImplants.tagline',
        descriptionKey: 'clinics.dentalImplants.description',
        phasePreviewKey: 'clinics.dentalImplants.phasePreview',
        imageSrc: '/images/sana-dental-suite.jpg',
        imageAltKey: 'clinics.dentalImplants.imageAlt',
        highlightsKeys: [
          'clinics.dentalImplants.highlights.0',
          'clinics.dentalImplants.highlights.1',
          'clinics.dentalImplants.highlights.2',
        ],
      },
      {
        slug: 'braces',
        departmentId: 'dental',
        index: '03',
        accent: '#3DD6A5',
        accentSoft: '#E2F8F0',
        status: 'live',
        titleKey: 'clinics.orthodontics.title',
        shortTitleKey: 'clinics.orthodontics.shortTitle',
        taglineKey: 'clinics.orthodontics.tagline',
        descriptionKey: 'clinics.orthodontics.description',
        phasePreviewKey: 'clinics.orthodontics.phasePreview',
        imageSrc: '/images/sana-dental-suite.jpg',
        imageAltKey: 'clinics.orthodontics.imageAlt',
        highlightsKeys: [
          'clinics.orthodontics.highlights.0',
          'clinics.orthodontics.highlights.1',
          'clinics.orthodontics.highlights.2',
        ],
      },
    ],
  },
  {
    id: 'dermatology',
    index: '02',
    status: 'active',
    layoutVariant: 'dermatology-pillars',
    accent: '#F2A7A0',
    titleKey: 'departments.dermatology.title',
    eyebrowKey: 'departments.dermatology.eyebrow',
    descriptionKey: 'departments.dermatology.description',
    imageSrc: '/images/sana-dermatology-skin.jpg',
    imageAltKey: 'departments.dermatology.imageAlt',
    clinics: [
      {
        slug: 'dermatology',
        departmentId: 'dermatology',
        index: '04',
        accent: '#E29A86',
        accentSoft: '#FBF0EC',
        status: 'live',
        titleKey: 'clinics.dermatology.title',
        shortTitleKey: 'clinics.dermatology.shortTitle',
        taglineKey: 'clinics.dermatology.tagline',
        descriptionKey: 'clinics.dermatology.description',
        phasePreviewKey: 'clinics.dermatology.phasePreview',
        imageSrc: '/images/sana-dermatology-skin.jpg',
        imageAltKey: 'clinics.dermatology.imageAlt',
        highlightsKeys: [
          'clinics.dermatology.highlights.0',
          'clinics.dermatology.highlights.1',
          'clinics.dermatology.highlights.2',
        ],
        pillars: [
          {
            id: 'skin',
            titleKey: 'clinics.dermatology.pillars.skin.title',
            descriptionKey: 'clinics.dermatology.pillars.skin.description',
          },
          {
            id: 'body',
            titleKey: 'clinics.dermatology.pillars.body.title',
            descriptionKey: 'clinics.dermatology.pillars.body.description',
          },
          {
            id: 'hair',
            titleKey: 'clinics.dermatology.pillars.hair.title',
            descriptionKey: 'clinics.dermatology.pillars.hair.description',
          },
        ],
      },
    ],
  },
  {
    id: 'cosmetic',
    index: '03',
    status: 'upcoming',
    layoutVariant: 'upcoming-band',
    accent: '#2EC4D6',
    titleKey: 'departments.cosmetic.title',
    eyebrowKey: 'departments.cosmetic.eyebrow',
    descriptionKey: 'departments.cosmetic.description',
    clinics: [],
  },
];

export function getAllClinics(): Clinic[] {
  return departments.flatMap((dept) => dept.clinics);
}

export function getClinicBySlug(slug: string): Clinic | undefined {
  return getAllClinics().find((clinic) => clinic.slug === slug);
}

export function getDepartmentById(id: string): Department | undefined {
  return departments.find((dept) => dept.id === id);
}
