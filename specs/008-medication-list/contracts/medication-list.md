# Contract: `@medkit/medication-list`

Installed as `components/medication-list.tsx`. Named exports:

```ts
export function MedicationList(props: MedicationListProps): JSX.Element
export function MedicationItem(props: MedicationItemProps): JSX.Element
export const medicationListVariants: ReturnType<typeof cva> // variant: default | plain | outline; dense
export type MedicationListVariant = 'default' | 'plain' | 'outline'
export function medicationSig(medication: Medication): string // "500 mg · PO · twice daily"
export type MedicationListProps = Omit<ComponentProps<'div'>, 'title' | 'onSelect'> & {
  medications: Medication[]
  groupBy?: 'status' | 'none' // default 'status'
  variant?: MedicationListVariant
  dense?: boolean
  max?: number
  onSelect?: (medication: Medication) => void
  title?: ReactNode // default "Medications"
  actions?: ReactNode
  loading?: boolean
  loadingRows?: number // default 3
}
export type MedicationItemProps = Omit<ComponentProps<'li'>, 'onSelect'> & {
  medication: Medication
  dense?: boolean
  onSelect?: (medication: Medication) => void
}
```

Root element contract:

- `<div role="region" aria-labelledby=<title id> data-slot="medication-list"
data-variant=<variant> data-dense=<true|absent> aria-busy=<true|absent>>`
- One `<ul aria-labelledby=<group heading id>>` per non-empty status group, in
  `medicationStatusOrder`; `groupBy="none"` gives one `ul` labelled by the title.
- Rows `<li data-slot="medication-item" data-status=<status>>`; with `onSelect` the row body is
  a `<button type="button">` whose name is the row text.
- Empty: a paragraph "No medications recorded". Loading: skeleton rows, no medication text.

`medkit-utils` additions: `Medication`, `MedicationStatus`, `medicationStatusLabel`,
`medicationStatusOrder`, `groupMedications`.

Registry entry: `registry:component`, `registryDependencies: ["badge", "button", "card",
"skeleton", "@medkit/medkit-utils", "@medkit/medkit-theme"]`, `dependencies:
["class-variance-authority"]`, `categories: ["clinical"]`.
