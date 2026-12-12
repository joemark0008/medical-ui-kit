# Tasks: Immunization List

**Input**: `specs/013-immunization-list/spec.md`, `plan.md`, `data-model.md`, `contracts/immunization-list.md`

Tests are part of every item (constitution: tests next to the source), so each story has a test task.

## Phase 1: Setup

- [x] T001 Confirm `badge`, `button`, `card`, `skeleton`, `toggle`, `toggle-group` exist in
      `apps/www/src/components/ui/`; create `apps/www/registry/medkit/immunization-list/`

## Phase 2: Foundational

- [x] T002 `ImmunizationStatus`, `immunizationStatuses`, `immunizationStatusOrder`,
      `immunizationStatusLabel`, `ImmunizationSeries`, `Immunization` (fields per
      `data-model.md`: `Immunization.vaccine` required, `Immunization.status` optional
      defaulting to given, `Immunization.date` / `Immunization.dueDate` as `DateInput`,
      `Immunization.series` `{ dose, of? }`), `ImmunizationGroup`, `ImmunizationSummary`,
      `immunizationDate` (null, never throws), `groupImmunizations` (first appearance,
      dated ascending, undated by due date, stable, `given` count, largest `of`) and
      `summarizeImmunizations` (every status, missing = given) in
      `apps/www/registry/medkit/lib/medkit.ts`
- [x] T003 Tests for the vocabulary, `immunizationDate`, `groupImmunizations` (order of
      appearance, trimmed names, sort within a group, ties, pending last, counts, `of`, empty
      input) and `summarizeImmunizations` in `apps/www/registry/medkit/lib/medkit.test.ts`

## Phase 3: User Story 1 - Read the vaccination record by vaccine (P1)

**Goal**: a `Card` region with one `section` per vaccine, an `h4` heading with the dose count,
a `ul` of rows showing dose label, date, site, route, lot, manufacturer, administered-by and
note; `groupBy` `vaccine` | `none`.
**Independent test**: render the ten-entry fixture; check the headings, counts, order within
groups, row words; switch to the flat list and check the order and the vaccine-led rows.

- [x] T004 [US1] `ImmunizationList` root (`Card` region named by `title`, `data-slot`,
      `data-variant`, `data-dense`, `data-status`), `CardHeader`/`CardTitle`/`CardAction`,
      `ImmunizationGroupSection` (`section data-vaccine`, `h4` with name span + dose count
      span, `ul aria-labelledby`), `ImmunizationItem` (`li data-status`, primary text per
      `immunizationDoseLabel` / date text / vaccine when `showVaccine`, date line with site
      and route, details line with `Lot` in `font-mono`, manufacturer, `by`, note), text
      helpers `immunizationDoseLabel`, `immunizationDateText`, `immunizationDoseCount`,
      `immunizationDetails`, `groupBy` with the flat newest-first sort in
      `apps/www/registry/medkit/immunization-list/immunization-list.tsx`
- [x] T005 [US1] Tests: region name, one heading per vaccine with its count ("3 of 3", "1 of
      2", "2 doses", "None given"), order within groups with pending last, row words (dose
      label, free `doseLabel`, date fallback, site, route, lot mono, manufacturer, by, note),
      flat list newest first with vaccine-led rows and no headings, exported helpers in
      `apps/www/registry/medkit/immunization-list/immunization-list.test.tsx`

## Phase 4: User Story 2 - Tell the status of every dose without colour (P1)

- [x] T006 [US2] `immunizationStatusIcon`, `immunizationStatusTone`, status rendering
      (overdue `Badge` abnormal + `CalendarClock`; given `Check`; due `Calendar`; declined
      statuses muted word and muted row, no line-through; `data-tone`), "Due <date>" text,
      "N ago" after a given date via `formatAge(date, now)`, header summary via
      `summarizeImmunizations` in `immunization-list.tsx`
- [x] T007 [US2] Tests for each status word and tone, the icons beside the words, no status
      change from a past due date, "Due" text, "ago" with a fixed `now`, the summary line
      ("12 given · 1 due · 1 overdue" shape, zero counts omitted) in
      `immunization-list.test.tsx`

## Phase 5: User Story 3 - Open and shorten the record (P2)

- [x] T008 [US3] `onSelect` (native `button` rows, focus ring), `max` cap across groups with
      a `for` loop, "Show N more"/"Show less" (`aria-expanded`) in `immunization-list.tsx`
- [x] T009 [US3] Tests for click and keyboard selection, static rows without `onSelect`, cap
      count and label (entries, not vaccines), expand and collapse in
      `immunization-list.test.tsx`

## Phase 6: User Story 4 - Fit the record to the screen and state what is not there (P2)

- [x] T010 [US4] `immunizationListVariants` (`default`, `plain`, `striped`; `dense` key),
      `striped` even rows, dense one-line rows, `loading`/`loadingRows` skeleton with
      `aria-busy`, `status` `known` | `none` | `unknown` statements (`noneMessage` with
      "Recorded <date> by <name>", `unknownMessage` abnormal), `className` merge and prop
      forwarding in `immunization-list.tsx`
- [x] T011 [US4] Tests for every variant through the same queries, striping only in
      `striped`, dense content, loading state, none and unknown statements, empty list
      defaulting to unknown, title/actions/forwarded props, the exported map in
      `immunization-list.test.tsx`

## Phase 7: Ship

- [x] T012 [P] Registry entry (deps `badge`, `button`, `card`, `skeleton`,
      `@medkit/medkit-utils`, `@medkit/medkit-theme`; category clinical) and the
      `medkit-utils` description in `apps/www/registry.json`
- [x] T013 [P] Demo in `apps/www/src/demos/immunization-list.tsx` (look switch, dense toggle,
      grouping switch, ten fictional entries across five vaccines covering every status, a
      series in progress, a refused one, selection readout, `max` example, none, unknown,
      loading)
- [x] T014 [P] Manifest entry (category clinical) in `apps/www/src/docs/registry.tsx`
- [x] T015 [P] Export in `packages/react/src/index.ts`; `.changeset/immunization-list.md`;
      README row (alphabetical), status count, "Next up" list; `ROADMAP.md` row 7 → live
- [x] T016 Prettier, lint, format:check, typecheck, tests, `registry:build`, `packages/react`
      build per `quickstart.md`

## Dependencies

- T002 → T003; T002 → T004 → T006 → T008 → T010; each test task follows its implementation
  task. T012–T015 parallel after T010; T016 last.

## Implementation strategy

MVP is Phase 3 (US1) on top of Phase 2; US2 is also P1 and lands before the interactions (US3)
and the looks and states (US4). Phases 3–6 edit the same two files, so they run in sequence;
Phase 7 fans out.
