# Implementation Plan: Immunization List

**Branch**: `013-immunization-list` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

## Summary

An `immunization-list` registry item (category clinical): a patient's vaccination record inside
a shadcn `Card` region named by `title` ("Immunizations"), with a summary line ("12 given · 1
due · 1 overdue") and an `actions` slot in the header. The body is one `section` per vaccine
(order of first appearance) with an `h4` heading naming the vaccine and counting the doses
("2 of 3", "2 doses", "None given") and a `ul` of `li` rows, each with the dose label ("Dose 2
of 3", `doseLabel`, or the date), the date given or "Due <date>", the status word with its
icon and tone (given/due neutral, overdue abnormal, refused/contraindicated/not-given muted),
site, route, lot (mono), manufacturer, administered-by and note. `groupBy: 'none'` gives one
flat list newest first. `onSelect` makes rows buttons; `max` caps entries behind "Show N more";
`dense` reduces each row to one line; `variant` (`default`, `plain`, `striped`) from
`immunizationListVariants`; `status` `known` | `none` | `unknown` with explicit statements;
`loading`/`loadingRows`; `now` for the "N ago" text. The `Immunization` record, its vocabulary,
`groupImmunizations` and `summarizeImmunizations` go into `medkit-utils`.

## Technical Context

**Language/Version**: TypeScript strict, React 19
**Primary Dependencies**: shadcn `card`, `badge`, `button`, `skeleton`;
`class-variance-authority`; `lucide-react` (`Check`, `Calendar`, `CalendarClock`,
`CircleAlert`, `CircleCheck`, `ChevronDown`, `ChevronUp`); `@medkit/medkit-utils`
(`Immunization`, labels, `groupImmunizations`, `summarizeImmunizations`, `formatDate`,
`formatAge`, `toDate`); `@medkit/medkit-theme` tokens
**Storage**: N/A
**Testing**: Vitest + React Testing Library, fixed `now = '2026-12-12'` in tests
**Target Platform**: browser (Vite docs site, consumer React apps)
**Project Type**: shadcn registry item + npm bundle
**Performance Goals**: N/A (tens of entries; grouping is one pass and one sort per group)
**Constraints**: theme tokens only; status in words with icons; no status inferred from dates;
no line-through; fictional data; one file; nothing imported from `apps/www/src`; the
`react-hooks/immutability` lint rule rejects closure reassignment inside `.map`, so the cap
uses a `for` loop as `encounter-timeline` does
**Scale/Scope**: one component, two pure lib helpers, ~18 item tests + lib tests

## Constitution Check

- **I. You own the code**: one file; vocabulary in `medkit-utils`; the icon and tone tables and
  the fixed phrases at the top of the item; `immunizationListVariants` exported; no hidden
  runtime. ✔
- **II. Build on shadcn**: `Card` composition for the frame, `Badge` for the overdue word,
  `Button` for "Show more", `Skeleton` for loading; cva for the looks; tokens only
  (`text-medkit-abnormal`, `bg-medkit-abnormal-soft`, `border-medkit-abnormal/40`, `bg-card`,
  `bg-muted/40`, `text-muted-foreground`, `border`). ✔
- **III. Accessible**: region named by the title; `section`/`h4`/`ul`/`li`; each `ul` labelled
  by its vaccine heading (or the title when flat); rows are native `button`s with `onSelect`
  (Enter/Space, focus ring); icons `aria-hidden` beside visible words; `aria-busy` while
  loading; tests via `getByRole`/`getByText`. ✔
- **IV. Clinical honesty**: the status is the record's; never derived from `date`, `dueDate`
  or `now`; "Overdue" appears only when the record says so; no clinical claim in copy. ✔
- **V. Simplicity**: one component, two pure helpers, no schedule logic, no selection state
  inside the item. ✔

Post-design re-check: unchanged, no deviations.

## Project Structure

```text
specs/013-immunization-list/{spec,plan,research,data-model,quickstart,tasks}.md, contracts/, checklists/
apps/www/registry.json                              # + immunization-list; medkit-utils description
apps/www/registry/medkit/lib/medkit.ts              # + ImmunizationStatus, immunizationStatuses, immunizationStatusLabel, immunizationStatusOrder, ImmunizationSeries, Immunization, ImmunizationGroup, ImmunizationSummary, immunizationDate, groupImmunizations, summarizeImmunizations
apps/www/registry/medkit/lib/medkit.test.ts         # + tests
apps/www/registry/medkit/immunization-list/
├── immunization-list.tsx
└── immunization-list.test.tsx
apps/www/src/demos/immunization-list.tsx            # look switch, dense toggle, grouping switch, ten-entry record, selection readout, max example, none, unknown, loading
apps/www/src/docs/registry.tsx                      # + manifest entry (category clinical)
packages/react/src/index.ts                         # + export
.changeset/immunization-list.md
README.md                                           # + row, status count, "Next up" list
ROADMAP.md                                          # immunization-list → live
```

## Design

- `medkit-utils`: see `data-model.md`. `immunizationDate(entry)` returns the `Date` of
  `entry.date` or `null` (invalid or missing, no throw). `groupImmunizations(entries)`: walk
  the input, bucket by trimmed `vaccine` in order of first appearance, then sort each bucket
  with a stable comparator (dated by `date` ascending; undated after dated, by `dueDate`
  ascending; the rest in input order), count `given` (missing status = given) and take the
  largest `series.of`. `summarizeImmunizations(entries)`: a zeroed record over
  `immunizationStatuses`, incremented per entry.
- `immunization-list.tsx`:
  - `immunizationListVariants = cva('gap-3', { variant: { default: '', plain:
'bg-transparent shadow-none ring-0', striped: '' }, dense: { true: 'gap-1 rounded-none
bg-transparent py-0 shadow-none ring-0 [--card-spacing:--spacing(2)]', false: '' } })`,
    following `problemListVariants`.
  - `immunizationStatusIcon: Partial<Record<ImmunizationStatus, LucideIcon>>` exported
    (given `Check`, due `Calendar`, overdue `CalendarClock`);
    `immunizationStatusTone: Record<ImmunizationStatus, 'neutral' | 'abnormal' | 'muted'>`
    exported (given neutral, due neutral, overdue abnormal, refused/contraindicated/not-given
    muted); `noneMessage = 'No immunizations recorded'`, `unknownMessage = 'Immunization
history not available'` exported.
  - Text helpers exported: `immunizationDoseLabel(entry)` → `doseLabel` ?? "Dose N of M" /
    "Dose N" ?? `null`; `immunizationDateText(entry)` → "Due <formatDate(dueDate)>" for
    due/overdue with a `dueDate`, else `formatDate(date)` when valid, else `null`;
    `immunizationDoseCount(group)` → "N of M" | "1 dose" | "N doses" | "None given";
    `immunizationDetails(entry)` → the "Lot …", manufacturer, "by …" parts joined by " · "
    (site and route sit on the date line).
  - Root `<Card role="region" aria-labelledby={titleId} data-slot="immunization-list"
data-variant data-dense data-status aria-busy>`; `CardHeader` with `CardTitle` (`title`
    default "Immunizations"), `CardDescription` with the summary, `CardAction` with `actions`.
  - Pipeline: `groupBy === 'vaccine'` → `groupImmunizations(entries)`; `'none'` → one group
    (`vaccine: null`) sorted newest first (dated by `date` desc, undated last by `dueDate`
    asc, then input order). Cap with a `for` loop over the groups slicing each to the
    remaining budget; `hidden = total - limit`. "Show N more" / "Show less" `Button
variant="ghost" size="sm" aria-expanded`.
  - `ImmunizationGroupSection`: `<section data-slot="immunization-group" data-vaccine>` with
    `<h4>` holding `<span id>` vaccine name + `<span data-slot="immunization-dose-count">`,
    and `<ul aria-labelledby={vaccine ? nameId : titleId} class="divide-y">`.
  - `ImmunizationItem`: `<li data-slot="immunization-item" data-status data-tone>`; with
    `onSelect` the body is a native `<button type="button">` (`hover:bg-accent
focus-visible:ring-[3px]`), else a `div`. Full body: line 1 primary (`font-semibold`;
    grouped: dose label, date text or vaccine name; flat: vaccine name + muted dose label), status at the
    end (`Badge variant="outline"` with the abnormal classes and `CalendarClock` for overdue;
    a `span` with icon + word otherwise, muted for the three declined statuses); line 2 date
    text + "N ago" (given only, via `formatAge(date, now)`) + site + route; line 3 muted xs
    details (lot in `font-mono`, manufacturer, by); line 4 note. Dense: one line: primary,
    (flat: dose label), date text, status word with icon at the end. Declined statuses add
    `text-muted-foreground` to the row text.
  - Statements: `status === 'none'` → `<p data-slot="immunization-status" data-status="none">`
    with a muted `CircleCheck`, "No immunizations recorded" and "Recorded <date> by <name>";
    `unknown` (or empty without status) → `CircleAlert` in the abnormal tone and
    "Immunization history not available".
  - Loading: `aria-busy`, `loadingRows` × `[data-slot="immunization-skeleton"]`, no list, no
    statement, no summary.
- Demo: look `ToggleGroup`, dense `Toggle`, grouping `ToggleGroup` (By vaccine / One list), a
  ten-entry fictional record across five vaccines (Hepatitis B 3 of 3; Tdap given + booster
  due; MMR 1 of 2 with dose 2 overdue; Influenza two seasons given, one refused; HPV
  contraindicated and a not-given entry), `now = '2026-12-12'`, a selection readout, a
  `max={4}` chart-summary example, and none / unknown / loading cards.

## Complexity Tracking

None.
