# Implementation Plan: Encounter Timeline

**Branch**: `012-encounter-timeline` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

## Summary

An `encounter-timeline` registry item (category workflow): a patient's history as a vertical
timeline inside a shadcn `Card` region named by `title` ("History"), with an `actions` slot in
the header. The body is an `ol` of days (newest first by default, `order` `desc` | `asc`), each
day an `li` with a sticky `h4` day heading ("12 Dec 2026") and a nested `ol` of that day's
events on a decorative vertical rule with a kind marker icon per row. Each row shows the time of
day (`<time>`), the kind word with its icon, the title, and when present the summary (two-line
clamp), location, clinician, status word, "Needs attention" badge and tags. `onSelect` makes
rows buttons; `filter` limits the kinds; `max` caps the events behind "Show N more"; `dense`
reduces each row to one line; `variant` (`default`, `plain`) from `encounterTimelineVariants`;
`loading`/`loadingRows`, `emptyMessage`, `timeZone`. The `Encounter` record, its vocabularies
and `groupEncountersByDay` go into `medkit-utils`.

## Technical Context

**Language/Version**: TypeScript strict, React 19
**Primary Dependencies**: shadcn `card`, `badge`, `button`, `skeleton`;
`class-variance-authority`; `lucide-react` (`Stethoscope`, `BedDouble`, `LogOut`, `Syringe`,
`FlaskConical`, `FileText`, `Pill`, `ScanLine`, `Send`, `Circle`, `CircleAlert`, `ChevronDown`,
`ChevronUp`, `MapPin`); `@medkit/medkit-utils` (`Encounter`, labels, `groupEncountersByDay`,
`formatTime`, `toDate`); `@medkit/medkit-theme` tokens
**Storage**: N/A
**Testing**: Vitest + React Testing Library, `timeZone="UTC"` in tests (one test in
`Asia/Manila` for the day boundary)
**Target Platform**: browser (Vite docs site, consumer React apps)
**Project Type**: shadcn registry item + npm bundle
**Performance Goals**: N/A (a few hundred events at most; grouping is one sort)
**Constraints**: theme tokens only; kind, status and flag in words; no inference; no
line-through; fictional data; one file; nothing imported from `apps/www/src`
**Scale/Scope**: one component, one lib helper, ~12 tests + lib tests

## Constitution Check

- **I. You own the code**: one file; vocabularies in `medkit-utils`; the icon map and the
  status tone at the top of the item; `encounterTimelineVariants` exported; no hidden runtime. ✔
- **II. Build on shadcn**: `Card` composition for the frame, `Badge` for status, flag and tags,
  `Button` for "Show more", `Skeleton` for loading; cva for the looks; tokens only
  (`text-medkit-abnormal`, `bg-medkit-abnormal-soft`, `border-medkit-abnormal/40`,
  `text-medkit-normal`, `bg-card`, `text-muted-foreground`, `border`). ✔
- **III. Accessible**: region named by the title; `ol`/`li` nesting; `h4` day headings; rows
  are native `button`s with `onSelect` (Enter/Space, focus ring); the rule and markers
  `aria-hidden`; kind word visible or `sr-only` next to the icon; `aria-busy` while loading;
  tests via `getByRole`/`getByText`. ✔
- **IV. Clinical honesty**: the status and the flag are the record's; no status or flag
  derived from time, kind or title; no clinical claim in copy. ✔
- **V. Simplicity**: one component, one pure grouping helper, no filter UI (the consumer owns
  it), no selection state inside the item. ✔

Post-design re-check: unchanged, no deviations.

## Project Structure

```text
specs/012-encounter-timeline/{spec,plan,research,data-model,quickstart,tasks}.md, contracts/, checklists/
apps/www/registry.json                              # + encounter-timeline; medkit-utils description
apps/www/registry/medkit/lib/medkit.ts              # + EncounterKind, encounterKinds, encounterKindLabel, EncounterStatus, encounterStatuses, encounterStatusLabel, EncounterClinician, Encounter, EncounterDayGroup, groupEncountersByDay
apps/www/registry/medkit/lib/medkit.test.ts         # + tests
apps/www/registry/medkit/encounter-timeline/
├── encounter-timeline.tsx
└── encounter-timeline.test.tsx
apps/www/src/demos/encounter-timeline.tsx           # look switch, dense toggle, order switch, kind filter (ToggleGroup multiple), twelve-event history, selection readout, max example, loading, empty
apps/www/src/docs/registry.tsx                      # + manifest entry (category workflow)
packages/react/src/index.ts                         # + export
.changeset/encounter-timeline.md
README.md                                           # + row, status count, "Next up" list
ROADMAP.md                                          # encounter-timeline → live
```

