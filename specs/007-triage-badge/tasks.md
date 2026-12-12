# Tasks: Triage Badge

**Input**: `specs/007-triage-badge/spec.md`, `plan.md`, `data-model.md`, `contracts/triage-badge.md`

## Phase 1: Setup

- [x] T001 Confirm `badge`, `table`, `toggle`, `toggle-group` exist in `apps/www/src/components/ui/`
      and `class-variance-authority` is installed in `apps/www` and `packages/react`; create
      `apps/www/registry/medkit/triage-badge/`

## Phase 2: Foundational

- [x] T002 Shared vocabulary in `apps/www/registry/medkit/lib/medkit.ts`: `TriageLevel`,
      `TriageStatus`, `triageLevels`, `triageLevelLabel` (`data-model.md` triageLevelLabel table)
      and `triageLevelStatus` (`data-model.md` triageLevelStatus table), documented as
      presentation defaults
- [x] T003 Tests for the vocabulary (every level has a word and a status; mapping values) in
      `apps/www/registry/medkit/lib/medkit.test.ts`

## Phase 3: User Story 1 - Read acuity at a glance (P1)

**Goal**: badge shows number + word, status tone per level, accessible name.
**Independent test**: render levels 1-5; each shows the number and ESI word; `data-status`
critical/critical/abnormal/normal/normal; `aria-label` "Triage level N, Word"; `title`
"ESI level N, Word".

- [x] T004 [US1] `TriageBadge` root on `Badge` with `data-slot`, `data-level`, `data-status`,
      `aria-label`, `title` (`data-model.md` TriageScale.name default "ESI") and the number and
      word children in `apps/www/registry/medkit/triage-badge/triage-badge.tsx`, per
      `contracts/triage-badge.md`
- [x] T005 [US1] Tests for every level (word, status, accessible name, title) in
      `apps/www/registry/medkit/triage-badge/triage-badge.test.tsx`

## Phase 4: User Story 2 - Use a local triage scale (P2)

**Goal**: `scale` overrides words and name; missing words fall back.
**Independent test**: Manchester scale renders its words and name; a partial scale falls back
to ESI words for missing levels; status unchanged.

- [x] T006 [US2] `TriageScale` type (`data-model.md` TriageScale.labels, TriageScale.name) and
      the fallback rules in `apps/www/registry/medkit/triage-badge/triage-badge.tsx`
- [x] T007 [US2] Tests for custom words, custom name, partial scale fallback, empty name
      fallback in `apps/www/registry/medkit/triage-badge/triage-badge.test.tsx`

## Phase 5: User Story 3 - Fit the badge into boards and tables (P2)

**Goal**: `variant` (default/solid/outline), `dense`, `showLabel`, forwarded props.
**Independent test**: every variant keeps the same text and accessible name and reports
`data-variant`; dense sets `data-dense`; `showLabel=false` hides the word visually and keeps the
label; `className` and extra attributes land on the root.

- [x] T008 [US3] `triageBadgeVariants` cva map (variant × status compound tones, dense), `showLabel`
      with `sr-only`, `className` merge and rest props in
      `apps/www/registry/medkit/triage-badge/triage-badge.tsx`
- [x] T009 [US3] Tests for every variant through the same queries, dense, showLabel, forwarded
      props, exported map, no role/tabindex in
      `apps/www/registry/medkit/triage-badge/triage-badge.test.tsx`

## Phase 6: Ship

- [x] T010 [P] Registry entry (`registryDependencies`, `dependencies`, `categories` per
      `contracts/triage-badge.md`) and the `medkit-utils` description in `apps/www/registry.json`
- [x] T011 [P] Demo: five levels, look switch, dense toggle, all three looks strip, worklist
      table with an Acuity column, Manchester custom scale, fictional names in
      `apps/www/src/demos/triage-badge.tsx`
- [x] T012 [P] Manifest entry (category workflow, description, dependsOn, usage, props) in
      `apps/www/src/docs/registry.tsx`
- [x] T013 [P] Export line in `packages/react/src/index.ts`; changeset
      `.changeset/triage-badge.md` (minor); README components row and status count;
      `ROADMAP.md` row 1 status → live
- [x] T014 Prettier on touched files, lint, format:check, typecheck, tests, `registry:build`
      output check, `packages/react` build per `quickstart.md`

## Dependencies

- T002 → T003; T002 → T004 → T006 → T008 (same file, sequential); each test task follows its
  implementation task. T010–T013 parallel after T008; T014 last.
- MVP: Phase 3 alone gives a usable ESI badge.
