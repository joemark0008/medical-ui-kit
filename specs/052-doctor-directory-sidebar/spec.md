# Feature Specification: Doctor Directory (sidebar)

**Feature**: `052-doctor-directory-sidebar` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Search doctors like a results page (P1)

A visitor finding a doctor sees the search box and filters in a column on the left and the
matching doctors down the right as rows (photo, name, availability in words, specialties,
languages and sites in lines, Book / View profile), with a live count above them.

**Acceptance**: given three doctors, choosing Specialty "Cardiology" leaves two rows and the count
reads "2 doctors"; "Clear filters" brings all three back; no match reads "No doctors match".

### User Story 2 - Same props and filtering as the directory (P2)

A developer swaps `DoctorDirectory` for `DoctorDirectorySidebar` with the same props: `filters`,
`initialFilters`, controlled `query`, `onSelect`, `pageSize` ("Show N more"), a default, muted or
plain look and dense. Both filter through the base's `useDoctorDirectory`, so results match.

### Edge Cases

- Narrow container: the filters stack above the results.
- Facets with no values are left out; `columns` and `layout` are accepted and ignored.

## Requirements

- **FR-001** Same `Practitioner` records and `DoctorDirectory` props; no reshaping.
- **FR-002** Filtering, paging and clearing come from the base (`useDoctorDirectory`), unchanged.
- **FR-003** Results are `doctor-card-row` rows; availability in words, never colour alone.
- **FR-004** `variant` (default/muted/plain) from exported `doctorDirectorySidebarVariants`,
  `dense`, `data-variant` on the root; variants change surfaces only.
- **FR-005** Docs: lives on the Doctor Directory page (`designOf: 'doctor-directory'`, design
  "Sidebar").

## Success Criteria

- **SC-001** At 1100 px the filters sit in a left column beside the rows.
- **SC-002** Every look passes the same content tests; the base's tests still pass.

## Assumptions

- The base directory keeps its look; it is labelled design "Grid".
