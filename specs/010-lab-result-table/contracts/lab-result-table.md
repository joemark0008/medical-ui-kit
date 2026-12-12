# Contract: `@medkit/lab-result-table`

Installed as `components/lab-result-table.tsx`. Named exports:

```ts
export function LabResultTable(props: LabResultTableProps): JSX.Element
export const labResultTableVariants: ReturnType<typeof cva> // variant: default | plain | striped | grid; dense
export type LabResultTableVariant = 'default' | 'plain' | 'striped' | 'grid'
export type LabResultTableSortKey = 'test' | 'value' | 'collectedAt'
export interface LabResultTableSort {
  key: LabResultTableSortKey
  direction: 'asc' | 'desc'
}
export function sortLabResults(results: LabResult[], sort?: LabResultTableSort): LabResult[]
export const ungroupedPanelLabel = 'Other results'
export type LabResultTableProps = Omit<ComponentProps<'div'>, 'onSelect'> & {
  results: LabResult[]
  groupBy?: 'panel' | 'none' // default 'panel'
  variant?: LabResultTableVariant
  dense?: boolean
  loading?: boolean
  loadingRows?: number // default 5
  emptyMessage?: ReactNode // default "No results"
  caption?: ReactNode
  selectedId?: string
  onSelect?: (result: LabResult) => void
  sortable?: boolean // default true
  defaultSort?: LabResultTableSort
  onSortChange?: (sort: LabResultTableSort) => void
  timeZone?: string
}
```

Root element contract:

- `<div data-slot="lab-result-table" data-variant=<variant> data-dense=<true|absent>
aria-busy=<true|absent>>` wrapping a `table` with an optional `caption`.
- Column headers, always: Test, Value, Reference, Flag, Collected. With `sortable`, Test,
  Value and Collected are `button`s inside `th[aria-sort]`.
- One `tbody` per panel. With `groupBy="panel"` its first row is `<tr
data-slot="lab-panel-row"><th scope="colgroup" colSpan="5">` reading "<panel> · Collected
  <time> · <specimen> · <lab>" (missing facts omitted); the unnamed panel reads "Other
  results". With `groupBy="none"` one `tbody` with no heading row.
- Result rows `<tr data-slot="lab-result-row" data-flag=<flag|none> data-status=<status>>`:
  - Test cell: name (bold when critical), code (`font-mono`, muted), status word (`Badge
variant="outline"`, when not final), note (muted, not dense).
  - Value cell: numbers `text-right tabular-nums` with the unit muted after; strings verbatim
    left aligned; the change as `<span data-slot="lab-delta">` with hidden "Change " prefix.
  - Reference cell: `formatLabRange` text or "—".
  - Flag cell: the word in its tone; critical rows add a `TriangleAlert` icon (aria-hidden)
    and `<span class="sr-only" id>Critical result</span>` which the row's `aria-describedby`
    names. Missing flag or cancelled: "—".
  - Collected cell: `formatDateTime(collectedAt, 'en-GB', timeZone)` or "—"; "Resulted
    <time>" beneath when not dense.
- With `onSelect`: rows get `tabIndex=0`, `aria-selected`, `data-state="selected"` for
  `selectedId`, click/Enter/Space call `onSelect(result)`. Heading rows never do.
- Loading: `loadingRows` skeleton rows; empty: one row with `emptyMessage`.

`medkit-utils` additions: `LabFlag`, `LabFlagStatus`, `labFlagLabel`, `labFlagStatus`,
`LabResultStatus`, `labResultStatusLabel`, `LabRange`, `LabResult`, `LabPanel`,
`formatLabRange`, `flagLabResult`, `formatLabValue`, `formatLabDelta`, `groupLabResults`.

Registry entry: `registry:component`, `registryDependencies: ["badge", "button", "skeleton",
"table", "@medkit/medkit-utils", "@medkit/medkit-theme"]`, `dependencies:
["class-variance-authority"]`, `categories: ["clinical"]`.
