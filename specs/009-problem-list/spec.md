# Feature Specification: Problem List

**Feature Branch**: `009-problem-list`

**Created**: 2026-12-12

**Status**: Implemented

**Input**: ROADMAP.md phase 2, row 3: "problem-list (clinical): conditions and diagnoses: name,
optional code shown verbatim, onset, status active/chronic/resolved/inactive; sorted active
first; explicit 'no active problems'. Shared type `Problem` in `medkit-utils`." Built like
`medication-list` (card of rows grouped by status, `variant`, `dense`, `max`, `onSelect`,
`loading`) with the explicit "none" / "not assessed" states of `allergy-list`.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Read the problem list (Priority: P1)

A clinician opening a chart summary wants the patient's conditions and diagnoses at a glance:
what is active now, what is a long-standing chronic condition, what is inactive and what has
resolved. Entries are grouped by status in that fixed order with a visible heading and count per
group, so the current problems come first and the history stays visible below. Each entry shows
the problem name, its code (when the record has one) exactly as recorded with the name of the
coding system, when it started, and its severity in words when recorded.

**Why this priority**: The problem list frames every other part of the chart; a list that mixes
resolved and active conditions, or that hides severity in colour alone, is the failure this
item exists to prevent.

**Independent Test**: Render a fictional list with every status and severity, with and without
codes; check the groups appear as Active, Chronic, Inactive, Resolved with counts, that each
row shows the name, the code with its system, the onset and the severity word as text, and that
within a group the most recent onset comes first and undated entries last.

**Acceptance Scenarios**:

1. **Given** problems with mixed statuses, **When** the list renders, **Then** rows are grouped
   under headings "Active", "Chronic", "Inactive" and "Resolved" in that order, each heading
   carries the group's count, and empty groups are not shown.
2. **Given** a problem with `code: { system: 'ICD-10', value: 'E11.9' }`, **When** its row
   renders, **Then** it shows "ICD-10 E11.9" verbatim in a muted monospace style; the code is
   never translated, validated or expanded.
3. **Given** a problem with a dated onset, **When** its row renders, **Then** it shows "Onset 12
   Apr 2026"; with a free-text onset such as "childhood" it shows "Onset childhood".
4. **Given** a problem with severity `severe`, **When** its row renders, **Then** the word
   "Severe" appears in the abnormal tone; `mild` and `moderate` appear as muted words.
5. **Given** a group with several dated and undated problems, **When** it renders, **Then**
   dated problems come first, newest onset first, and undated ones follow in input order.
6. **Given** a list with active or chronic problems, **When** the header renders, **Then** it
   summarises the counts ("3 active · 2 chronic").

---

### User Story 2 - Understand the record's context (Priority: P2)

Beyond the name, a reader wants who recorded the problem and any note. Those are secondary and
sit below the name in muted text; the dense mode drops them for long lists and side panels and
shows one line per entry without the card frame.

**Independent Test**: Render one problem with recordedBy and note; check both are shown in the
default mode and omitted in dense mode, and that the dense list has no card frame.

**Acceptance Scenarios**:

1. **Given** `recordedBy` and `note`, **When** the row renders, **Then** it shows "Recorded by
   <name>" and the note.
2. **Given** dense mode, **When** the row renders, **Then** it is one line: name, code, onset,
   severity word; the context line and note are omitted and the list has no frame.

---

### User Story 3 - State the absence of problems honestly (Priority: P1)

"No active problems" and "problems never assessed" are different facts. A consumer who knows
the patient was assessed and has no active problems says so explicitly (with who recorded it
and when); a chart with no record of assessment says "not assessed" so nobody reads an empty
list as a clean bill of health.

**Independent Test**: Render with `status="none"` and check "No active problems" with the
recorded line; render with an empty list and no status, or `status="unknown"`, and check
"Problems not assessed".

**Acceptance Scenarios**:

1. **Given** `status="none"` with `recordedAt` and `recordedBy`, **When** the list renders,
   **Then** it reads "No active problems" with "Recorded 10 Feb 2026 by <name>".
2. **Given** an empty list with no status, or `status="unknown"`, **When** it renders, **Then**
   it reads "Problems not assessed" in the abnormal tone.
3. **Given** `loading`, **When** it renders, **Then** it shows placeholder rows, is marked busy
   and shows no problem text.

---

### User Story 4 - Fit the list into cards, sheets and panels (Priority: P2)

The same list sits as a framed card on a chart summary, as a plain section inside a sheet, and
as a striped list for long histories. A consumer chooses the look (`default`, `plain`,
`striped`), density, a `max` row cap with a "Show N more" control, grouping on or off, and can
make rows selectable.

**Independent Test**: Render each variant with the same data and check the content, groups and
accessible names are identical; render with `max` and check the control; render with
`onSelect` and check rows are buttons that report their problem by click and keyboard; render
with `groupBy="none"` and check one list in sorted order without headings.

**Acceptance Scenarios**:

1. **Given** each variant, **When** the list renders, **Then** the groups, rows and accessible
   names are identical and the root reports the active variant.
2. **Given** `max` 3 and eight problems, **When** the list renders, **Then** three rows show
   with a "Show 5 more" control that reveals the rest and then reads "Show less".
3. **Given** `onSelect`, **When** a row is activated by click or keyboard, **Then** the handler
   receives that problem.
4. **Given** `groupBy="none"`, **When** the list renders, **Then** there are no group headings
   and the rows are in one list, still sorted by status order then onset.

---

### Edge Cases

