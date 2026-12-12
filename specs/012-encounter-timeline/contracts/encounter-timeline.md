# Contract: `@medkit/encounter-timeline`

Installed as `components/encounter-timeline.tsx`. Named exports:

```ts
export function EncounterTimeline(props: EncounterTimelineProps): JSX.Element
export function EncounterItem(props: EncounterItemProps): JSX.Element // one row, an `li`
export const encounterTimelineVariants: ReturnType<typeof cva> // variant: default | plain; dense
export type EncounterTimelineVariant = 'default' | 'plain'
export type EncounterOrder = 'desc' | 'asc'
export type EncounterStatusTone = 'neutral' | 'active' | 'muted'
export const encounterStatusTone: Record<EncounterStatus, EncounterStatusTone>
export const encounterKindIcon: Record<EncounterKind, LucideIcon>
export const flaggedLabel = 'Needs attention'
export const noMatchMessage = 'No encounters match the filter'
export type EncounterTimelineProps = Omit<ComponentProps<typeof Card>, 'title' | 'onSelect'> & {
  encounters: Encounter[]
  order?: EncounterOrder // default 'desc'
  timeZone?: string
  filter?: EncounterKind[]
  max?: number
  onSelect?: (encounter: Encounter) => void
  title?: ReactNode // default 'History'
  actions?: ReactNode
  emptyMessage?: ReactNode // default 'No encounters recorded'
  loading?: boolean
  loadingRows?: number // default 3
  variant?: EncounterTimelineVariant
  dense?: boolean
}
export type EncounterItemProps = Omit<ComponentProps<'li'>, 'onSelect'> & {
  encounter: Encounter
  dense?: boolean
  timeZone?: string
  onSelect?: (encounter: Encounter) => void
}
```

Root element contract:

- `<Card role="region" aria-labelledby=<title id> data-slot="encounter-timeline"
data-variant=<variant> data-dense=<true|absent> data-order=<desc|asc> aria-busy=<true|absent>>`.
- Header: `CardTitle` with `title`; `CardAction` with `actions` when given.
- Body: `<ol data-slot="encounter-days">` → `<li data-slot="encounter-day" data-day=<YYYY-MM-DD|unknown>>`
  → `<h4>` day label (sticky) + `<ol aria-labelledby=<heading id>>` → `EncounterItem`.
- `EncounterItem`: `<li data-slot="encounter-item" data-kind data-status=<status|none>
data-flagged=<true|absent>>`; with `onSelect` the body is a `<button type="button">`
  (click, Enter, Space, focus ring), else a `div`. Body: `<time dateTime=<ISO>>` with the time
  of day (raw text, no `time`, when `at` is malformed); an `aria-hidden` marker span with the
  kind icon; the title; the kind word (visible, or `sr-only` when dense); the summary
  (`line-clamp-2`, `title` = full text); location (`MapPin` aria-hidden + text); clinician
  ("name, role" | "name"); `Badge variant="outline" data-slot="encounter-status" data-tone`
  with the status word; `Badge data-slot="encounter-flag"` "Needs attention" (abnormal tone,
  `CircleAlert` aria-hidden); `Badge variant="outline" data-slot="encounter-tag"` per tag.
- Dense: one line: time, icon + `sr-only` word, title, then the flag badge and the status word.
- `cancelled`: row text `text-muted-foreground`, no line-through.
- "Show N more" / "Show less": `Button variant="ghost" size="sm" aria-expanded`, only when
  `max` is below the event count.
- Empty: `<p data-slot="encounter-empty">` with `emptyMessage`, or `noMatchMessage` when a
  filter leaves nothing.
- Loading: `aria-busy="true"`, `loadingRows` × `[data-slot="encounter-skeleton"]`, no list.

`medkit-utils` additions: `EncounterKind`, `encounterKinds`, `encounterKindLabel`,
`EncounterStatus`, `encounterStatuses`, `encounterStatusLabel`, `EncounterClinician`,
`Encounter`, `EncounterDayGroup`, `groupEncountersByDay`.

Registry entry: `registry:component`, `registryDependencies: ["badge", "button", "card",
"skeleton", "@medkit/medkit-utils", "@medkit/medkit-theme"]`,
`dependencies: ["class-variance-authority"]`, `categories: ["workflow"]`.
