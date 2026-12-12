# Feature Specification: Lab Result Table (cards design)

**Feature Branch**: `016-lab-result-table-cards`

**Created**: 2026-12-12

**Status**: Implemented

**Input**: ROADMAP.md phase 2, row 10: "lab-result-table-cards (clinical): cards design of lab
results for phones and side panels: one card per test with value, range bar and flag word.
Shared type `LabResult`." A second **design** of `lab-result-table` (constitution "Designs",
`ui-design` rule 11), built like `patient-table-cards` (a grid of cards, selection through the
name button, an actions foot, two looks, dense) on the same `LabResult` record as the table, and
with the reference-range bar `vitals-card` draws.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Read results one card at a time (Priority: P1)

A patient on a portal, a nurse on a phone or a clinician with a results side panel next to the
chart wants the same laboratory results the table shows, but as cards: one card per test that
reads top to bottom (test, value, change, flag, reference) without horizontal scrolling. Cards
are grouped under their panel (complete blood count, basic metabolic panel) with the panel's
collected time, specimen and laboratory in a heading, exactly as the table's heading rows say
it. A critical result stands out by its words ("Critical high" with an icon and a spoken
"Critical result") and a tinted card, never by colour alone.

**Why this priority**: On a 375 px screen the five-column table does not fit; the cards design
is what makes lab results usable there and in narrow panels. Without it the consumer would
re-layout the table by hand and lose the shared vocabulary, the words-not-colour rules and the
one-record-two-designs promise.

**Independent Test**: Render fictional results from two panels and one without a panel; check
that there is one section per panel with the heading text "Complete blood count · Collected
12 Dec 2026, 08:30 · Whole blood · Central lab", one card per result in input order, and that
each card shows the test name, the code, the value with its unit, the change, the flag word
and the reference text; check that the critical card carries the words "Critical high",
"Critical result" and the critical tone and tint.

**Acceptance Scenarios**:

1. **Given** results from several panels, **When** the cards render grouped by panel, **Then**
   there is one section per panel in order of first appearance (results without a panel
   last under "Other results"), each with a heading that reads the panel name, "Collected
   <date, time>" when known, the specimen and the laboratory when present, and a grid of one
   card per result in input order.
2. **Given** a result with a numeric value, unit, previous value and a range with low and
   high bounds, **When** its card renders, **Then** it shows the test name, the code in
   monospace, the value large with the unit after it, the signed change ("+0.8"), the flag
   word, a small reference bar with the normal band and a marker at the value, and the range
   text ("12–16") under the bar.
3. **Given** a result with a string value ("See note"), **When** its card renders, **Then**
   the value shows verbatim without a unit, without a change, and without a bar; a range
   given as text ("70–99 fasting") shows the text only, with no bar.
4. **Given** a result flagged critical, **When** its card renders, **Then** the flag reads
   "Critical high" / "Critical low" in the critical tone with a warning icon, the card is
   described by the hidden sentence "Critical result", and the card's border and surface are
   tinted in the critical tone; Low/High/Abnormal are in the abnormal tone; Normal is muted.
5. **Given** a result whose status is not final, **When** its card renders, **Then** a badge
   shows the status word (Preliminary, Corrected, Cancelled); a cancelled card is muted and
   shows no flag word, its value verbatim ("Not resulted").
6. **Given** a result with a note, **When** its card renders (not dense), **Then** the note
   sits at the foot of the card in muted text.

---

### User Story 2 - Pick a result and act on it (Priority: P2)

A clinician taps a card to open the result's history or details, and uses an action on the
card (Acknowledge, Trend) without that tap selecting the card. The selected card is marked.
Keyboard users reach each card's name with Tab and pick it with Enter or Space.

**Why this priority**: Selection and actions are what make the cards a working results
screen rather than a printout; the base table has both and a consumer swapping designs
expects them to carry over unchanged.

**Independent Test**: Render with `onSelect` and `selectedId`; click a card's name and check
the handler receives that result; Tab to another card's name, press Enter, check the handler;
check the selected card is marked as current; render actions and check a click on an action
calls its handler and not `onSelect`.

**Acceptance Scenarios**:

1. **Given** `onSelect`, **When** the user clicks anywhere on a card (its name is a button
   that covers the card), **Then** `onSelect` receives that result; **Given** no `onSelect`,
   **Then** there are no buttons in the cards.
