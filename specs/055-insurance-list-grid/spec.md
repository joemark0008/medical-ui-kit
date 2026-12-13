# Feature Specification: Insurance List (grid)

**Feature**: `055-insurance-list-grid` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Recognise my insurer at a glance (P1)

A visitor checking whether the clinic accepts their HMO sees the accepted insurers as tiles grouped
by scheme: the logo (or the insurer's initials), the name, the scheme and a plans summary
("2 plans: Gold, Silver" or "All plans").

**Acceptance**: with four insurers the block shows HMO, Government and Other headings, "4
insurers", and the Lakambini tile reads "LH", "Lakambini HealthPlan", "HMO", "2 plans: Gold,
Silver".

### User Story 2 - Search and payment (P2)

The search box filters the tiles live with the same results line as the list design ("1 insurer",
"No insurers match"); payment options and the note read as in the list design.

### Edge Cases

- No insurers: "No insurers listed". Grouping off: one grid without headings.
- No logo for an insurer, or a logo that fails to load: the initials show.
- Long names wrap; they are never cut off.

## Requirements

- **FR-001** Same `Insurer[]` and props as `insurance-list`, plus optional `logos` keyed by insurer
  id; copy, grouping and search reused (`insuranceListCopy`, `groupInsurers`, `matchInsurers`).
- **FR-002** The scheme is labelled for screen readers ("Scheme: HMO"); each group is a labelled list.
- **FR-003** `variant` (default/muted/plain) from exported `insuranceListGridVariants`, `dense`,
  `data-variant` on the root; variants change surfaces only.
- **FR-004** Docs: lives on the Insurance List page (`designOf: 'insurance-list'`, design "Grid").

## Success Criteria

- **SC-001** A 384 px container shows two tiles a row; a wide one three (default `columns`).
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base list keeps its look; it is labelled design "List". `Insurer` has no logo field, so logos
  come through the `logos` prop rather than a change to the shared record.
