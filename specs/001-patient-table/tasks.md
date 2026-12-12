# Tasks: Patient Table

**Input**: `specs/001-patient-table/spec.md`, `plan.md`

## Phase 1: Setup

- [x] T001 Add shadcn `table` and `skeleton` to `apps/www/src/components/ui/` with the pinned CLI

## Phase 2: User Story 1 - Scan a patient list (P1)

- [x] T002 [US1] Create `apps/www/registry/medkit/patient-table/patient-table.tsx` with types,
      columns, loading and empty states
- [x] T003 [US1] Tests for rows, allergies, empty and loading in `patient-table.test.tsx`

## Phase 3: User Story 2 - Sort the list (P2)

- [x] T004 [US2] Client-side sorting with `aria-sort` headers, `defaultSort`, `onSortChange`,
      `sortable={false}`
- [x] T005 [US2] Tests for ascending/descending toggle and last-visit ordering

## Phase 4: User Story 3 - Open a patient (P3)

- [x] T006 [US3] Row selection (click, Enter, Space), `selectedId`, actions column
- [x] T007 [US3] Tests for selection and actions isolation

## Phase 5: Ship

- [x] T008 Add the item to `apps/www/registry.json`
- [x] T009 [P] Demo in `apps/www/src/demos/patient-table.tsx` (fictional data)
- [x] T010 [P] Manifest entry in `apps/www/src/docs/registry.tsx`; README components table
- [x] T011 lint, format, typecheck, test, build; verify `public/r/patient-table.json`
