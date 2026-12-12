# Tasks: Lab Result Table

**Input**: `specs/010-lab-result-table/spec.md`, `plan.md`, `data-model.md`, `contracts/lab-result-table.md`

Tests are part of every item (constitution: tests next to the source), so each story has a test task.

## Phase 1: Setup

- [x] T001 Confirm `badge`, `button`, `skeleton`, `table`, `toggle`, `toggle-group` exist in
      `apps/www/src/components/ui/`; create `apps/www/registry/medkit/lab-result-table/`

## Phase 2: Foundational

- [x] T002 `LabFlag`, `LabFlagStatus`, `labFlagLabel`, `labFlagStatus`, `LabResultStatus`,
      `labResultStatusLabel`, `LabRange`, `LabResult` (fields per `data-model.md`
      `LabResult.value`, `LabResult.flag`, `LabResult.status` default final, `LabResult.panel`,
      `LabResult.lab`), `LabPanel`, `formatLabRange`, `flagLabResult` (inclusive bounds per
      `data-model.md`), `formatLabValue`, `formatLabDelta`, `groupLabResults` in
      `apps/www/registry/medkit/lib/medkit.ts`
- [x] T003 Tests for the vocabularies, `formatLabRange`, `flagLabResult`, `formatLabValue`,
      `formatLabDelta` and `groupLabResults` in `apps/www/registry/medkit/lib/medkit.test.ts`

## Phase 3: User Story 1 - Review results by panel (P1)

**Goal**: a table with panel heading rows and one row per test: test, code, value with unit,
reference text, flag word, collected time; `groupBy` panel or none.
**Independent test**: render the fixture; check heading text, cell text, alignment, grouping.

- [x] T004 [US1] `LabResultTable` root, column headers, one `tbody` per panel with the heading
      row (`th scope="colgroup"`, "Other results" for the unnamed panel), `LabResultRow` with
      test, code, value (numeric right aligned, unit), reference, collected cells, `groupBy`,
      `caption`, `timeZone` in `apps/www/registry/medkit/lab-result-table/lab-result-table.tsx`
- [x] T005 [US1] Tests: panel order and heading text, column headers, row text per cell,
      numeric vs string alignment, range text forms, code verbatim, `groupBy="none"` in
      `apps/www/registry/medkit/lab-result-table/lab-result-table.test.tsx`

## Phase 4: User Story 2 - See abnormal and critical results without colour (P1)

- [x] T006 [US2] Flag cell words and tones from `labFlagLabel`/`labFlagStatus`, critical icon,
      row tint, bold name, `aria-describedby` to the hidden "Critical result", `data-flag`;
      no flag when `flag` is missing in `lab-result-table.tsx`
- [x] T007 [US2] Tests for every flag word and tone, the critical description and icon, and
      that an out-of-range value without `flag` shows no word in `lab-result-table.test.tsx`

## Phase 5: User Story 3 - Understand status, notes and change (P2)

- [x] T008 [US3] Status word badge (not final), cancelled row muted with flag withheld, note
      and "Resulted <time>" lines (not dense), signed change beside the value, `dense` classes
      in `lab-result-table.tsx`
- [x] T009 [US3] Tests for status words, cancelled row, note, resulted line, delta forms, dense
      omissions and `data-dense` in `lab-result-table.test.tsx`

## Phase 6: User Story 4 - Sort, select and fit the table in (P2)

- [x] T010 [US4] `sortLabResults` (strings and missing times last), sort headers with
      `aria-sort`, `defaultSort`/`onSortChange`, sorting inside each panel, `onSelect`
      rows (click, Enter, Space, `selectedId`), `labResultTableVariants` (`default`, `plain`,
      `striped`, `grid`; dense key), loading skeleton rows with `aria-busy`, `emptyMessage` in
      `lab-result-table.tsx`
- [x] T011 [US4] Tests for sorting (per panel, direction toggle, strings last, `sortable=false`),
      selection by mouse and keyboard, heading rows not selectable, every variant through the
      same queries, striped rows, loading and empty, forwarded props, exported map in
      `lab-result-table.test.tsx`

## Phase 7: Ship

- [x] T012 [P] Registry entry and the `medkit-utils` description in `apps/www/registry.json`
- [x] T013 [P] Demo in `apps/www/src/demos/lab-result-table.tsx` (look switch, dense toggle,
      grouping switch, selection readout, two fictional panels covering every flag, a string
      value, preliminary, corrected and cancelled results; loading and empty tables)
- [x] T014 [P] Manifest entry (category clinical) in `apps/www/src/docs/registry.tsx`
- [x] T015 [P] Export in `packages/react/src/index.ts`; `.changeset/lab-result-table.md`;
      README row, status count and "Next up" list; `ROADMAP.md` row 4 → live
- [x] T016 Prettier, lint, format:check, typecheck, tests, `registry:build`, `packages/react`
      build per `quickstart.md`

## Dependencies

- T002 → T003; T002 → T004 → T006 → T008 → T010; each test task follows its implementation
  task. T012–T015 parallel after T010; T016 last.

## Implementation strategy

MVP is Phase 3 (US1) on top of Phase 2; US2 is also P1 and lands before status/notes (US3)
and the looks and interactions (US4). Phases 3–6 edit the same two files, so they run in
sequence; Phase 7 fans out.
