# Feature Specification: Care Team Card (list)

**Feature**: `039-care-team-card-list` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Reach the right person from a side panel (P1)

A nurse with the chart open sees the care team as a compact avatar list in the side panel: name,
role and service, "Primary" and "On call" in words, and a call button (and a page button or the
pager number) on each row.

**Acceptance**: given an attending marked primary and a nurse on call with phone and pager, the
attending is first with the word "Primary", the nurse shows "On call", and "Call Dr. Ana Reyes,
0917 555 0101" is a `tel:` link.

### User Story 2 - Fit the list to its place (P2)

A developer picks a framed panel, a plain list or a muted band, and dense, without the content
changing; a long team folds behind "Show N more".

### Edge Cases

- No phone: no call button. Pager without `onPage`: the number shows as text.
- Empty team: "No care team recorded". Loading shows placeholder rows and `aria-busy`.

## Requirements

- **FR-001** Same `CareTeamMember` records and props as `care-team-card` (plus optional `onPage`).
- **FR-002** Primary and on call are words; colour and icon are extra cues only.
- **FR-003** `variant` (default/plain/muted) from exported `careTeamCardListVariants`, `dense`,
  `data-variant` on the root; variants change the surface only.
- **FR-004** `sort`, `max`, `onSelect`, `title`, `actions`, `loading`, `loadingRows`; the rest
  forwarded to the root `section`.
- **FR-005** Docs: on the Care Team Card page (`designOf: 'care-team-card'`, design "List").

## Success Criteria

- **SC-001** At 320 px each member fits one row with its call action.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base card keeps its look; it is labelled design "Card".
