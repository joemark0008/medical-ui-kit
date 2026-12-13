# Feature Specification: Invoice Summary (receipt)

**Feature**: `063-invoice-summary-receipt` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Hand the patient a receipt (P1)

A cashier prints or shows a narrow till receipt for a visit: a centred header with the number,
dates and payer, each charge as a two-column row (description left, amount right, "2 × $15.50 ·
85025" under it), then the totals and the status spelled out at the foot.

**Acceptance**: for a partially paid bill the totals read Subtotal $160.00, Covered by payer
−$100.00, Patient share $60.00, Paid −$20.00, Balance due $40.00, and the foot reads "Status:
Partially paid"; a paid bill reads "Nothing owed".

### User Story 2 - Print it at 80 mm (P2)

The receipt is at most 22 rem wide on screen and 80 mm wide in print; the Print button and the
actions are hidden on paper. Default, outline and plain looks and dense change the paper only.

### Edge Cases

- No payer share or payments: those rows are left out. No lines: "No charges".
- Overdue, void and draft are words with an icon; colour is an extra cue only.

## Requirements

- **FR-001** Same `InvoiceRecord` and `invoiceTotals` as `invoice-summary`; base vocabulary and
  status icons reused. The record has no tax or discount fields, so the payer's cover is the
  deduction row.
- **FR-002** Figures in monospaced tabular digits; status always in words.
- **FR-003** `variant` (default/outline/plain) from `invoiceSummaryReceiptVariants`, `dense`,
  `data-variant`/`data-dense` on the root.
- **FR-004** `locale`, `header`, `actions`, `printable`; rest forwarded to the root `article`.
- **FR-005** Docs on the Invoice Summary page (`designOf: 'invoice-summary'`, "Receipt").

## Success Criteria

- **SC-001** Print width is 80 mm; every amount right-aligns in one column.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base invoice is labelled design "Document".
