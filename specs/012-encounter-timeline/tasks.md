# Tasks: Encounter Timeline

**Input**: `specs/012-encounter-timeline/spec.md`, `plan.md`, `data-model.md`, `contracts/encounter-timeline.md`

Tests are part of every item (constitution: tests next to the source), so each story has a test task.

## Phase 1: Setup

- [x] T001 Confirm `badge`, `button`, `card`, `skeleton`, `toggle`, `toggle-group` exist in
      `apps/www/src/components/ui/`; create `apps/www/registry/medkit/encounter-timeline/`

## Phase 2: Foundational

- [x] T002 `EncounterKind`, `encounterKinds`, `encounterKindLabel`, `EncounterStatus`,
      `encounterStatuses`, `encounterStatusLabel`, `EncounterClinician`, `Encounter`
      (fields per `data-model.md` `Encounter.kind` and `Encounter.at` required,
      `Encounter.status` optional, `Encounter.clinician`, `Encounter.tags`),
      `EncounterDayGroup` and `groupEncountersByDay(encounters, order, timeZone)` (zone-based
      `day`/`label`, stable sort, trailing `unknown` group) in
      `apps/www/registry/medkit/lib/medkit.ts`
- [x] T003 Tests for the vocabularies and `groupEncountersByDay` (desc/asc, ties, zone
      boundary, unknown group, empty input) in `apps/www/registry/medkit/lib/medkit.test.ts`

## Phase 3: User Story 1 - Read a patient's history day by day (P1)

**Goal**: a `Card` region with `ol` of days, each `li` with an `h4` heading and a nested `ol`
of rows showing time, kind icon + word, title, summary, location, clinician; `order`,
`timeZone`.
**Independent test**: render the fixture; check the headings, order, rows and words; reverse
the order; move an event across midnight with a zone.

- [x] T004 [US1] `EncounterTimeline` root (`Card` region named by `title`, `data-slot`,
      `data-variant`, `data-dense`, `data-order`), `CardHeader`/`CardTitle`/`CardAction`,
      `EncounterDay` (`li`, sticky `h4`, `data-day`, nested `ol aria-labelledby`), decorative
      rule and markers, `EncounterItem` (`li data-kind`, `time` element or raw text, kind icon
      from `encounterKindIcon` + word, title, `line-clamp-2` summary with `title`, location
      with `MapPin`, clinician "name, role"), `order`, `timeZone` in
      `apps/www/registry/medkit/encounter-timeline/encounter-timeline.tsx`
- [x] T005 [US1] Tests: region name, day headings and order, nested lists, row content, kind
      words with icons, summary clamp, clinician with and without role, order asc, zone
      boundary, malformed `at` in the "Date unknown" group in
      `apps/www/registry/medkit/encounter-timeline/encounter-timeline.test.tsx`

## Phase 4: User Story 2 - See status and attention flags without colour (P1)

- [x] T006 [US2] Status badge from `encounterStatusLabel` with `encounterStatusTone`
      (`data-tone`, `data-status`, cancelled row muted, no line-through), "Needs attention"
      badge (`flaggedLabel`, abnormal classes, `CircleAlert`, `data-flagged`), tag badges in
      `encounter-timeline.tsx`
- [x] T007 [US2] Tests for each status word and tone, no word without a status, muted
      cancelled row, the flag badge only when `flagged`, tags in order in
      `encounter-timeline.test.tsx`

## Phase 5: User Story 3 - Open, filter and shorten the history (P2)

- [x] T008 [US3] `onSelect` (native `button` rows, focus ring), `filter` (before grouping;
      `[]` → `noMatchMessage`), `max` cap across days with "Show N more"/"Show less"
      (`aria-expanded`) in `encounter-timeline.tsx`
- [x] T009 [US3] Tests for click and keyboard selection, static rows without `onSelect`,
      filter dropping kinds and empty days, empty filter message, cap count and label, expand
      and collapse, `encounterKinds`/`encounterKindLabel`/`encounterKindIcon` exported in
      `encounter-timeline.test.tsx`

## Phase 6: User Story 4 - Fit the timeline to the screen (P2)

- [x] T010 [US4] `encounterTimelineVariants` (`default`, `plain`; `dense` key), dense one-line
      rows (time, icon + `sr-only` word, title, flag badge, status word) and smaller headings,
      `loading`/`loadingRows` skeleton with `aria-busy`, `emptyMessage`, `className` merge and
      prop forwarding in `encounter-timeline.tsx`
- [x] T011 [US4] Tests for every variant through the same queries, dense content, loading
      state, empty message, title/actions/forwarded props, the exported map in
      `encounter-timeline.test.tsx`

## Phase 7: Ship

- [x] T012 [P] Registry entry (deps `badge`, `button`, `card`, `skeleton`,
      `@medkit/medkit-utils`, `@medkit/medkit-theme`; category workflow) and the
      `medkit-utils` description in `apps/www/registry.json`
- [x] T013 [P] Demo in `apps/www/src/demos/encounter-timeline.tsx` (look switch, dense
      toggle, order switch, kind filter `ToggleGroup type="multiple"`, twelve fictional events
      across five days covering every kind, one flagged, one cancelled, tags, selection
      readout, `max` example, loading, empty)
- [x] T014 [P] Manifest entry (category workflow) in `apps/www/src/docs/registry.tsx`
- [x] T015 [P] Export in `packages/react/src/index.ts`; `.changeset/encounter-timeline.md`;
      README row, status count and "Next up" list; `ROADMAP.md` row 6 → live
- [x] T016 Prettier, lint, format:check, typecheck, tests, `registry:build`, `packages/react`
      build per `quickstart.md`

## Dependencies

- T002 → T003; T002 → T004 → T006 → T008 → T010; each test task follows its implementation
  task. T012–T015 parallel after T010; T016 last.

## Implementation strategy

MVP is Phase 3 (US1) on top of Phase 2; US2 is also P1 and lands before the interactions (US3)
and the looks (US4). Phases 3–6 edit the same two files, so they run in sequence; Phase 7
fans out.