- A problem without a status is treated as active.
- A problem with only a name still renders a row (name only, no code, onset or severity).
- A string onset that is not a full ISO date ("childhood", "2015", "early 2020s") is shown
  verbatim and sorts as undated.
- The `max` cap counts rows across groups in display order, so the first groups fill first.
- Resolved and inactive problems are shown in muted text but never struck through.
- `status` defaults to `known` when there are entries and to `unknown` when there are none; it
  never defaults to `none`.
- With `status="none"` or `"unknown"` the entries are not rendered even if given.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The shared utilities MUST export a `Problem` record (id, name, code `{ system,
value }`, onset as a date or free text, status, severity, recordedBy, note), a
  `ProblemStatus` type (`active`, `chronic`, `inactive`, `resolved`), a `ProblemSeverity` type
  (`mild`, `moderate`, `severe`), editable `problemStatusLabel` and `problemSeverityLabel` word
  tables, a `problemStatusOrder` list, a `problemOnsetDate` helper (the onset as a date, or null
  for free text) and a `sortProblems` helper, with tests.
- **FR-002**: The item MUST render the problems grouped by status in the order active, chronic,
  inactive, resolved; a missing status counts as active; empty groups are not rendered; each
  heading shows the group's count.
- **FR-003**: Within a group, rows MUST be sorted by onset, newest first, undated (or free-text
  onset) last in input order (`sortProblems`). `groupBy="none"` MUST render one list in status
  order then the same onset order, without headings.
- **FR-004**: Each row MUST show the name and, when present, the code as "<system> <value>"
  verbatim in muted monospace, the onset ("Onset 12 Apr 2026" or "Onset <free text>"), the
  severity word, then (not in dense mode) "Recorded by <name>" and the note.
- **FR-005**: Severity `severe` MUST appear as the word "Severe" in the abnormal tone; `mild`
  and `moderate` as muted words. Resolved and inactive rows MUST be muted but never struck
  through. Colour is never the only cue.
- **FR-006**: The header MUST show a title (default "Problems"), a summary line with the counts
  of active and chronic problems (or "N resolved, none active" when there are none current),
  and an `actions` slot.
- **FR-007**: The item MUST take `status` (`known` | `none` | `unknown`): `none` renders "No
  active problems" with an optional "Recorded <date> by <name>" line; `unknown` renders
  "Problems not assessed" in the abnormal tone with a muted explanation; the default is `known`
  with entries and `unknown` without.
- **FR-008**: The item MUST take `variant` (`default` card, `plain`, `striped`) from an exported
  `problemListVariants` map and a `dense` boolean; the root MUST carry `data-variant` and
  `data-dense`; variants MUST NOT change content or behaviour; `dense` renders one line per row
  without the card frame.
- **FR-009**: `max` MUST cap the rows shown behind a "Show N more" / "Show less" control.
- **FR-010**: `onSelect` MUST make each row a button that reports its problem.
- **FR-011**: `loading` MUST show placeholder rows and mark the root busy.
- **FR-012**: Dates MUST be formatted through the shared `formatDate`; a dated onset also shows
  the time since ("2 y ago") computed from `now` (default today) so output is stable in tests;
  free-text onsets show no "ago".
- **FR-013**: The root MUST be a labelled region (`role="region"` named by the title); each
  group MUST be a list named by its status word; rows MUST be list items.
- **FR-014**: `className` MUST be merged and other props forwarded to the root; the root MUST
  carry `data-slot="problem-list"`; rows `data-slot="problem-item"`, `data-status` and
  `data-severity`.
- **FR-015**: Demo data MUST be fictional. The item ships with tests, a registry entry, a docs
  page with a demo, an npm export, a changeset, a README row and a roadmap status update.

### Key Entities

- **Problem**: one condition or diagnosis on the chart (see FR-001).
- **ProblemStatus**: active | chronic | inactive | resolved.
- **ProblemSeverity**: mild | moderate | severe.

## Success Criteria _(mandatory)_

- **SC-001**: In a monochrome rendering, a reader can tell active, chronic, inactive and
  resolved problems apart and spot every severe problem from words alone.
- **SC-002**: A screen-reader user hears the title, each group heading with its count, and for
  each row the name, code, onset and severity words.
- **SC-003**: Switching the list from a card to a plain section or a striped list needs one
  prop; switching to one dense line per row needs one more.
- **SC-004**: A chart with no assessment and a chart with "no active problems" read differently
  with no extra configuration beyond `status`.
- **SC-005**: Installing the item from the registry into a fresh shadcn project succeeds with no
  manual edits.

## Assumptions

- Status order is active, chronic, inactive, resolved (the roadmap's "active first"); chronic
  counts as a current problem and is included in the header summary.
- Codes are opaque text: the item shows `<system> <value>` and makes no attempt to interpret
  them (presentation only).
- An onset given as a `Date` or an ISO calendar date string (`YYYY-MM-DD...`) is a dated onset;
  any other string is free text, shown verbatim and sorted after dated entries. A bare year
  ("2015") is therefore free text, which keeps the rule one line long and never shows a made-up
  day.
- Severity words come from the record; `severe` uses the abnormal tone (not critical) because
  a problem's severity is a descriptor, not an alarm.
- `dense` drops the card frame regardless of variant (the spec says "one line per entry without
  the card"); `striped` still zebra-stripes dense rows.
- `now` drives the "N ago" after a dated onset (via the shared `formatAge`, so "2 y", "7 mo",
  "12 d"); it is omitted in dense mode to keep one line.
- A later `problem-list-table` design, if any, reuses the `Problem` record from `medkit-utils`.
