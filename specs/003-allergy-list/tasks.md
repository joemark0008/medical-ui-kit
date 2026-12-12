# Tasks: Allergy List

**Input**: `specs/003-allergy-list/spec.md`, `plan.md`

## Phase 1: Setup

- [x] T001 Confirm `card`, `badge`, `button`, `skeleton` exist in `apps/www/src/components/ui/`
      (all already added by earlier items; nothing to install)

## Phase 2: Foundational

- [x] T002 Types (`AllergyEntry`, `AllergyStatus`, severity/verification unions), the severity
      table (`severityRank`, labels, token classes) and pure `sortAllergies` in
      `apps/www/registry/medkit/allergy-list/allergy-list.tsx`
- [x] T003 Tests for `sortAllergies` (severity order, stable within severity, refuted last,
      `sort="none"`) in `apps/www/registry/medkit/allergy-list/allergy-list.test.tsx`

## Phase 3: User Story 1 - See what the patient must not be given (P1)

- [x] T004 [US1] `AllergyItem` row (allergen, category, Intolerance badge, severity word with
      token colour, reactions, onset/verification/recorded meta, note; critical/abnormal
      prominence; refuted de-emphasis) and `AllergyList` card with `ul` in
      `apps/www/registry/medkit/allergy-list/allergy-list.tsx`
- [x] T005 [US1] Tests: order, prominence classes, severity words, reactions inside the row,
      intolerance label, refuted/unconfirmed words in
      `apps/www/registry/medkit/allergy-list/allergy-list.test.tsx`

## Phase 4: User Story 2 - Tell "no known allergies" from "not assessed" (P1)

- [x] T006 [US2] `status` prop with default inference, `none` and `unknown` statements with
      icons and words, `recordedAt`/`recordedBy` in
      `apps/www/registry/medkit/allergy-list/allergy-list.tsx`
- [x] T007 [US2] Tests: both statements, distinct text, default inference, hidden when entries
      exist, hidden while loading in `apps/www/registry/medkit/allergy-list/allergy-list.test.tsx`

## Phase 5: User Story 3 - Fit the list into a banner or a side panel (P2)

- [x] T008 [US3] `dense` mode (no card, one line per entry, truncated reactions with `title`),
      `max` with "Show N more"/"Show less" (`aria-expanded`), `onSelect` rows as buttons,
      `loading`/`loadingRows`, `actions`, `title` in
      `apps/www/registry/medkit/allergy-list/allergy-list.tsx`
- [x] T009 [US3] Tests: dense line count, show-more counts and toggle, onSelect via click and
      keyboard, non-interactive without handler, loading busy marker in
      `apps/www/registry/medkit/allergy-list/allergy-list.test.tsx`

## Phase 6: Ship

- [x] T010 Add `allergy-list` to `apps/www/registry.json` (category patient; depends on card,
      badge, button, skeleton, `@medkit/medkit-utils`, `@medkit/medkit-theme`)
- [x] T011 [P] Demo (fictional data, full and dense side by side) in
      `apps/www/src/demos/allergy-list.tsx`
- [x] T012 [P] Manifest entry in `apps/www/src/docs/registry.tsx`; README components table and
      roadmap
- [x] T013 [P] Export in `packages/react/src/index.ts` and changeset `.changeset/allergy-list.md`
- [x] T014 Lint, format, typecheck, tests, build, registry output check; verify the docs page in
      the live dev container; install from the live registry into a scratch consumer

## Dependencies

- T002 → T004 → T006 → T008 (same file, sequential). Tests follow their task.
- T010–T013 after T008; T011–T013 are parallel. T014 last.

## Implementation Strategy

MVP is Phases 2–4 (sorted, prominent list plus the two explicit states). Phase 5 adds the
banner fit. Ship together as one item.