2. **Given** `onSelect`, **When** the user tabs to a card's name and presses Enter or Space,
   **Then** `onSelect` receives that result and the focus ring is visible around the card.
3. **Given** `selectedId` matching a result's id, **When** the cards render, **Then** that card
   is marked as the current one and styled as selected; the others are not.
4. **Given** `renderActions`, **When** the user clicks an action at the foot of a card,
   **Then** the action's handler runs and `onSelect` is not called.
5. **Given** panel headings, **When** the user clicks a heading, **Then** nothing is selected.

---

### User Story 3 - Fit the cards into the screen (Priority: P2)

A consumer drops the cards into a card, a sheet or a dashboard tile, picks a framed or flat
look, and turns on a dense mode for a long report on a small screen (value and flag on one
line, no bar, no note). They can also show every result as one grid without panel headings.

**Why this priority**: The looks and density are what let one item serve a portal page and a
busy side panel; without them the consumer forks the file.

**Independent Test**: Render with each variant and check the same cards, words and headings
appear; render with `dense` and check the note and bar are gone while the value, unit, change,
flag and status words stay; render with `groupBy="none"` and check there are no headings and
one grid.

**Acceptance Scenarios**:

1. **Given** `variant="default"` (or none), **Then** the cards are framed (border, card
   surface); **Given** `variant="plain"`, **Then** the cards are flat tiles with a hairline
   and no card surface; in both, every card, word and heading is identical.
2. **Given** `dense`, **When** the cards render, **Then** each card is smaller, the value and
   flag sit on one line, there is no reference bar (the range text stays) and no note; the
   status badge, the change and the critical cue words stay.
3. **Given** `groupBy="none"`, **Then** there are no panel sections or headings and all cards
   sit in one grid in input order.
4. **Given** `loading`, **Then** placeholder cards (`loadingCards`, default 6) show and the
   list is marked busy; **Given** no results and not loading, **Then** `emptyMessage`
   (default "No results") shows inside the list.
5. **Given** `label`, **Then** it is the accessible name of the list (default "Lab results");
   extra props land on the root and `className` is merged.

---

### Edge Cases

- A result without an id: the card still renders (keyed by test and index) but can never be
  the selected one.
- A range with only `low` or only `high`: the text reads "≥ 10" / "≤ 1.2" and no bar is
  drawn (the bar needs both bounds to place the band).
- A numeric value outside the drawn span: the marker is clamped to the end of the track.
- `low` equal to or greater than `high`: no bar, text only.
- A cancelled result with a flag: the flag is withheld, as in the table.
- A result with `previous` equal to `value`: the change reads "±0".
- Results with no panel at all and `groupBy="panel"`: one section headed "Other results".
- An empty `results` array with `loading`: placeholders win over the empty message.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The item MUST accept the shared `LabResult[]` from `medkit-utils` unchanged
  and render one card per result; the record type MUST NOT change.
- **FR-002**: With `groupBy="panel"` (default) the item MUST group results through the shared
  `groupLabResults` helper into one section per panel, in order of first appearance, with
  results lacking a panel last under "Other results"; each section MUST have a heading that
  reads the panel name, then "Collected <formatted time>" when the panel has a collected
  time, the specimen and the laboratory when present, separated by a middle dot, with the
  same words as the base table's heading row; with `groupBy="none"` there MUST be no
  sections or headings.
- **FR-003**: The cards MUST be a list (`ul`/`li`) with an accessible name from `label`
  (default "Lab results"), laid out as a grid: one column on narrow screens, two from the
  medium breakpoint, three from the large one.
- **FR-004**: Each card MUST show the test name, the code (monospace) when present, the value
  (numbers formatted through the shared `formatLabValue`, strings verbatim) with the unit
  after a numeric value, the signed change through `formatLabDelta` when both values are
  numbers (with the hidden word "Change"), the flag word through `labFlagLabel` in the tone
  of `labFlagStatus` (normal muted; abnormal in the abnormal tone; critical in the critical
  tone with a warning icon and a hidden "Critical result" sentence that describes the card),
  and the reference text through `formatLabRange` when a range is given.
- **FR-005**: When the value is a number and the range has numeric `low` and `high` with
  `low < high`, the card MUST draw a reference bar: a muted track, the normal band between
  the bounds, and a marker at the value's position clamped to the ends, decorative and hidden
  from assistive technology; the words (value, flag, range text) carry the meaning. No bar
  for string values, text ranges, single-bounded ranges or in dense mode.
