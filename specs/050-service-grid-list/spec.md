# Feature Specification: Service Grid (list)

**Feature**: `050-service-grid-list` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Scan a clinic's services as a list (P1)

A visitor to a clinic site reads the services as a ruled list: icon, name, summary, "Featured" in
words and a link arrow per row, grouped under department sub-headings like the cards.

**Acceptance**: given eight services in three departments with `grouped`, the list shows each
department as a sub-heading with its rows; a featured service reads "Featured"; a row with an
`href` is a link; an empty list reads "No services listed".

### User Story 2 - Same controls as the grid (P2)

A developer swaps `ServiceGrid` for `ServiceGridList` with the same props: department filter,
"Show all N services" cap, rows as buttons with `onSelect`, footer, a framed, muted or plain look
and dense.

### Edge Cases

- No department: the row goes under "Other services", last. `columns` is accepted and ignored.
- Narrow container: the summary drops under the name; nothing is cut off.

## Requirements

- **FR-001** Same `Service` record and `ServiceGrid` props; no reshaping.
- **FR-002** Featured is a word with an icon, never colour alone.
- **FR-003** `variant` (default/muted/plain) from exported `serviceGridListVariants`, `dense`,
  `data-variant` on the root; variants change surfaces only.
- **FR-004** Docs: lives on the Service Grid page (`designOf: 'service-grid'`, design "List").

## Success Criteria

- **SC-001** At 1100 px every row is one line (icon, name, summary, featured, arrow).
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base grid keeps its look; it is labelled design "Cards".
