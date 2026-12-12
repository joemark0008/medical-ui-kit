import type { ComponentType } from 'react'
import patientBannerSource from '@registry/medkit/patient-banner/patient-banner.tsx?raw'
import patientBannerDemoSource from '@/demos/patient-banner.tsx?raw'
import { PatientBannerDemo } from '@/demos/patient-banner'
import patientTableSource from '@registry/medkit/patient-table/patient-table.tsx?raw'
import patientTableDemoSource from '@/demos/patient-table.tsx?raw'
import { PatientTableDemo } from '@/demos/patient-table'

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
  {
    name: 'patient-table',
    title: 'Patient Table',
    type: 'component',
    category: 'patient',
    description:
      'Sortable patient list with identity, age, allergies, last visit and status; keyboard-accessible row selection and an optional actions column.',
    dependsOn: ['avatar', 'badge', 'button', 'skeleton', 'table', 'medkit-utils'],
    demo: PatientTableDemo,
    demoSource: patientTableDemoSource,
    source: patientTableSource,
    usage: `import { PatientTable } from '@/components/patient-table'

<PatientTable
  patients={patients}
  selectedId={selectedId}
  onSelect={(patient) => setSelectedId(patient.id)}
  defaultSort={{ key: 'name', direction: 'asc' }}
  renderActions={(patient) => <Button size="sm" variant="outline">Open</Button>}
/>`,
    props: [
      {
        name: 'patients',
        type: 'PatientTablePatient[]',
        description:
          'Rows to show: id, name, mrn, dateOfBirth, optional sex, photoUrl, allergies, lastVisit, status.',
        required: true,
      },
      {
        name: 'loading',
        type: 'boolean',
        description: 'Shows placeholder rows and marks the table busy.',
      },
      {
        name: 'loadingRows',
        type: 'number',
        description: 'Placeholder rows while loading. Defaults to 5.',
      },
      {
        name: 'emptyMessage',
        type: 'ReactNode',
        description: 'Shown when there are no patients. Defaults to "No patients".',
      },
      { name: 'caption', type: 'ReactNode', description: 'Table caption.' },
      { name: 'selectedId', type: 'string', description: 'Row marked as selected.' },
      {
        name: 'onSelect',
        type: '(patient) => void',
        description: 'Makes rows interactive: click, Enter or Space.',
      },
      {
        name: 'renderActions',
        type: '(patient) => ReactNode',
        description: 'Adds an actions column; clicks inside do not select the row.',
      },
      {
        name: 'sortable',
        type: 'boolean',
        description: 'Client-side sorting on Patient, MRN, Age and Last visit. Defaults to true.',
      },
      {
        name: 'defaultSort',
        type: 'PatientTableSort',
        description: 'Initial sort: { key, direction }.',
      },
      {
        name: 'onSortChange',
        type: '(sort) => void',
        description: 'Called when the user changes the sort.',
      },
      { name: 'now', type: 'Date', description: 'Reference date for ages. Defaults to today.' },
      { name: '...props', type: "ComponentProps<'div'>", description: 'Forwarded to the wrapper.' },
    ],
  },
]

export function findDocsItem(name: string): DocsItem | undefined {
  return docsItems.find((item) => item.name === name)
}
