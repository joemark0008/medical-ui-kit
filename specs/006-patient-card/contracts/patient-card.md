# Contract: `@medkit/patient-card`

Installed as `components/patient-card.tsx`. Named exports:

```ts
export function PatientCard(props: PatientCardProps): JSX.Element
export const patientCardVariants: ReturnType<typeof cva> // variant: default | plain | outline; dense: boolean
export type PatientCardVariant = 'default' | 'plain' | 'outline'
export type PatientCardPatient = {/* see data-model.md */}
export type PatientCardProps = Omit<ComponentProps<'section'>, 'onSelect'> &
  VariantProps<typeof patientCardVariants> & {
    patient: PatientCardPatient
    now?: Date // reference date for the age
    onSelect?: (patient: PatientCardPatient) => void
    actions?: ReactNode // never triggers onSelect
    loading?: boolean
    maxAllergies?: number // default 3
  }
export const codeStatusLabel, precautionLabel, sexLabel // vocabularies
```

Root element contract:

- `<section data-slot="patient-card" data-variant=<variant> data-dense=<true|absent>
aria-label=<patient.name>>`
- With `onSelect`: `role="button"`, `tabIndex=0`; click, Enter and Space call `onSelect(patient)`.
- With `loading`: `aria-busy="true"`, `aria-label="Loading patient"`, no `role`, no patient text.

Registry entry: `registry:component`, `registryDependencies: ["avatar", "badge",
"skeleton", "@medkit/medkit-utils", "@medkit/medkit-theme"]`, `dependencies:
["class-variance-authority"]`, `categories: ["patient"]`.
