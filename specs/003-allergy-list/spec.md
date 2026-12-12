# Feature Specification: Allergy List

**Feature Branch**: `003-allergy-list`

**Created**: 2026-12-12

**Status**: Implemented

**Input**: User description: "Allergy list: a registry item `allergy-list` (category patient) showing a patient's documented allergies and intolerances as a compact, scannable list for the chart header and the medication workflow..."

## User Scenarios & Testing _(mandatory)_

### User Story 1 - See what the patient must not be given (Priority: P1)

A nurse or prescriber opens a patient's chart and needs to know, in one glance, which substances
the patient reacts to and how badly. The list shows each allergen with its category (drug, food,
environmental, other), whether it is an allergy or an intolerance, its severity in words, and the
documented reactions. The most dangerous entries are at the top and stand out.

**Why this priority**: Missing or misreading an allergy is a direct patient-safety failure; this is
the whole reason the component exists.

**Independent Test**: Render the list with five fictional entries of mixed severity and check that
the life-threatening entry is first and visibly prominent, every entry names its allergen, category,
type, severity word and reactions, and the information is readable without colour.

**Acceptance Scenarios**:

1. **Given** entries with mild, severe and life-threatening severities in arbitrary order, **When**
   the list renders, **Then** entries appear life-threatening first, then severe, moderate, mild, and
   each shows its severity as a word.
2. **Given** a life-threatening or severe entry, **When** it renders, **Then** it is visually
   prominent using the critical (life-threatening) or abnormal (severe) status treatment and the
   severity word is present; mild and moderate entries use no status colour.
3. **Given** an entry with reactions "Anaphylaxis" and "Urticaria", **When** it renders, **Then**
   both reactions are shown and are announced by a screen reader as part of that entry.
4. **Given** an entry marked as an intolerance, **When** it renders, **Then** it is labelled
   "Intolerance" so it is not confused with an immune allergy.

---

### User Story 2 - Tell "no known allergies" from "not assessed" (Priority: P1)

The clinician needs to distinguish a patient who has been asked and has no known allergies from
a patient whose allergy status was never recorded. Both are common and the two must never look the
same, and neither may look like an empty box.

**Why this priority**: Treating "unknown" as "none" is the second classic allergy error.

**Independent Test**: Render the list in the "no known allergies" state and in the "not assessed"
state and confirm each shows a distinct, explicit message.

**Acceptance Scenarios**:

1. **Given** the status is "no known allergies", **When** the list renders, **Then** it shows a
   clear "No known allergies" statement (with the optional recorded date/by) and no entries.
2. **Given** the status is "not assessed", **When** the list renders, **Then** it shows a clear
   "Allergy status not assessed" statement that reads as a warning, distinct from the previous
   state.
3. **Given** entries exist, **When** the list renders, **Then** neither statement is shown.

---

### User Story 3 - Fit the list into a banner or a side panel (Priority: P2)

The same list is used in a dense chart header (one line per allergy, reactions truncated) and in
a fuller panel (reactions, onset, verification, note, recorded by). Long lists collapse after a
configurable number of entries with a "Show all" control, and an entry can be opened for details.

**Why this priority**: The component is only useful if it fits the two places it is needed
without two implementations.

**Independent Test**: Render the same ten entries in dense and full modes with `max` set to 3 and
check the line count, the "Show 7 more" control, and that activating an entry calls back with it.

**Acceptance Scenarios**:

1. **Given** dense mode, **When** the list renders, **Then** each entry occupies one line with
   allergen, severity word and truncated reactions, and the header is omitted unless a title or
   actions are given.
2. **Given** `max` of 3 and 10 entries, **When** the list renders, **Then** only the three most
   severe appear with a control reading "Show 7 more"; activating it reveals all and the control
   reads "Show less".
3. **Given** an `onSelect` handler, **When** an entry is clicked or activated with the keyboard,
   **Then** the handler receives that entry; without a handler, entries are not interactive.
4. **Given** a loading state, **When** the list renders, **Then** placeholder rows appear and the
   region is marked busy; no "no known allergies" message appears while loading.

