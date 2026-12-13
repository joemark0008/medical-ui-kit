# Implementation Plan: Invoice Summary (receipt)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `invoice-summary-receipt` (button, invoice-summary, medkit-utils, medkit-theme):
  `article` root capped at 22 rem (80 mm in print); centred header with `dl` of dates and payer;
  charges as a labelled `ul` of two-column grid rows; totals `dl` with a double rule above the
  balance; status line with the base icon and the word; dashed rules between blocks.
- Reuses `invoiceSummaryLabel`, `invoiceStatusIcon`, `invoiceStatusLabel` from the base.
- Docs: `design: 'Document'` on the base, `designOf` + `design: 'Receipt'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/invoice-summary-receipt/invoice-summary-receipt.tsx
- [x] T002 [US1] tests next to it
- [x] T003 [US2] print width, variants + dense, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs entry), changeset
- [x] T005 checks
