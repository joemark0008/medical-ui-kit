import type { ComponentType } from 'react'
import patientBannerSource from '@registry/medkit/patient-banner/patient-banner.tsx?raw'
import patientBannerDemoSource from '@/demos/patient-banner.tsx?raw'
import { PatientBannerDemo } from '@/demos/patient-banner'

export interface DocsProp {
  name: string
  type: string
  description: string
  required?: boolean
}

export interface DocsCategory {
  id: string
  title: string
}

/** Sidebar groups, in display order. Items name one of these by id. */
export const docsCategories: DocsCategory[] = [
  { id: 'patient', title: 'Patient' },
  { id: 'clinical', title: 'Clinical data' },
  { id: 'workflow', title: 'Workflow' },
  { id: 'foundation', title: 'Foundation' },
]

export interface DocsItem {
  /** Registry item name, as in registry.json. */
  name: string
  title: string
  type: 'component' | 'lib' | 'theme'
  category: DocsCategory['id']
  description: string
  /** Human-readable names of what `shadcn add` pulls in alongside it. */
  dependsOn: string[]
  demo: ComponentType
  demoSource: string
  source: string
  usage: string
  props: DocsProp[]
}

export const docsItems: DocsItem[] = [
  {
    name: 'patient-banner',
    title: 'Patient Banner',
    type: 'component',
    category: 'patient',
    description:
      'Patient identity header: photo, name, sex, MRN, date of birth with age, and allergy badges.',
    dependsOn: ['avatar', 'badge', 'medkit-utils'],
    demo: PatientBannerDemo,
    demoSource: patientBannerDemoSource,
    source: patientBannerSource,
    usage: `import { PatientBanner } from '@/components/patient-banner'

<PatientBanner
  patient={{
    name: 'Maria Clara Santos',
    mrn: 'MRN-00042',
    dateOfBirth: '1990-04-12',
    sex: 'female',
    allergies: ['Penicillin', 'Latex'],
  }}
  actions={<Button variant="outline">Edit</Button>}
/>`,
    props: [
      {
        name: 'patient',
        type: 'PatientBannerPatient',
        description: 'Name, MRN, date of birth, optional sex, photo and allergies.',
        required: true,
      },
      { name: 'now', type: 'Date', description: 'Reference date for the age. Defaults to today.' },
      { name: 'actions', type: 'ReactNode', description: 'Rendered at the end of the banner.' },
      {
        name: '...props',
        type: "ComponentProps<'section'>",
        description: 'Forwarded to the root section.',
      },
    ],
  },
]

export function findDocsItem(name: string): DocsItem | undefined {
  return docsItems.find((item) => item.name === name)
}
