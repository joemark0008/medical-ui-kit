# Contract: `@medkit/medication-list-table`

Installed as `components/medication-list-table.tsx`. Named exports:

```ts
export function MedicationListTable(props: MedicationListTableProps): JSX.Element
export const medicationListTableVariants: ReturnType<typeof cva> // variant: default | plain | striped | grid; dense
export type MedicationListTableVariant = 'default' | 'plain' | 'striped' | 'grid'
export type MedicationTableColumn =
  | 'medication'
  | 'dose'
  | 'route'
  | 'frequency'
  | 'indication'
  | 'prescriber'
  | 'startDate'
  | 'stopDate'
  | 'status'
export const medicationTableColumns: readonly MedicationTableColumn[] // display order
export const medicationTableColumnLabel: Record<MedicationTableColumn, string>
export type MedicationListTableSortKey = 'name' | 'startDate' | 'stopDate' | 'status'
export interface MedicationListTableSort {
  key: MedicationListTableSortKey
  direction: 'asc' | 'desc'
}
export function sortMedications(
  medications: Medication[],
  sort?: MedicationListTableSort,
): Medication[]
export type MedicationListTableStatus = 'known' | 'none' | 'unknown'
export const medicationListTableStatusMessage: Record<'none' | 'unknown', string>
export type MedicationListTableProps = Omit<ComponentProps<'div'>, 'onSelect'> & {
  medications: Medication[]
  status?: MedicationListTableStatus // default 'known'
  groupBy?: 'status' | 'none' // default 'status'
  columns?: MedicationTableColumn[] // default all (minus indication when dense)
  variant?: MedicationListTableVariant
  dense?: boolean
  sortable?: boolean // default true
  defaultSort?: MedicationListTableSort
  onSortChange?: (sort: MedicationListTableSort) => void
  selectedId?: string
  onSelect?: (medication: Medication) => void
  renderActions?: (medication: Medication) => ReactNode
  loading?: boolean
  loadingRows?: number // default 5
  emptyMessage?: ReactNode // default "No medications"
  caption?: ReactNode
  now?: Date // accepted for parity; nothing is computed from today
}
```

Root element contract:

- `<div data-slot="medication-list-table" data-variant=<variant> data-dense=<true|absent>
aria-busy=<true|absent>>` wrapping a `table` with an optional `caption`.
- Column headers in `medicationTableColumns` order, filtered by `columns` (Medication and
  Status always present); with `sortable`, Medication, Started, Stopped and Status are
  `button`s inside `th[aria-sort]`; an Actions `th` (sr-only "Actions") when `renderActions`.
- `groupBy="status"`: one `tbody[data-slot="medication-group"][data-status]` per non-empty
  status in `medicationStatusOrder`, first row `<tr data-slot="medication-group-row"><th
scope="colgroup" colSpan>` reading "<word> (<count>)". `groupBy="none"`: one `tbody`
  without a heading row.
- Rows `<tr data-slot="medication-row" data-status=<status> data-high-alert=<true|absent>>`,
  cells in column order:
  - Medication: name (`font-medium`, muted when discontinued); `Badge variant="outline"`
    "High alert" with `TriangleAlert` (aria-hidden) in `text-medkit-critical`; note under the
    name (muted, not dense).
  - Dose / Route / Frequency / Indication / Prescriber: text or a dash with `aria-label`.
  - Started / Stopped: `formatDate` or a dash with `aria-label`.
  - Status: `<span data-slot="medication-status">` with the word; held adds `PauseCircle`
    (aria-hidden) and `text-medkit-abnormal`; discontinued `text-muted-foreground`.
  - Actions: `text-right`, stops click and keydown propagation.
- With `onSelect`: rows get `tabIndex=0`, `aria-selected`, `data-state="selected"` for
  `selectedId`, click/Enter/Space call `onSelect(medication)`. Heading rows never do.
- Loading: `loadingRows` skeleton rows across the visible columns. Empty: one row spanning
  the visible columns with `emptyMessage`, or with `status`: `none` → "No current
  medications"; `unknown` → `CircleAlert` + "Medications not reconciled" in
  `text-medkit-abnormal`.

Registry entry: `registry:component`, `registryDependencies: ["badge", "button", "skeleton",
"table", "@medkit/medkit-utils", "@medkit/medkit-theme"]`, `dependencies:
["class-variance-authority"]`, `categories: ["clinical"]`.

Docs manifest: `designOf: 'medication-list'`, `design: 'Table'`; the base `medication-list`
entry gains `design: 'List'`.