- **FR-006**: A status other than final MUST show as a badge with the word from
  `labResultStatusLabel`; a cancelled card MUST be muted and MUST NOT show a flag.
- **FR-007**: A critical card MUST be tinted (border and surface in the critical tone) in
  addition to its words and icon; no colour MUST ever be the only cue.
- **FR-008**: The note MUST show at the foot of the card when present and not dense.
- **FR-009**: With `onSelect`, each card's name MUST be a button that covers the card and
  reports the result on click, Enter or Space, with a visible focus ring around the card;
  `selectedId` MUST mark the matching card as current; without `onSelect` the cards MUST
  contain no selection buttons.
- **FR-010**: `renderActions(result)` MUST render at the foot of the card above the selection
  layer so that clicks on actions never select the card.
- **FR-011**: The item MUST NOT sort; cards keep input order inside each panel.
- **FR-012**: `variant` (`default` | `plain`) from an exported `labResultTableCardsVariants`
  map MUST change surfaces, rules and spacing only; `dense` MUST shrink the cards, put the
  value and the flag on one line and drop the bar and the note while keeping every word.
- **FR-013**: `loading` MUST show `loadingCards` placeholder cards (default 6) and mark the
  list busy; an empty list MUST show `emptyMessage` (default "No results").
- **FR-014**: Times MUST be formatted through the shared `formatDateTime` with the optional
  `timeZone`, so tests are stable.
- **FR-015**: The root MUST carry `data-slot="lab-result-table-cards"`, `data-variant`,
  `data-dense` (when dense) and `aria-busy` (when loading), forward extra props and merge
  `className`.
- **FR-016**: The item MUST ship with tests, a registry entry, a docs page declared as the
  "Cards" design of `lab-result-table` (and "Table" declared on the base), a demo with the
  base demo's fictional results, an npm export, a changeset, a README row and the roadmap
  row flipped to live.

### Key Entities

- **LabResult** (shared, unchanged): id, test, code, value (number | string), unit, range
  { low, high, text }, flag, status, collectedAt, resultedAt, previous, note, panel, specimen,
  lab.
- **LabPanel** (shared, unchanged): name (or null), collectedAt, specimen, lab, results; one
  per section.
- **Card**: the presentation of one result: name, status badge, value line, change, flag,
  reference bar, range text, note, actions.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: On a 375 px wide screen every result is readable without horizontal scrolling,
  one card per row, with its value, flag word and reference text visible.
- **SC-002**: A consumer swaps `LabResultTable` for `LabResultTableCards` by changing the
  import and the component name only; the data, `selectedId`, `onSelect`, `groupBy`,
  `timeZone`, `loading`, `emptyMessage`, `variant` and `dense` props carry over unchanged.
- **SC-003**: Every critical result is identifiable with colour removed (word, icon and the
  hidden "Critical result" sentence) in 100% of cases; every flag has a word.
- **SC-004**: The same test suite passes for every variant; keyboard-only users can select any
  card and trigger any action.
- **SC-005**: All repository gates (lint, format, typecheck, tests, registry build, npm bundle)
  pass and `public/r/lab-result-table-cards.json` is produced.

## Assumptions

- The reference bar needs both numeric bounds; single-bounded ranges show text only
  (`vitals-card` pads such ranges, but a lab range has no critical limits to anchor the
  padding, and the words already carry the meaning). The drawn span is the normal band padded
  by half its width on each side, as `vitals-card` does without critical limits.
- The bar is decorative (`aria-hidden`): the value, flag word and range text next to it say
  everything it draws, so no `role="img"` label is added (the table has none either).
- Dense keeps the range text (it is one short line) and drops only the bar and the note.
- The docs preview frame already offers a Mobile (375 px) viewport, so the demo does not embed
  its own narrow block (the grid breakpoints are media queries and would not collapse inside a
  narrow box at desktop width).
- The demo uses the base demo's fictional CBC + BMP results verbatim and offers a variant
  switch, dense toggle, grouping switch, selection readout, actions and loading/empty tiles.
- No sorting: the table has it; a cards grid keeps input order (the consumer sorts the array).
- The "Other results" heading reuses the base's wording as its own exported constant,
  `ungroupedPanelCardsLabel` (a different name, so the npm bundle's re-exports do not
  collide with the table's `ungroupedPanelLabel`), and each file stays standalone after
  install.
