# Contract: `@medkit/patient-search`

Installed as `components/patient-search.tsx`. Named exports:

```ts
export function PatientSearch(props: PatientSearchProps): JSX.Element
export const patientSearchVariants // cva: variant default | plain | inline; dense boolean
export type PatientSearchVariant = 'default' | 'plain' | 'inline'
export const patientSearchText // editable words
export const sexLabel: Record<PatientSex, string>
export function PatientSearchResult(props): JSX.Element // the default row body, reusable in renderResult
export type PatientSearchProps = Omit<
  ComponentProps<typeof Command>,
  'onSelect' | 'value' | 'onValueChange' | 'shouldFilter'
> &
  VariantProps<typeof patientSearchVariants> & {
    results: Patient[]
    query?: string
    defaultQuery?: string
    onQueryChange?: (query: string) => void
    onSelect?: (patient: Patient) => void
    recent?: Patient[]
    loading?: boolean
    loadingRows?: number // default 3
    emptyMessage?: ReactNode // default "No patients match"
    minLength?: number // default 2
    maxResults?: number // default 8
    placeholder?: string // default "Search by name or MRN"
    label?: string // default "Search patients"
    highlight?: boolean // default true
    now?: DateInput
    renderResult?: (patient: Patient) => ReactNode
  }
```

`medkit-utils` adds:

```ts
export interface MatchPatientsOptions {
  minLength?: number
}
export function matchPatients(
  patients: Patient[],
  query: string,
  options?: MatchPatientsOptions,
): Patient[]
```

Root element contract:

- `<div data-slot="patient-search" data-variant=<variant> data-dense=<true|absent> aria-busy=<true|absent>>`
  (the cmdk root), containing the labelled combobox input and the listbox.
- Rows: `role="option"`, `data-slot="patient-search-result"`, `aria-selected` on the active one;
  click or Enter calls `onSelect(patient)`.
- The "N more" line and the hint are text, not options.

Registry entry: `registry:component`, `registryDependencies: ["avatar", "badge", "command",
"skeleton", "@medkit/medkit-utils"]`, `dependencies: ["class-variance-authority"]`,
`categories: ["patient"]`.
