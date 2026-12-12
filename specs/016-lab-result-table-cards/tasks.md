# Tasks: Lab Result Table (cards design)

**Input**: `specs/016-lab-result-table-cards/spec.md`, `plan.md`, `research.md`,
`data-model.md`, `contracts/lab-result-table-cards.md`

## Phase 1: Setup

- [x] T001 Confirm `badge`, `skeleton`, `toggle`, `toggle-group` exist in
      `apps/www/src/components/ui/`; create `apps/www/registry/medkit/lab-result-table-cards/`

## Phase 2: Foundational

- [x] T002 `labResultTableCardsVariants` cva map (`default`, `plain`; `dense`),
      `LabResultTableCardsVariant`, `LabResultTableCardsProps` (every prop and default per
      `data-model.md` `LabResultTableCardsProps`), `ungroupedPanelCardsLabel`, the tone class maps
      and `rangeBarGeometry` (per `data-model.md` `rangeBarGeometry`: null without a numeric
      value or both bounds with `low < high`; band at 25–75 %; marker clamped 0–100) in
      `apps/www/registry/medkit/lab-result-table-cards/lab-result-table-cards.tsx`

## Phase 3: User Story 1 - Read results one card at a time (P1)

- [x] T003 [US1] `LabResultTableCards` root (`data-slot`, `data-variant`, `data-dense`,
      `aria-busy`, merged `className`, forwarded props), panel `section`s with `h3` headings
      (name or `ungroupedPanelCardsLabel`, "Collected <formatDateTime>", specimen, lab) and a named
      `ul` each (`groupBy="panel"`) or one named `ul` (`groupBy="none"`); `LabResultCard`
      with name row (test, code mono, status badge), value line (value, unit, hidden "Change" + delta), flag line (icon + word in tone, hidden "Critical result" via
      `aria-describedby`), decorative bar from `rangeBarGeometry`, range text, note; critical
      tint, cancelled muted with flag withheld; per `contracts/lab-result-table-cards.md` in
      `apps/www/registry/medkit/lab-result-table-cards/lab-result-table-cards.tsx`
- [x] T004 [US1] Tests: sections and heading text, cards per panel in input order, card
      facts (test, code, value, unit, change, flag word, range text), string value without
      unit/change/bar, text and single-bounded ranges without a bar, bar present on two-bounded
      numeric ranges and hidden from AT, flag tones, critical words/icon/description/tint,
      status badges, cancelled muted without flag, note, `groupBy="none"`, `rangeBarGeometry`
      values in `apps/www/registry/medkit/lab-result-table-cards/lab-result-table-cards.test.tsx`

## Phase 4: User Story 2 - Pick a result and act on it (P2)

- [x] T005 [US2] `onSelect` name button covering the card with the focus ring around the
      card, `selectedId` → `data-state="selected"` + `aria-current`, `renderActions` foot
      above the selection layer in `lab-result-table-cards.tsx`
- [x] T006 [US2] Tests: no buttons without `onSelect`, click selects, Tab + Enter/Space
      selects, selected card marked, action click does not select, heading click does not
      select in `lab-result-table-cards.test.tsx`

## Phase 5: User Story 3 - Fit the cards into the screen (P2)

- [x] T007 [US3] Variant surfaces (`default` framed, `plain` hairline tiles), dense layout
      (value + flag on one line, no bar, no note), loading skeleton cards (`loadingCards`),
      empty `li` with `emptyMessage`, `label` naming in `lab-result-table-cards.tsx`
- [x] T008 [US3] Tests: every variant through the same queries (cards, words, headings,
      critical cues), dense, loading, empty, label, forwarded props and merged `className`,
      exported variant map in `lab-result-table-cards.test.tsx`

## Phase 6: Docs, registry and release

- [x] T009 [P] Registry entry (badge, skeleton, `@medkit/medkit-utils`, `@medkit/medkit-theme`;
      clinical) in `apps/www/registry.json`
- [x] T010 [P] Demo in `apps/www/src/demos/lab-result-table-cards.tsx` (results copied from
      the base demo; look, dense and grouping switches, selection readout, Open action,
      loading and empty tiles; `timeZone="Asia/Manila"`)
- [x] T011 Manifest entry with `designOf: 'lab-result-table'`, `design: 'Cards'` and
      `design: 'Table'` on the base entry in `apps/www/src/docs/registry.tsx`
- [x] T012 [P] Export in `packages/react/src/index.ts`; `.changeset/lab-result-table-cards.md`;
      README row after `lab-result-table`, status count Eighteen, Roadmap sentence (phase 2
      complete, phase 3 in ROADMAP.md); `ROADMAP.md` row 10 → live

## Phase 7: Polish

- [x] T013 Prettier on touched files, lint, format:check, typecheck, tests, `registry:build`,
      `packages/react` build per `quickstart.md`; mark every task done

## Dependencies

- T001 → T002 → T003 → T005 → T007; each test task follows its implementation task
  (T004 after T003, T006 after T005, T008 after T007).
- T009–T012 after T007 (the demo and docs use the final props); T009, T010 and T012 in
  parallel, T011 after T010 (imports the demo); T013 last.

## Implementation strategy

- MVP is Phase 3: grouped, worded cards are useful on their own (a read-only portal view).
- Phases 4 and 5 add behaviour and looks without changing the markup of Phase 3.
