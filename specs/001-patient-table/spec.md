# Feature Specification: Patient Table

**Feature Branch**: `001-patient-table`

**Created**: 2026-12-12

**Status**: Implemented

**Input**: User description: "lets do another component, patient table"

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Scan a patient list (Priority: P1)

A clinician or front-desk user opens a list of patients (a ward, a clinic day, a search result)
and needs to identify each person quickly: name with photo, sex, MRN, age with date of birth,
known allergies, last visit and status.

**Why this priority**: the list is the entry point to every other patient screen; without it
nothing else in a clinical app is reachable.

**Independent Test**: render the table with a handful of fictional patients and check that
every row shows the identity fields, that allergies stand out, and that an empty list says so.

**Acceptance Scenarios**:

1. **Given** five patients, **When** the table renders, **Then** there is one row per patient
   showing name, MRN, date of birth with age, allergies, last visit and status.
2. **Given** a patient with no recorded allergies (empty list), **When** the row renders,
   **Then** it reads "None known"; a patient whose allergies are unknown shows a dash.
3. **Given** an empty list, **When** the table renders, **Then** a single row shows the empty
   message ("No patients" by default).
4. **Given** data still loading, **When** the table renders with `loading`, **Then** placeholder
   rows appear and the table is marked busy for assistive technology.

---

### User Story 2 - Sort the list (Priority: P2)

The user sorts by name, MRN, date of birth or last visit by activating a column header, and can
flip the direction.

**Why this priority**: lists of more than a screenful are unusable without ordering; sorting
client-side covers the common case where the page already holds the rows.

**Independent Test**: click the "Patient" header and confirm the rows reorder alphabetically,
click again and confirm the reverse order; the header exposes `aria-sort`.

**Acceptance Scenarios**:

1. **Given** an unsorted list, **When** the user activates the Patient header, **Then** rows are
   ordered by name ascending and the header announces `aria-sort="ascending"`.
2. **Given** the list sorted ascending by name, **When** the header is activated again, **Then**
   the order reverses and the header announces `aria-sort="descending"`.
3. **Given** patients with and without a last visit, **When** sorted by last visit, **Then**
   patients without one come last in either direction.
4. **Given** `sortable={false}`, **When** the table renders, **Then** headers are plain text and
   the order is the order given.

---

### User Story 3 - Open a patient (Priority: P3)

The user picks a row to open the patient, with the mouse or the keyboard, and sees which row
is current. An optional actions column holds per-row buttons that do not trigger row selection.

**Why this priority**: navigation from the list is the natural next step but the list is
useful read-only.

**Independent Test**: pass `onSelect`; click a row and press Enter on another; confirm the
callback receives the patient and the `selectedId` row is marked selected.

**Acceptance Scenarios**:

1. **Given** `onSelect`, **When** a row is clicked, **Then** `onSelect` receives that patient.
2. **Given** `onSelect`, **When** a focused row receives Enter or Space, **Then** `onSelect`
   receives that patient.
3. **Given** `selectedId`, **When** the table renders, **Then** that row has
   `aria-selected="true"` and a selected style.
4. **Given** `renderActions`, **When** a button inside the actions cell is clicked, **Then**
   `onSelect` is not called.

### Edge Cases

- Very long names and many allergies: names truncate; allergies show the first two badges and a
  "+N" badge.
- Invalid dates throw at render (same contract as `medkit-utils`); consumers validate input.
- Future dates of birth show age 0 d.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The item MUST be installable as `@medkit/patient-table` and depend only on
  shadcn `table`, `avatar`, `badge`, `button`, `skeleton` and `@medkit/medkit-utils`.
- **FR-002**: The table MUST render columns Patient (photo, name, sex), MRN, Age (with DOB),
  Allergies, Last visit, Status, and an Actions column when `renderActions` is given.
- **FR-003**: The table MUST support loading, empty and populated states.
- **FR-004**: Sorting MUST be client-side, uncontrolled (`defaultSort`), toggleable per column
  and disableable with `sortable={false}`; `onSortChange` reports changes.
- **FR-005**: Row selection MUST work with mouse and keyboard and expose `aria-selected`.
- **FR-006**: Status MUST be shown as text (badge), never colour alone.
- **FR-007**: Ages and dates MUST be computed through `@/lib/medkit` with an optional `now`.

### Key Entities

- **PatientTablePatient**: id, name, mrn, dateOfBirth, optional sex, photoUrl, allergies,
  lastVisit, status (`active | inactive | admitted | deceased`).
- **PatientTableSort**: key (`name | mrn | dateOfBirth | lastVisit`) and direction.

## Success Criteria _(mandatory)_

- **SC-001**: `npx shadcn add @medkit/patient-table` into a fresh shadcn project typechecks and
  renders without further setup.
- **SC-002**: All acceptance scenarios above are covered by automated tests that pass.
- **SC-003**: The docs page shows a live demo with fictional data, install command, usage and
  props.

## Assumptions

- Pagination, filtering and server-side sorting are the consumer's concern (compose around the
  table); the item renders the rows it is given.
- Column visibility customisation is out of scope for v1.
