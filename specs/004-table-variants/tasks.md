# Tasks: Component variants (patient table first)

**Input**: `specs/004-table-variants/spec.md`, `plan.md`

## Phase 1: Setup

- [x] T001 Confirm `class-variance-authority` is installed in `apps/www` and `packages/react`
      and that `toggle`/`toggle-group` exist in `apps/www/src/components/ui/` (all present)

## Phase 2: User Story 1 - Pick the table look (P1)

- [x] T002 [US1] `patientTableVariants` (`default`, `plain`, `striped`, `grid`), `rowVariant`,
      `variant` prop, `data-variant` in `apps/www/registry/medkit/patient-table/patient-table.tsx`
- [x] T003 [US1] Tests: data attributes and frame classes per variant; same headers and row
      count in every variant in `apps/www/registry/medkit/patient-table/patient-table.test.tsx`

## Phase 3: User Story 2 - Dense rows (P2)

- [x] T004 [US2] `dense` variant key, `data-dense`, avatar/sex/DOB omitted in
      `apps/www/registry/medkit/patient-table/patient-table.tsx`
- [x] T005 [US2] Tests: dense keeps the facts and drops the extras in
      `apps/www/registry/medkit/patient-table/patient-table.test.tsx`

## Phase 4: User Story 3 - The convention (P2)

- [x] T006 [US3] Rule 10 and checklist line in `.claude/skills/ui-design/SKILL.md`
- [x] T007 [US3] Test that `patientTableVariants` is exported and usable standalone

## Phase 5: Ship

- [x] T008 `dependencies: ["class-variance-authority"]` and description in `apps/www/registry.json`
- [x] T009 [P] Demo switch in `apps/www/src/demos/patient-table.tsx`
- [x] T010 [P] Props, usage and description in `apps/www/src/docs/registry.tsx`; README row
- [x] T011 [P] Changeset `.changeset/patient-table-variants.md`
- [x] T012 Lint, format, typecheck, tests, build, registry output check; verify the docs page
      in the live dev container

## Dependencies

- T002 → T004 (same file). T003/T005/T007 follow their task. T008–T011 parallel; T012 last.
