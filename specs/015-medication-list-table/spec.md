# Feature Specification: Medication List (table design)

**Feature Branch**: `015-medication-list-table`

**Created**: 2026-12-12

**Status**: Implemented

**Input**: ROADMAP.md phase 2, row 9: "medication-list-table (clinical): table design of the
medication list for MAR-style screens: same `Medication[]`, columns for dose/route/frequency,
sortable. Shared type `Medication`." A second **design** of `medication-list` (constitution
"Designs", `ui-design` rule 11), built like `lab-result-table` (grouped bodies with heading
rows) and `patient-table` (sorting, selection, actions column, four looks, dense).

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Review the orders as a grid (Priority: P1)

A pharmacist reconciling a chart, a nurse on a medication administration record (MAR) screen
or a physician reviewing a long list wants the same medications the card list shows, but laid
out as columns: Medication, Dose, Route, Frequency, Indication, Prescriber, Started, Stopped,
Status. Columns line the doses and routes up so the eye can scan down them, which a list of
sentences cannot do. Rows are grouped by status (active, as needed, held, discontinued) under a
heading row that names the group and counts its rows; high-alert medications say "High alert".

**Why this priority**: A MAR or reconciliation screen is read column-wise ("which orders are
IV?", "what stopped this week?"); without the table design the consumer would re-implement
the list by hand and lose the shared vocabulary and the words-not-colour rules.

**Independent Test**: Render fictional medications with every status, one high-alert entry and
one note; check the nine column headers, that each row shows the facts under the right column
with dates as "12 Apr 2026", that the group heading rows read "Active (2)", "As needed (1)",
"Held (1)", "Discontinued (1)" in that order, and that "High alert" and "Held" are words.

**Acceptance Scenarios**:

1. **Given** medications with mixed statuses, **When** the table renders, **Then** the rows
   sit in one body per status in the order active, as needed, held, discontinued, each body
   opening with a heading row that shows the status word and the row count; empty statuses
   have no body.
2. **Given** a medication with dose, route, frequency, indication, prescriber, start and stop
   dates, **When** its row renders, **Then** each fact is in its own column and the dates read
   "12 Apr 2026"; a missing fact leaves a dash with an accessible label, never a blank cell
   without a name.
3. **Given** a high-alert medication, **When** its row renders, **Then** the Medication cell
   shows the words "High alert" with an icon in the critical tone.
4. **Given** a held medication, **When** its row renders, **Then** its Status cell says "Held"
   with an icon in the abnormal tone; discontinued says "Discontinued" in muted text; active
   says "Active"; as-needed says "As needed". Colour is never the only cue.
5. **Given** a medication with a note, **When** its row renders (not dense), **Then** the note
   sits under the name in the Medication cell.

---

### User Story 2 - Sort, select and act on rows (Priority: P2)

A reviewer sorts by medication name or by the start date to find what changed recently, picks
a row to open the order, and uses an action in the row (hold, discontinue, edit) without the
row itself being selected. Keyboard users do the same with Tab, Enter and Space.

**Independent Test**: Render with sorting on; click "Medication" and check the rows inside
each group reorder and the header reports the direction; render with `onSelect` and
`selectedId` and check click, Enter and Space report the medication and the selected row is
marked; render with `renderActions` and check a click inside the actions cell does not select.

**Acceptance Scenarios**:

1. **Given** sorting on (default), **When** the Medication header is activated, **Then** rows
   sort by name ascending inside each group, a second activation flips to descending, the
   header announces the direction, and `onSortChange` receives the sort.
2. **Given** a sort on Started or Stopped, **When** some rows have no date, **Then** those rows
   go last in both directions.
3. **Given** a sort on Status with `groupBy: 'none'`, **When** rows sort, **Then** they follow
   the status order (active, as needed, held, discontinued) ascending.
4. **Given** `onSelect`, **When** a row is clicked or focused and Enter or Space is pressed,
   **Then** the handler receives the medication; the row with `selectedId` is marked selected;
   heading rows are never selectable.
5. **Given** `renderActions`, **When** an action inside the Actions column is clicked, **Then**
   the row is not selected.

---

### User Story 3 - Fit the table into the screen (Priority: P2)

The same table sits as a framed card on a chart, as a plain embed inside a sheet, as zebra rows
on a long pharmacy review, or as the classic grid with column rules. A consumer picks the look,
turns on dense one-line rows, hides columns the screen has no room for, adds a caption, and
gets honest loading, empty and "not reconciled" states.

**Independent Test**: Render each look with the same data and check the headers, bodies, rows
and words are identical; render dense and check the note and the Indication column are gone;
render with `columns` and check hidden headers are absent while Medication and Status remain;
render loading, empty, `status="none"` and `status="unknown"`.

**Acceptance Scenarios**:

1. **Given** each look (`default`, `plain`, `striped`, `grid`), **When** the table renders,
   **Then** the column headers, group bodies, rows and status words are identical and the root
   reports the look.
2. **Given** `dense`, **When** the table renders, **Then** rows are one line: no note, and the
   Indication column is left out unless `columns` names it.
3. **Given** `columns` that omit some columns, **When** the table renders, **Then** only the
   named columns appear, in the fixed column order; Medication and Status always appear.
4. **Given** `loading`, **When** the table renders, **Then** placeholder rows appear, the root
   is marked busy and no medication text is shown.
5. **Given** no medications, **When** the table renders, **Then** one full-width row says "No
   medications" (or `emptyMessage`); with `status="none"` it says "No current medications";
   with `status="unknown"` it says "Medications not reconciled" in the abnormal tone with an
   icon.

---

### User Story 4 - Find the design in the docs (Priority: P3)

On the Medication List page a reader sees a Designs switcher (List, Table) and the sidebar
nests Table under Medication List; the table page shows the same switcher. Installing the
table from the registry works like any other item.

**Independent Test**: The docs manifest has `designOf`/`design` on the table entry and
`design` on the base entry; the registry build emits the item file.

**Acceptance Scenarios**:

1. **Given** the docs site, **When** either page opens, **Then** the Designs switcher shows
   both designs and the sidebar nests the table under the list.
2. **Given** `shadcn add @medkit/medication-list-table`, **When** it runs in a fresh project,
   **Then** the table, badge, button and skeleton primitives and the `medkit-utils` and
   `medkit-theme` items come with it.

---

### Edge Cases

- A medication without a status is treated as active, as in the list.
- A medication with only a name still renders a row: the other cells show a labelled dash.
- `groupBy: 'none'` renders one body without heading rows; sorting then applies to the whole
  list.
- `sortable: false` renders plain headers and keeps the input order inside each group.
- A sort key on a hidden column still applies (sorting is data, not layout).
- `status="none"` or `"unknown"` with a non-empty list: the list wins and the rows render; the
  explicit statuses only describe an empty list.
- Discontinued rows are muted but never struck through: a struck drug name can be misread.
- `renderActions` adds the column in every state; loading placeholders cover it too.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The item MUST be a separate registry item `medication-list-table` on the shared
  `Medication` record and vocabulary from `medkit-utils` (`MedicationStatus`,
  `medicationStatusLabel`, `medicationStatusOrder`, `groupMedications`); the record type MUST
  NOT change.
- **FR-002**: The item MUST render a table with the columns Medication, Dose, Route,
  Frequency, Indication, Prescriber, Started, Stopped, Status in that order, plus an Actions
  column when `renderActions` is given; `columns` MUST hide any of them except Medication and
  Status; the default set MUST be all columns, minus Indication when `dense`.
- **FR-003**: `groupBy: 'status'` (default) MUST render one body per non-empty status in
  `medicationStatusOrder`, each opening with a heading row showing the status word and the
  row count; `groupBy: 'none'` MUST render one body without heading rows.
- **FR-004**: The Medication cell MUST show the name, the words "High alert" with an icon in
  the critical tone when the record is high-alert, and the note under the name when not dense.
  The Status cell MUST show the status word: "Held" with an icon in the abnormal tone,
  "Discontinued" muted, "Active" and "As needed" plain. Dates MUST go through `formatDate`.
  Missing values MUST show a dash with an accessible label.
- **FR-005**: `sortable` (default true) MUST offer sorting on Medication (name), Started,
  Stopped and Status via header buttons that report the direction; sorting MUST apply inside
  each group; missing dates MUST sort last in both directions; Status MUST sort by
  `medicationStatusOrder`; `defaultSort` MUST set the initial sort and `onSortChange` MUST
  report changes.
- **FR-006**: `onSelect` MUST make medication rows interactive by click, Enter and Space with
  a visible focus ring; `selectedId` MUST mark the selected row; heading rows MUST never be
  interactive; clicks and keys inside the Actions cell MUST NOT select the row.
- **FR-007**: The item MUST take `variant` (`default`, `plain`, `striped`, `grid`) from an
  exported `medicationListTableVariants` map and a `dense` boolean; the root MUST carry
  `data-slot="medication-list-table"`, `data-variant` and `data-dense`; variants MUST NOT
  change columns, words or behaviour and MUST share the same tests.
- **FR-008**: `loading` MUST show `loadingRows` placeholder rows and mark the root busy; an
  empty list MUST show `emptyMessage` ("No medications") in one full-width row; `status`
  (`known` | `none` | `unknown`, default `known`) MUST replace that with "No current
  medications" or "Medications not reconciled" (abnormal tone, icon) when the list is empty.
- **FR-009**: `caption` MUST render as the table caption; `className` MUST be merged and other
  props forwarded to the root; `now` MUST be accepted for parity with the other items.
- **FR-010**: The docs manifest MUST carry `designOf: 'medication-list'` and `design: 'Table'`
  on the new entry and `design: 'List'` on the base entry.
- **FR-011**: Demo data MUST be fictional and MUST be the same orders as the base demo. The
  item ships with tests, a registry entry, a docs page with a demo, an npm export, a
  changeset, a README row and a roadmap status update.

### Key Entities

- **Medication**: one order on the chart, shared with `medication-list` (unchanged).
- **MedicationTableColumn**: one of the nine column ids a consumer can show or hide.
- **MedicationListTableSort**: a column key (name, startDate, stopDate, status) and direction.
- **MedicationListTableStatus**: `known` | `none` | `unknown`, describing an empty list.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: Both designs accept the same `Medication[]` without reshaping; swapping one for
  the other is a one-line change.
- **SC-002**: In a monochrome rendering a reader can tell every status apart and spot every
  high-alert row from words alone.
- **SC-003**: A screen-reader user hears the column headers, each group heading with its
  count, and for each row the name, the facts and the status word; sort headers announce
  their direction.
- **SC-004**: Every look passes the same test suite; hiding columns needs one prop.
- **SC-005**: The registry build emits the item file and the docs show the Designs switcher on
  both pages.

## Assumptions

- The base `medication-list` has no explicit `status` prop (it says "No medications
  recorded" for an empty list). The table adds `status` on the `problem-list` /
  `immunization-list` pattern (`known` | `none` | `unknown`) as the brief asks, with wording
  "No current medications" and "Medications not reconciled"; the default is `known`, so an
  empty list without a status shows `emptyMessage`. The base is left unchanged.
- The group heading row's count is "Active (2)": the word from `medicationStatusLabel`, the
  count in parentheses.
- Sorting on Status is only visible with `groupBy: 'none'`; inside status groups it is a
  no-op, which is harmless and keeps one sort model.
- `now` is accepted (and documented) for parity with the other items but has no effect:
  the table shows recorded dates and computes nothing from today.
- The Indication column is dropped from the dense default because dense rows are for narrow
  panels; a consumer passes `columns` to bring it back.
- The patient-table docs entry does not point at its cards design, so the base
  medication-list description is left as is; the Designs switcher is the pointer.
- The ROADMAP "Next up" line in README changes to name only the remaining item
  (`lab-result-table-cards`).
