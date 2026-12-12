# Feature Specification: Order List

**Feature Branch**: `020-order-list` | **Created**: 2026-12-12 | **Status**: Implemented

**Input**: ROADMAP.md phase 3, row 4: "order-list (clinical): active orders: kind
(medication/lab/imaging/procedure/diet/nursing/consult), name, detail, priority
(routine/urgent/stat) and status in words, ordered by/at; grouped by kind. Shared type `Order`."

## User Scenarios & Testing

### User Story 1 - Review the chart's orders (P1)

A clinician reviewing a chart wants the orders by kind, the urgent ones first, each with its
status, who placed it and when it is due.

1. **Given** orders, **When** the list renders, **Then** rows are grouped by kind in a fixed
   kind order (or by status when asked), STAT then urgent first inside a group, and empty
   groups are not shown.
2. **Given** an order, **Then** its row shows a kind icon, name, detail, the priority word for
   urgent and STAT (abnormal and critical tones), the status word (Active in the normal tone,
   Held in the abnormal tone, Pending, Completed and Cancelled muted), "Ordered <time> by
   <who>", "Due <time>" and the note.
3. **Given** the orders, **Then** the header counts active, pending, held and STAT orders.

### User Story 2 - Open an order (P2)

1. **Given** `onSelect`, **When** a row is clicked or activated with Enter, **Then** the handler
   receives the order.

### User Story 3 - Fit the list in cards, sheets and panels (P2)

Variants identical in content; dense one line per order; `max` with "Show N more"; loading and
"No orders".

### Edge Cases

- An order with only a kind and a name renders as pending, routine.
- Completed and cancelled names are muted, never struck through.
- When grouped by kind the kind word is not repeated on rows; grouped by status or ungrouped it
  is.

## Requirements

- **FR-001**: `medkit-utils` exports `Order`, `OrderKind`, `OrderPriority` (the task priority
  words), `OrderStatus`, their label tables and orders, and `groupOrders`, with tests.
- **FR-002**: Grouping by kind (default), status or none; STAT, urgent, routine order inside a
  group, stable.
- **FR-003**: Priority and status are words with tones from the theme; colour is never the only
  cue.
- **FR-004**: `variant` from `orderListVariants`, `dense`, `max`, `onSelect`, `timeZone`,
  `loading`, empty state, `title`, `actions`; root is a region named by the title with
  `data-slot`, `data-variant`, `data-dense`; rows `li[data-slot=order-item]` with `data-kind`,
  `data-status`, `data-priority`.
- **FR-005**: Fictional data; tests, registry entry, docs page, npm export, changeset, README
  row and roadmap status.

## Success Criteria

- **SC-001**: In a monochrome rendering STAT, urgent, held and cancelled orders are identifiable
  from words alone.

## Assumptions

- Priority words are shared with tasks (Routine, Urgent, STAT).
- Due and ordered times are shown as given; the list does not compute "overdue".
