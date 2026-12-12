# Tasks: Problem List

**Input**: `specs/009-problem-list/spec.md`, `plan.md`, `data-model.md`, `contracts/problem-list.md`

Tests are part of every item (constitution: tests next to the source), so each story has a test task.

## Phase 1: Setup

- [x] T001 Confirm `badge`, `button`, `card`, `skeleton`, `toggle`, `toggle-group` exist in
      `apps/www/src/components/ui/`; create `apps/www/registry/medkit/problem-list/`

## Phase 2: Foundational

- [x] T002 `Problem` (fields per `data-model.md` `Problem.code`, `Problem.onset`,
      `Problem.status` default active, `Problem.severity`), `ProblemStatus`, `ProblemSeverity`,
      `problemStatusLabel`, `problemStatusOrder`, `problemSeverityLabel`, `problemOnsetDate`
      (ISO-date rule per `data-model.md`), `sortProblems` in `apps/www/registry/medkit/lib/medkit.ts`
- [x] T003 Tests for the vocabularies, `problemOnsetDate` and `sortProblems` in
      `apps/www/registry/medkit/lib/medkit.test.ts`

## Phase 3: User Story 1 - Read the problem list (P1)

**Goal**: grouped, counted, sorted rows with name, code, onset and severity in words.
**Independent test**: render the fixture; check headings with counts, row text, sort order.

- [x] T004 [US1] `ProblemList` root (region, title, summary, actions), status groups as
      sections with counted headings and labelled lists, `ProblemItem` with name, code
      (`problemCode`), onset (`formatProblemOnset`), severity word in
      `apps/www/registry/medkit/problem-list/problem-list.tsx`
- [x] T005 [US1] Tests: group order, heading counts, code text, onset text (dated and free),
      severity words and tone, sort within group, header summary in
      `apps/www/registry/medkit/problem-list/problem-list.test.tsx`

## Phase 4: User Story 2 - Understand the record's context (P2)

- [x] T006 [US2] "Recorded by" line and note; dense one-line row and frameless dense root in
      `problem-list.tsx`
- [x] T007 [US2] Tests for the context line, note, dense omission and `data-dense` in
      `problem-list.test.tsx`

## Phase 5: User Story 3 - State the absence of problems honestly (P1)

- [x] T008 [US3] `status` (`known` | `none` | `unknown`) with the "No active problems"
      statement (+ `recordedAt`/`recordedBy`), the "Problems not assessed" statement, loading
      skeleton and `aria-busy` in `problem-list.tsx`
- [x] T009 [US3] Tests for none (with recorded line), unknown, empty-without-status, loading in
      `problem-list.test.tsx`

## Phase 6: User Story 4 - Fit the list into cards, sheets and panels (P2)

- [x] T010 [US4] `problemListVariants` (`default`, `plain`, `striped`; dense key), `max` with
      Show more/less, `onSelect` rows as buttons, `groupBy="none"`, `now` prop in
      `problem-list.tsx`
- [x] T011 [US4] Tests for every variant through the same queries, striped rows, max, onSelect
      by click and keyboard, groupBy none order, forwarded props, exported map in
      `problem-list.test.tsx`

## Phase 7: Ship

- [x] T012 [P] Registry entry and the `medkit-utils` description in `apps/www/registry.json`
- [x] T013 [P] Demo in `apps/www/src/demos/problem-list.tsx` (look switch, dense toggle,
      grouping switch, max, selection readout, none/unknown/loading)
- [x] T014 [P] Manifest entry (category clinical) in `apps/www/src/docs/registry.tsx`
- [x] T015 [P] Export in `packages/react/src/index.ts`; `.changeset/problem-list.md`; README
      row and status count; `ROADMAP.md` row 3 → live
- [x] T016 Prettier, lint, format:check, typecheck, tests, `registry:build`, `packages/react`
      build per `quickstart.md`

## Dependencies

- T002 → T003; T002 → T004 → T006 → T008 → T010; each test task follows its implementation
  task. T012–T015 parallel after T010; T016 last.

## Implementation strategy

MVP is Phase 3 (US1) on top of Phase 2; US3 is also P1 and lands before the looks (US4).
Phases 3–6 edit the same two files, so they run in sequence; Phase 7 fans out.
