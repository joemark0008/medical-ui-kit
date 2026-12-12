# Tasks: Medication List (table design)

**Input**: `specs/015-medication-list-table/spec.md`, `plan.md`, `data-model.md`,
`contracts/medication-list-table.md`

## Phase 1: Setup

- [x] T001 Confirm `table`, `badge`, `button`, `skeleton`, `toggle`, `toggle-group` exist in
      `apps/www/src/components/ui/`; create `apps/www/registry/medkit/medication-list-table/`

## Phase 2: Foundational

- [x] T002 Column vocabulary (`MedicationTableColumn`, `medicationTableColumns`,
      `medicationTableColumnLabel` per `data-model.md` `MedicationTableColumn`), sort model
      (`MedicationListTableSort`, `sortMedications` per `data-model.md`
      `MedicationListTableSort`), `MedicationListTableStatus` and
      `medicationListTableStatusMessage` (per `data-model.md` `MedicationListTableStatus`),
      and `medicationListTableVariants` in
      `apps/www/registry/medkit/medication-list-table/medication-list-table.tsx`

## Phase 3: User Story 1 - Review the orders as a grid (P1)

- [x] T003 [US1] `MedicationListTable` root, header row, status bodies with "<word> (<count>)"
      heading rows, `MedicationRow` with the nine cells (High alert badge, note, dates via
      `formatDate`, status word with held icon, labelled dashes) in
      `apps/www/registry/medkit/medication-list-table/medication-list-table.tsx`
- [x] T004 [US1] Tests: column headers, group order and counts, cell facts and dates, High
      alert and status words, dashes, `groupBy="none"` in
      `apps/www/registry/medkit/medication-list-table/medication-list-table.test.tsx`

## Phase 4: User Story 2 - Sort, select and act on rows (P2)

- [x] T005 [US2] Sort buttons with `aria-sort`, sorting inside groups, `defaultSort` /
      `onSortChange`; `selectedId` / `onSelect` rows (click, Enter, Space, focus); Actions
      column that stops propagation in `medication-list-table.tsx`
- [x] T006 [US2] Tests: sort toggling and reporting, missing dates last, status order sort,
      not sortable, click/keyboard selection, heading rows inert, actions isolation in
      `medication-list-table.test.tsx`

## Phase 5: User Story 3 - Fit the table into the screen (P2)

- [x] T007 [US3] `columns` filtering (Medication and Status always shown, Indication off in
      dense), dense rows, `caption`, loading skeleton rows, empty row with `emptyMessage` and
      the `status` messages, `className` merge and forwarded props in
      `medication-list-table.tsx`
- [x] T008 [US3] Tests: every variant through the same queries, dense, hidden columns, caption,
      loading, empty, `status="none"` / `"unknown"`, forwarded props, exported map and
      `sortMedications` in `medication-list-table.test.tsx`

## Phase 6: User Story 4 - Find the design in the docs (P3)

- [x] T009 [P] [US4] Registry entry in `apps/www/registry.json`
- [x] T010 [P] [US4] Demo in `apps/www/src/demos/medication-list-table.tsx` (orders copied from
      the base demo; look, dense and grouping switches, selection readout, actions, caption,
      loading, none and unknown states)
- [x] T011 [US4] Manifest entry with `designOf: 'medication-list'`, `design: 'Table'` and
      `design: 'List'` on the base entry in `apps/www/src/docs/registry.tsx`
- [x] T012 [P] [US4] Export in `packages/react/src/index.ts`;
      `.changeset/medication-list-table.md`; README row after `medication-list`, status count,
      next-up line; `ROADMAP.md` row 9 → live

## Phase 7: Polish

- [x] T013 Prettier on touched files, lint, format:check, typecheck, tests, `registry:build`,
      `packages/react` build per `quickstart.md`

## Dependencies

- T001 → T002 → T003 → T005 → T007; each test task follows its implementation task
  (T004 after T003, T006 after T005, T008 after T007).
- T009–T012 after T007 (the demo and docs use the final props); T009, T010 and T012 in
  parallel, T011 after T010 (imports the demo); T013 last.

## Implementation strategy

- MVP is Phase 3: the grid with grouped, worded rows is useful on its own.
- Phases 4 and 5 add behaviour without changing the markup of Phase 3.