---

### Edge Cases

- Entries with the same severity keep their source order; `sort="none"` keeps source order
  entirely.
- An entry whose verification status is "refuted" is shown struck through / de-emphasised with
  the word "Refuted", and never counts as prominent regardless of severity.
- An "unconfirmed" entry shows the word "Unconfirmed" next to the severity.
- An entry with no reactions shows nothing in the reactions slot (no "—" clutter in dense mode;
  "No reaction recorded" in full mode).
- Missing severity renders as "Severity not recorded" and sorts after mild.
- Very long allergen names and reaction lists wrap in full mode and truncate with an ellipsis in
  dense mode, with the full text available on hover and to assistive technology.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The item MUST accept a list of allergy entries, each with allergen, category, type,
  severity, reactions, and optional onset date, note, verification status, recorded date and
  recorded by.
- **FR-002**: The item MUST accept an explicit status of `known` (entries), `none` (no known
  allergies) or `unknown` (not assessed), and MUST render a distinct explicit message for `none`
  and `unknown`, never an empty region.
- **FR-003**: The default order MUST be by severity (life-threatening, severe, moderate, mild,
  not recorded), stable within a severity; an option MUST keep source order.
- **FR-004**: Life-threatening entries MUST use the critical status treatment and severe entries
  the abnormal treatment; both MUST also carry the severity as text. Moderate and mild entries MUST
  carry text only.
- **FR-005**: Reactions MUST be rendered as text within the entry so assistive technology reads
  them with the allergen.
- **FR-006**: The item MUST provide a dense mode of one line per entry with truncated reactions,
  suitable for a chart banner.
- **FR-007**: The item MUST support `max` with a "Show N more" / "Show less" control, counting
  hidden entries after sorting.
- **FR-008**: The item MUST support `onSelect`; entries are interactive (mouse and keyboard) only
  when a handler is given.
- **FR-009**: The item MUST support `loading` with placeholder rows and a busy marker, an
  `actions` slot and an optional `title`.
- **FR-010**: Verification status MUST be shown in words when present; refuted entries MUST be
  de-emphasised and excluded from prominence.
- **FR-011**: The item MUST use a semantic list, and severity MUST never be conveyed by colour
  alone.
- **FR-012**: Demo data MUST be fictional.

### Key Entities

- **Allergy entry**: allergen (text), category (`drug` | `food` | `environmental` | `other`),
  type (`allergy` | `intolerance`), severity (`mild` | `moderate` | `severe` | `life-threatening`
  | absent), reactions (list of text), onset (date, optional), note (optional), verification
  (`confirmed` | `unconfirmed` | `refuted`, optional), recordedAt (optional), recordedBy
  (optional), id (optional, for selection).
- **Allergy status**: `known` with entries, `none` (no known allergies, with optional
  recordedAt/recordedBy), `unknown` (not assessed).

## Success Criteria _(mandatory)_

- **SC-001**: In a usability check with the fictional demo, a reader identifies the most dangerous
  allergen within 3 seconds of the list appearing.
- **SC-002**: The "no known allergies" and "not assessed" states are correctly distinguished by
  100% of readers shown both.
- **SC-003**: Every severity and verification state is readable in a monochrome rendering.
- **SC-004**: The dense mode fits five entries in the height of a standard patient banner row set
  (one line each) without horizontal scrolling at a 360px width.
- **SC-005**: Installing the item from the registry into a fresh shadcn project succeeds with no
  manual edits, and the item passes the project's automated accessibility assertions.

## Assumptions

- Severity vocabulary follows common EHR practice (mild, moderate, severe, life-threatening); the
  consumer maps their own coding (e.g. FHIR AllergyIntolerance criticality/severity) to it.
- Category "other" covers biologic, latex and unclassified substances.
- Dates are shown in the house format ("12 Apr 1990") via the shared helpers.
- The item does not edit allergies; recording and editing happen in the consumer's forms, reached
  through `actions` or `onSelect`.
