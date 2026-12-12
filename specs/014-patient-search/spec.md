# Feature Specification: Patient Search

**Feature Branch**: `014-patient-search`

**Created**: 2026-12-12

**Status**: Implemented

**Input**: User description: "patient-search: a patient lookup box for the registration desk, the chart switcher and worklists, in the @medkit registry. A controlled search built on the shadcn `command` primitive: the consumer owns the data, the item owns the interaction. Props: `query`/`onQueryChange` (controlled, `defaultQuery` uncontrolled), `results: Patient[]` (the item does not filter), `recent` shown under a "Recent" heading when the query is empty, `onSelect(patient)` on click or Enter with arrow-key navigation, `loading`, `emptyMessage` ("No patients match"), `minLength` (2, "Type at least 2 characters"), `placeholder` ("Search by name or MRN"), `label` ("Search patients"), `maxResults` (8, "N more, refine your search"), `now`, `renderResult`. Rows: avatar, name, sex and age, MRN in mono, date of birth, status word, matched substring of name and MRN marked (plain case-insensitive string match). `variant` from `patientSearchVariants`: `default`, `plain`, `inline`; `dense` for one-line rows without the avatar. Root `data-slot="patient-search"`; results as items keyed by the patient id. Not wrapped in a dialog or popover; the demo shows a dialog. Add `matchPatients(patients, query)` to `medkit-utils`. Demo with about twelve fictional patients. Ships with tests, registry entry, docs page, npm export, changeset, README row, ROADMAP status."

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Find a patient by name or record number (Priority: P1)

A registration clerk, a nurse at a worklist or a clinician switching charts types part of a name
or a medical record number into one box and sees the matching patients at once, each row with
enough identity to tell two similar people apart: initials or photo, full name, sex and age,
record number, date of birth and the record's status word. The part of the name or number that
matched what was typed is marked so the reader sees _why_ the row is there. The matches
themselves come from the consumer (a server search with MRN and phonetic matching, or a
client-side list); the search box never filters on its own.

**Why this priority**: Looking up the right patient is the first step of nearly every clinical
task; a wrong-patient pick here propagates into every screen that follows.

**Independent Test**: Render the box with a fixed query and a list of fictional matches and
check each row shows name, sex and age, MRN, date of birth and status; type a query and check
the consumer receives every keystroke; pass a query that is a substring of a name and check that
substring is marked in the row.

**Acceptance Scenarios**:

1. **Given** a query and a list of matches, **When** the box renders, **Then** every match is a
   row with the avatar (initials or photo), the name, the sex word and age, the MRN, the date of
   birth and the status word when present, in that order of prominence.
2. **Given** the user types in the box, **When** each character is entered, **Then** the
   consumer's query handler receives the full new text and the list shows what the consumer
   passes back as `results`; the box itself never hides a result the consumer passed.
3. **Given** a query that appears inside a name or an MRN (any letter case), **When** the row
   renders, **Then** that stretch of text is visibly marked and the row still reads as the full
   name and number; a query with characters that have special meaning in pattern matching
   ("(", "*", ".") is matched literally.
4. **Given** a fixed reference date, **When** ages are computed, **Then** they use that date so
   the output is stable in tests and snapshots.

---

### User Story 2 - Pick a patient with the keyboard or the mouse (Priority: P1)

Front-desk staff work keyboard-first: type, arrow down, Enter. The box keeps focus in the
input while the arrow keys move a visible highlight through the rows and Enter picks the
highlighted one; a mouse click picks a row too. Picking reports the whole patient record to
the consumer, which opens the chart, fills the form or closes its dialog. Two patients with the
same name are still two distinct rows, each selectable on its own.

**Why this priority**: Without a working pick the search is only a list; the keyboard path is
the one registration desks use all day.

**Independent Test**: Render with three matches, focus the input, press ArrowDown once (the first row starts
active) and Enter, and check the consumer receives the second patient; click a row and check it receives
that row's patient; render two patients with the same name and different ids and check both
rows are present and pick independently.

**Acceptance Scenarios**:

1. **Given** matches are shown and the input has focus, **When** the user presses ArrowDown
   and ArrowUp, **Then** the highlight moves through the rows without leaving the input, and
   Enter reports the highlighted patient.
2. **Given** matches are shown, **When** the user clicks a row, **Then** that patient is
   reported.
