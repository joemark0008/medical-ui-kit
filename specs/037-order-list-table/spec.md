# Feature Specification: Order List (table)

**Feature**: `037-order-list-table` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Review orders as a table (P1)

A clinician on rounds or a pharmacist verifying orders sees one row per order with columns
Order (name, detail, note), Kind, Priority, Status, Ordered (when, by whom) and Due, grouped by
status under heading rows that name and count each group, STAT first inside a group.

**Acceptance**: given two active orders (one STAT), one pending, one held and one cancelled, the
heading rows read "Active (2)", "Pending (1)", "Held (1)", "Cancelled (1)"; the STAT order comes
first; priority and status show as words ("STAT", "Urgent", "Routine", "Held").

### User Story 2 - Fit the table to its place (P2)

A developer groups by status (default), by kind or not at all, and picks a framed, plain or
striped look and dense, without the content changing. On a narrow container Kind and Ordered
fold under the order name.

### Edge Cases

- No orders: "No orders" (or `emptyMessage`). Missing ordered or due time shows a labelled dash.
- Completed and cancelled orders are muted; cancelled ones are struck through.
- Loading shows placeholder rows and `aria-busy`.

## Requirements

- **FR-001** Same `Order` record and `groupOrders` order as `order-list`; no reshaping.
- **FR-002** Priority and status always in words; tone, badge and icons are extra cues.
- **FR-003** `variant` (default/plain/striped) from exported `orderListTableVariants`, `dense`,
  `data-variant` on the root; variants change surfaces only.
- **FR-004** `selectedId`, `onSelect` (click, Enter, Space; never heading rows),
  `renderActions`, `caption`, `timeZone`, `loading`; the rest forwarded to the root.
- **FR-005** Docs: lives on the Order List page (`designOf: 'order-list'`, design "Table").

## Success Criteria

- **SC-001** Every look passes the same content tests.
- **SC-002** At `max-w-sm` the table shows four columns without losing kind or ordered.

## Assumptions

- Grouping defaults to status (review screens), where the list defaults to kind.
- The base list keeps its look; it is labelled design "List".
