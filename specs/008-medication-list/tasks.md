# Tasks: Medication List

**Input**: `specs/008-medication-list/spec.md`, `plan.md`, `data-model.md`, `contracts/medication-list.md`

## Phase 1: Setup

- [x] T001 Confirm `badge`, `button`, `card`, `skeleton`, `toggle`, `toggle-group` exist in
      `apps/www/src/components/ui/`; create `apps/www/registry/medkit/medication-list/`

## Phase 2: Foundational

- [x] T002 `Medication`, `MedicationStatus`, `medicationStatusLabel`, `medicationStatusOrder`,
      `groupMedications` in `apps/www/registry/medkit/lib/medkit.ts` per `data-model.md`
- [x] T003 Tests for the vocabulary and grouping in `apps/www/registry/medkit/lib/medkit.test.ts`

## Phase 3: User Story 1 - Read the current medications (P1)

- [x] T004 [US1] `MedicationList` root (region, title, summary, actions), status groups as
      labelled lists, `MedicationItem` with name, sig, High alert and status words in
      `apps/www/registry/medkit/medication-list/medication-list.tsx`
- [x] T005 [US1] Tests: group order and headings, sig text, High alert words, Held word, summary
      counts in `apps/www/registry/medkit/medication-list/medication-list.test.tsx`

## Phase 4: User Story 2 - Understand the order's context (P2)

- [x] T006 [US2] Context line (indication, prescriber, Started/Stopped) and note; dense one-line
      row in `medication-list.tsx`
- [x] T007 [US2] Tests for the context line, formatted dates and dense omission

## Phase 5: User Story 3 - Fit the list into cards, sheets and panels (P2)

- [x] T008 [US3] `medicationListVariants`, `dense`, `max` with Show more/less, `onSelect` rows as
      buttons, `groupBy="none"`, loading skeleton, empty statement in `medication-list.tsx`
- [x] T009 [US3] Tests for every variant through the same queries, dense, max, onSelect by click
      and keyboard, groupBy none, loading, empty, forwarded props, exported map

## Phase 6: Ship

- [x] T010 [P] Registry entry and the `medkit-utils` description in `apps/www/registry.json`
- [x] T011 [P] Demo in `apps/www/src/demos/medication-list.tsx`
- [x] T012 [P] Manifest entry (category clinical) in `apps/www/src/docs/registry.tsx`
- [x] T013 [P] Export in `packages/react/src/index.ts`; `.changeset/medication-list.md`; README
      row, status count and next-up list; `ROADMAP.md` row 2 → live
- [x] T014 Prettier, lint, format:check, typecheck, tests, `registry:build`, `packages/react`
      build per `quickstart.md`

## Dependencies

- T002 → T003; T002 → T004 → T006 → T008; each test task follows its implementation task.
  T010–T013 parallel after T008; T014 last.
