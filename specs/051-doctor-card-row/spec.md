# Feature Specification: Doctor Card (row)

**Feature**: `051-doctor-card-row` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Compare doctors down a results list (P1)

A visitor scanning search results reads each doctor as one horizontal row: photo on the left,
name with credentials, title and availability in words, then specialties, languages and sites as
labelled lines, with "Book an appointment" and "View profile" at the end.

**Acceptance**: given a doctor with two specialties, two languages and two sites, the row shows the
name heading "Dr. Ana Reyes, MD, FPCP", the lines "Specialties Cardiology, Internal medicine",
"Speaks English, Filipino" and "Sees patients at Main clinic, North branch", "Accepting new
patients" and both links.

### User Story 2 - Same props as the card (P2)

A developer swaps `DoctorCard` for `DoctorCardRow` with the same props: `locations`,
`headingLevel`, `onSelect` (whole row a button, links inside still work), `actions`, `loading`, a
framed, plain or outline look and dense.

### Edge Cases

- Unknown location ids are shown as given; empty facts are left out.
- Narrow container: facts and actions wrap under the name; nothing is truncated.

## Requirements

- **FR-001** Same `Practitioner` record and `DoctorCard` props (minus `layout`); no reshaping.
- **FR-002** Availability is in words with an icon, never colour alone.
- **FR-003** `variant` (default/plain/outline) from exported `doctorCardRowVariants`, `dense`,
  `data-variant` on the root; variants change surfaces only.
- **FR-004** Docs: lives on the Doctor Card page (`designOf: 'doctor-card'`, design "Row").

## Success Criteria

- **SC-001** At 1100 px the row is one band: photo, identity, facts, actions.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base card keeps its look; it is labelled design "Card".
