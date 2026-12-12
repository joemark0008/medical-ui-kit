# Contract: `@medkit/immunization-list`

Installed as `components/immunization-list.tsx`. Named exports:

```ts
export function ImmunizationList(props: ImmunizationListProps): JSX.Element
export function ImmunizationItem(props: ImmunizationItemProps): JSX.Element // one row, an `li`
export const immunizationListVariants: ReturnType<typeof cva> // variant: default | plain | striped; dense
export type ImmunizationListVariant = 'default' | 'plain' | 'striped'
export type ImmunizationListStatus = 'known' | 'none' | 'unknown'
export type ImmunizationStatusTone = 'neutral' | 'abnormal' | 'muted'
export const immunizationStatusTone: Record<ImmunizationStatus, ImmunizationStatusTone>
export const immunizationStatusIcon: Partial<Record<ImmunizationStatus, LucideIcon>> // given, due, overdue
export const noneMessage = 'No immunizations recorded'
export const unknownMessage = 'Immunization history not available'
export function immunizationDoseLabel(entry: Immunization): string | null // doseLabel | "Dose N of M" | "Dose N"
export function immunizationDateText(entry: Immunization): string | null // "Due 12 Jan 2027" | "12 Oct 2026"
export function immunizationDoseCount(group: Pick<ImmunizationGroup, 'given' | 'of'>): string // "2 of 3" | "1 dose" | "2 doses" | "None given"
export function immunizationDetails(entry: Immunization): string // "Lot A1234B · Maker · by L. Villanueva"
export type ImmunizationListProps = Omit<ComponentProps<typeof Card>, 'title' | 'onSelect'> & {
  immunizations: Immunization[]
  status?: ImmunizationListStatus // default: known with entries, unknown without
  groupBy?: 'vaccine' | 'none' // default 'vaccine'
  max?: number
  onSelect?: (immunization: Immunization) => void
  title?: ReactNode // default 'Immunizations'
  actions?: ReactNode
  loading?: boolean
  loadingRows?: number // default 3
  recordedAt?: DateInput
  recordedBy?: string
  now?: DateInput
  variant?: ImmunizationListVariant
  dense?: boolean
}
export type ImmunizationItemProps = Omit<ComponentProps<'li'>, 'onSelect'> & {
  immunization: Immunization
  showVaccine?: boolean // flat mode: lead with the vaccine name
  dense?: boolean
  striped?: boolean
  onSelect?: (immunization: Immunization) => void
  now?: DateInput
}
```

Root element contract:

- `<Card role="region" aria-labelledby=<title id> data-slot="immunization-list"
data-variant=<variant> data-dense=<true|absent> data-status=<known|none|unknown>
aria-busy=<true|absent>>`.
- Header: `CardTitle` with `title`; `CardDescription` with the summary ("12 given · 1 due · 1
  overdue") when known and not loading; `CardAction` with `actions` when given.
- Body (grouped): `<section data-slot="immunization-group" data-vaccine>` → `<h4>` with
  `<span id>` vaccine name and `<span data-slot="immunization-dose-count">` → `<ul
aria-labelledby=<name id> class="divide-y">` → `ImmunizationItem`. Flat: one `<section
data-vaccine="all">` without heading, `<ul aria-labelledby=<title id>>`.
- `ImmunizationItem`: `<li data-slot="immunization-item" data-status data-tone>`; with
  `onSelect` the body is a `<button type="button">` (click, Enter, Space, focus ring), else a
  `div`. Full body: primary text (grouped: dose label, date text or vaccine name; flat: vaccine +
  muted dose label); status (`Badge variant="outline" data-slot="immunization-status"` with the abnormal
  classes and `CalendarClock` for `overdue`; otherwise a `span data-slot="immunization-status"`
  with the icon when any and the word, muted for the declined statuses); date line (date text,
  "N ago" for given, site, route); details line (`Lot <lot>` in `font-mono`, manufacturer, `by
<administeredBy>`); note. Dense: one line: primary, (flat: dose label), date text, status.
- Declined statuses (`refused`, `contraindicated`, `not-given`): row text
  `text-muted-foreground`, no line-through.
- `striped`: `even:bg-muted/40` on rows.
- "Show N more" / "Show less": `Button variant="ghost" size="sm" aria-expanded`, only when
  `max` is below the entry count.
- Statements: `<p data-slot="immunization-status-statement" data-status="none|unknown">` with
  `noneMessage` (+ "Recorded <date> by <name>") or `unknownMessage` (abnormal tone).
- Loading: `aria-busy="true"`, `loadingRows` × `[data-slot="immunization-skeleton"]`, no list,
  no statement, no summary.

`medkit-utils` additions: `ImmunizationStatus`, `immunizationStatuses`,
`immunizationStatusOrder`, `immunizationStatusLabel`, `ImmunizationSeries`, `Immunization`,
`ImmunizationGroup`, `ImmunizationSummary`, `immunizationDate`, `groupImmunizations`,
`summarizeImmunizations`.

Registry entry: `registry:component`, `registryDependencies: ["badge", "button", "card",
"skeleton", "@medkit/medkit-utils", "@medkit/medkit-theme"]`,
`dependencies: ["class-variance-authority"]`, `categories: ["clinical"]`.