3. **Given** two matches with the same name but different identifiers, **When** the box
   renders, **Then** both rows are present and picking one reports only that record.
4. **Given** the box is rendered without a pick handler, **When** the user presses Enter on a
   row, **Then** nothing breaks and no error is raised.

---

### User Story 3 - Understand what the box is doing (Priority: P2)

The box tells the user what state it is in instead of showing a blank list: before enough
characters are typed it asks for more ("Type at least 2 characters"); while the consumer is
fetching it shows placeholder rows and marks itself busy; when the consumer returns nothing it
says "No patients match" (or the consumer's own words); when more matches exist than it shows
it says how many more and asks the user to refine; and when the query is empty it offers the
patients the user opened recently under a "Recent" heading so the common case (the same few
patients all shift) needs no typing at all.

**Why this priority**: Each state prevents a specific mistake: searching on one letter,
re-typing while results load, assuming "no results" means "no such patient" when the list was
simply truncated.

**Independent Test**: Render with a one-character query and check the hint; with `loading`
and check placeholders and the busy marker; with an empty result list and check the empty
message; with more results than the cap and check the "N more" line and that only the cap is
shown; with an empty query and recent patients and check the "Recent" heading and rows.

**Acceptance Scenarios**:

1. **Given** a query shorter than the minimum length and no recent patients, **When** the box
   renders, **Then** it shows the minimum-length hint and no rows; the minimum is adjustable
   and a minimum of 0 disables the hint.
2. **Given** `loading`, **When** the box renders, **Then** it shows placeholder rows, is
   marked busy, and shows neither the empty message nor the hint.
3. **Given** a long-enough query and an empty result list, **When** the box renders, **Then**
   it shows the empty message ("No patients match" by default, replaceable).
4. **Given** more results than the cap (8 by default), **When** the box renders, **Then** only
   the first cap-many rows are shown followed by a line "N more, refine your search" that is
   not selectable.
5. **Given** an empty query and recent patients, **When** the box renders, **Then** the rows
   are listed under a "Recent" heading and are selectable like results; given an empty query
   and no recent patients, the minimum-length hint is shown.

---

### User Story 4 - Fit the box into the registration desk, a dialog and a header (Priority: P2)

The same box is used as a framed panel on the registration screen, inside the consumer's own
dialog or popover (the chart switcher) and as a compact field in a page header where the list
should only appear once the user has typed. A consumer switches between the house framed
look, a plain look with no frame, and an inline look where only the input is visible until
there is a query; tightens the rows to one line without avatars for dense worklists; names the
search for assistive technology; and can replace the row body with their own rendering while
keeping the search behaviour.

**Why this priority**: One implementation has to fit three surfaces or the keyboard handling
gets re-implemented per screen.

**Independent Test**: Render each variant and check the same rows, states and behaviour are
present and only the frame and spacing differ; in the inline variant check the list is absent
with an empty query and present once a query is typed; render dense and check rows have no
avatar; render with a custom row renderer and check the custom content appears and picking
still works.

**Acceptance Scenarios**:

1. **Given** each variant (`default`, `plain`, `inline`), **When** the box renders with the
   same data, **Then** the rows, the states and the keyboard behaviour are identical; the root
   reports the active variant and density.
2. **Given** the inline variant and an empty query with no recent patients, **When** the box
   renders, **Then** only the input is shown; **When** a query is entered, **Then** the list
   appears below the input.
3. **Given** `dense`, **When** rows render, **Then** each is one line without an avatar and
   still shows name, sex and age, and MRN.
4. **Given** a custom row renderer, **When** rows render, **Then** the renderer's output
   replaces the row body and picking still reports the patient.
5. **Given** a label, **When** the box renders, **Then** the search input is announced by that
   label (default "Search patients") and shows the placeholder (default "Search by name or
   MRN").

---

### Edge Cases

- Leading and trailing spaces in the query count towards the minimum length only after
  trimming: " a " is too short.
- A query longer than the minimum with no matching text inside a result (the consumer's
  phonetic match) renders the row with nothing marked.
- A result without an id is still rendered and selectable; its MRN is used as the row key.
- A result with an unparseable date of birth shows the raw text and no age.
- The recent list and the results never show together: results win whenever the query is
  non-empty (and long enough).
- `maxResults` of 0 or less shows no rows and the "N more" line for all of them; a negative
  `minLength` behaves like 0.
- Highlighting can be turned off (`highlight={false}`); the rows then show plain text.
- The box never wraps itself in a dialog or popover and never manages open/closed state; the
  consumer composes that.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The item MUST take the query as a controlled value with a change callback, and
  MUST also work uncontrolled from a default query.
- **FR-002**: The item MUST render the consumer's `results` as given and MUST NOT filter, sort
  or de-duplicate them.
- **FR-003**: Each result row MUST show the avatar (initials or photo), the name, the sex word
  and age, the MRN, the date of birth and the status word when present; in dense mode the
  avatar and date of birth are dropped.
- **FR-004**: When highlighting is on (the default) the item MUST mark the case-insensitive
  literal occurrence of the trimmed query inside the name and the MRN; characters with pattern
  meaning MUST be matched literally.
- **FR-005**: Arrow keys MUST move the highlight through the rows while focus stays in the
  input; Enter and click MUST report the row's patient through `onSelect`.
- **FR-006**: Rows MUST be keyed by the patient id so duplicate names remain distinct; a row
  without an id falls back to its MRN.
- **FR-007**: Below `minLength` (default 2, after trimming) the item MUST show "Type at least
  N characters" instead of rows; `minLength` 0 disables the hint.
- **FR-008**: `loading` MUST show placeholder rows and a busy marker and hide the empty message
  and hint.
- **FR-009**: An empty result list with a long-enough query MUST show `emptyMessage` (default
  "No patients match").
- **FR-010**: With more results than `maxResults` (default 8) the item MUST show the first
  `maxResults` rows and a non-selectable "N more, refine your search" line.
- **FR-011**: With an empty query and `recent` patients the item MUST list them under a
  "Recent" heading, selectable like results.
- **FR-012**: The item MUST take `variant` (`default` framed, `plain` no frame, `inline`
  input-only until a query exists) from an exported `patientSearchVariants` map and a `dense`
  boolean; the root MUST carry `data-slot="patient-search"`, `data-variant` and `data-dense`.
  Variants MUST NOT change rows, states or behaviour.
- **FR-013**: The search input MUST be labelled (`label`, default "Search patients") and show
  `placeholder` (default "Search by name or MRN").
- **FR-014**: `renderResult(patient)` MUST replace the row body while picking still works.
- **FR-015**: The item MUST accept `now` for stable ages.
- **FR-016**: `medkit-utils` MUST gain `matchPatients(patients, query)`: case-insensitive
  substring on name and MRN, MRN prefix matches first, then the rest, stable; an empty or
  too-short query returns an empty list.
- **FR-017**: Demo data MUST be fictional; the demo MUST show a controlled search over about
  twelve patients, recent patients, a selection readout, a variant switch, a dense toggle,
  loading and short-query states, and a dialog composition.
- **FR-018**: The item MUST ship with tests, a registry entry, a docs page with demo, an npm
  export, a changeset, a README row and the ROADMAP status.

### Key Entities

- **Patient**: the shared record (id, name, mrn, dateOfBirth, sex, photoUrl, status, ...).
- **Query**: the text the user typed; owned by the consumer.
- **Results**: the patients the consumer matched for the query; owned by the consumer.
- **Recent**: patients the user opened lately; shown only while the query is empty.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: A keyboard-only user finds and picks a named patient among eight results with
  type, two arrow presses and Enter, without leaving the input.
- **SC-002**: In a check with two patients of the same name, 100% of readers pick the intended
  one using the MRN and date of birth shown in the row.
- **SC-003**: Every state (too short, loading, empty, truncated, recent) is identifiable by its
  words in a monochrome rendering.
- **SC-004**: The box renders 50 results in under 100 ms on a mid-range laptop.
- **SC-005**: Installing the item from the registry into a fresh shadcn project succeeds with
  no manual edits.

## Assumptions

- The matched stretch is marked with the standard mark element; the row's accessible name is
  the plain text, unaffected by the mark.
- `minLength` applies to the trimmed query; "Recent" shows only when the trimmed query is
  empty.
- The "N more" line is informational and not a row: it cannot be highlighted or picked.
- `matchPatients` applies the same `minLength` default (2) so the demo and the item agree; the
  helper is for client-side lists only and is not a substitute for a server search.
- Ages and dates use the shared helpers (UTC, "12 Apr 1990" format).
- The empty message, hint, "Recent" heading and "more" line are editable words at the top of
  the file.
- No clarification was needed: every open choice had a stated default in the request.
