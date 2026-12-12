# Tasks: Multiple designs of a component

**Input**: `specs/005-component-designs/spec.md`, `plan.md`

## Phase 1: Foundational

- [x] T001 `Patient`, `PatientSex`, `PatientStatus`, `patientStatusLabel` in
      `apps/www/registry/medkit/lib/medkit.ts` with a test in `medkit.test.ts`
- [x] T002 `patient-banner` and `patient-table` build their record types on `Patient` and use
      `patientStatusLabel`

## Phase 2: User Story 1 - The cards design (P1)

- [x] T003 [US1] `PatientTableCards` with `variant`, `dense`, loading, empty, selection,
      actions in `apps/www/registry/medkit/patient-table-cards/patient-table-cards.tsx`
- [x] T004 [US1] Tests: identity facts, empty/loading, mouse and keyboard selection,
      `aria-current`, actions do not select, variants, dense, exported variants in
      `patient-table-cards.test.tsx`

## Phase 3: User Story 2 - Docs (P2)

- [x] T005 [US2] `designOf`/`design` fields, `designFamily`, `designsOf` and the cards entry
      in `apps/www/src/docs/registry.tsx`; demo in `apps/www/src/demos/patient-table-cards.tsx`
- [x] T006 [US2] Designs switcher in `apps/www/src/routes/components/$name.tsx`; nested links
      in `apps/www/src/components/components-sidebar.tsx`; badge in `routes/components/index.tsx`

## Phase 4: User Story 3 - The rule (P2)

- [x] T007 [US3] Constitution 1.2.0 bullet, `ui-design` rule 11 and checklist line, CLAUDE.md
      line, README "Looks and designs"

## Phase 5: Ship

- [x] T008 `apps/www/registry.json` entry; `packages/react/src/index.ts` export; changeset
- [x] T009 Lint, format, typecheck, tests, build, registry output; verify both docs pages live
