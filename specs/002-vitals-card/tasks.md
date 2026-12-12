# Tasks: Vitals Card

**Input**: `specs/002-vitals-card/spec.md`, `plan.md`

## Phase 1: Setup

- [x] T001 Add shadcn `card` to `apps/www/src/components/ui/` with the pinned CLI
- [x] T002 Add `formatDateTime` to `apps/www/registry/medkit/lib/medkit.ts` with tests

## Phase 2: User Story 1 - Read the latest vital signs (P1)

- [x] T003 [US1] Definitions table, formatting, `VitalSign` tile and `VitalsCard` with loading
      and empty states in `apps/www/registry/medkit/vitals-card/vitals-card.tsx`
- [x] T004 [US1] Tests for rendering, formatting, empty, loading, unknown kinds

## Phase 3: User Story 2 - Spot abnormal and critical values (P2)

- [x] T005 [US2] `assessVital` with low/high/critical flags and blood-pressure worst-of
- [x] T006 [US2] Tests for each status, token classes and the BP rule

## Phase 4: User Story 3 - Use my own ranges (P3)

- [x] T007 [US3] Per-reading `range`/`status` and card-level `definitions` overrides
- [x] T008 [US3] Tests for the three override paths

## Phase 5: Ship

- [x] T009 Add the item to `apps/www/registry.json` (depends on `@medkit/medkit-theme`)
- [x] T010 [P] Demo in `apps/www/src/demos/vitals-card.tsx` (fictional data)
- [x] T011 [P] Manifest entry in `apps/www/src/docs/registry.tsx`; README table and roadmap
- [x] T012 lint, format, typecheck, test, build; verify `public/r/vitals-card.json`