## Design

- `medkit-utils`: see `data-model.md`. `groupEncountersByDay(encounters, order = 'desc',
timeZone?)`: for each event resolve `at` through `toDate` (catch → "unknown" bucket);
  day key via `Intl.DateTimeFormat('en-CA', { year, month: '2-digit', day: '2-digit',
timeZone })`, label via `Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short',
year: 'numeric', timeZone })`; stable sort by instant (`desc` or `asc`), bucket into groups
  in that order, append the "unknown" group last.
- `encounter-timeline.tsx`:
  - `encounterTimelineVariants = cva('gap-3', { variant: { default: '', plain:
'bg-transparent shadow-none ring-0 overflow-visible' }, dense: { true: 'gap-1 ...', false:
'' } })`, following `problemListVariants`.
  - `encounterKindIcon: Record<EncounterKind, LucideIcon>` exported;
    `encounterStatusTone: Record<EncounterStatus, 'neutral' | 'active' | 'muted'>` exported
    (planned neutral, in-progress active, completed neutral, cancelled muted).
  - Root `<Card role="region" aria-labelledby={titleId} data-slot="encounter-timeline"
data-variant data-dense data-order aria-busy>`; `CardHeader` with `CardTitle` (`title`
    default "History"), `CardAction` with `actions`.
  - Body: `<ol data-slot="encounter-days">` of `EncounterDay` (`li` with `h4` sticky heading,
    `data-day`), each holding `<ol aria-labelledby={headingId} class="relative
before:absolute before:left-[...] before:top-0 before:bottom-0 before:w-px before:bg-border">`
    of `EncounterItem` (`li data-slot="encounter-item" data-kind data-status data-flagged`).
    The `before:` rule is a pseudo-element, so it is not in the accessibility tree; markers
    are `<span aria-hidden="true">` circles holding the kind icon.
  - Row body: a grid `[time] [marker] [content]`: `<time dateTime={iso}>` (`tabular-nums`,
    muted) or the raw string; marker; content column with the title line (`font-medium`,
    `truncate` in dense), a kind word line (`encounterKindLabel`, visible; in dense `sr-only`
    after the icon), the summary (`line-clamp-2`, `title` = full text), the facts line
    (`MapPin` + location, clinician "name, role") and the badge row (status `Badge
variant="outline" data-tone`, flag `Badge` with the abnormal classes and `CircleAlert`,
    tags `Badge variant="outline"`). Dense: one `flex` line: time, icon + `sr-only` word,
    title, then the flag badge and the status word at the end.
  - `onSelect`: the row body sits in a native `<button type="button">` with
    `hover:bg-accent focus-visible:ring-[3px]` like `problem-list`; otherwise a `div`.
  - Pipeline: `filter` → `groupEncountersByDay(filtered, order, timeZone)` → cap: walk the
    groups in order slicing each to the remaining budget (`max`, or all when expanded) →
    drop empty groups. `hidden = total - shown`. "Show N more" / "Show less" `Button
variant="ghost" size="sm" aria-expanded`.
  - Empty states: `encounters.length === 0` → `emptyMessage`; filtered to none →
    "No encounters match the filter" (constant `noMatchMessage` exported for tests/consumers).
  - Loading: `aria-busy`, `loadingRows` skeleton rows (time bar, dot, two text bars), no list.
- Demo: look `ToggleGroup`, dense `Toggle`, order `ToggleGroup` (Newest first / Oldest
  first), kind filter `ToggleGroup type="multiple"` built from `encounterKinds`,
  `encounterKindLabel` and `encounterKindIcon`, a twelve-event fictional history across five
  days (every kind; one flagged result, one cancelled procedure, tags on two events), a
  selection readout; a `max={4}` chart-overview example; a loading card and an empty card.

## Complexity Tracking

None.
