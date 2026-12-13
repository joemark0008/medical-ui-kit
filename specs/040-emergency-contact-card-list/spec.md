# Feature Specification: Emergency Contact Card (list)

**Feature**: `040-emergency-contact-card-list` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Call the right person fast (P1)

A nurse needs to reach the family. Each contact is one ruled row: name and relationship on the
left, the call link prominent on the right with the number in full, and "Call first" in words on
the primary contact, who is listed first.

**Acceptance**: given a mother marked primary and a brother, the mother is first with "Call
first", and "Call Rosa Santos, 0917 555 0133" is a `tel:` button showing the number.

### User Story 2 - Fit the list to its place (P2)

A developer picks a framed panel, a plain list or a muted band, and dense, without the content
changing; on a narrow container the call button wraps under the name.

### Edge Cases

- Alternate phone and language show small under the name; email, address and note stay on the
  card design.
- Empty: "No emergency contacts on file". Loading shows placeholder rows and `aria-busy`.

## Requirements

- **FR-001** Same `EmergencyContact` records and props as `emergency-contact-card`.
- **FR-002** The primary is marked in words ("Call first"); colour and icon are extra cues only.
- **FR-003** `variant` (default/plain/muted) from exported `emergencyContactCardListVariants`,
  `dense`, `data-variant` on the root; variants change the surface only.
- **FR-004** `sort`, `onSelect`, `title`, `actions`, `loading`, `loadingRows`; the rest forwarded
  to the root `section`.
- **FR-005** Docs: on the Emergency Contact Card page (`designOf: 'emergency-contact-card'`,
  design "List").

## Success Criteria

- **SC-001** At 320 px every call button shows the full number without truncation.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base card keeps its look; it is labelled design "Card".
