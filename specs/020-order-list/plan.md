# Implementation Plan: Order List

**Branch**: `020-order-list` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

## Summary

An `order-list` registry item (category clinical) on the shadcn `Card`: orders grouped by kind
or status with a kind icon per row, priority and status words, ordered-by and due lines. The
`Order` record and `groupOrders` go into `medkit-utils`.

## Constitution Check

- I: one file; icons and tones at the top; words in `medkit-utils`. ✔
- II: `Card`, `Badge`, `Button`, `Skeleton`; cva; tokens only. ✔
- III: region named by the title, lists named by group headings, rows as buttons when
  selectable; tests through `getByRole`. ✔
- IV: status and priority are the record's; no overdue inference. ✔
- V: `groupOrders` is one function with two keys; no filters. ✔

## Design

- `orderListVariants = cva('gap-3', { variant: { default, plain, outline }, dense })`.
- `OrderItem` (`li`): kind icon, name (+ kind word unless `showKind` false), detail, "Ordered
  <datetime> by <who> · Due <datetime>", note; right column: priority badge, status word (Held
  with a pause icon).
- `OrderList`: `Card role="region"`, summary from `summarizeOrdersLine`, one `section` + `h4` +
  `ul` per group; `max` across groups.

## Complexity Tracking

None.
