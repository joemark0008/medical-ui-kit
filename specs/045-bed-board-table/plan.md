# Implementation Plan: Bed Board (table)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `bed-board-table` (badge, button, card, skeleton, table, bed-board, triage-badge,
  medkit-utils, medkit-theme): `Card` region with the shadcn `Table`; one `TableBody` per bay
  with a row-group header and the bay's summary line; one row per bed.
- Reuses `bedStatusIcon`, `bedStatusTone`, `bedSexLetter`, `summarizeBedsLine` and
  `bedToneClass` (now exported, renamed from the private `toneClass`) from `bed-board`.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/bed-board-table/bed-board-table.tsx
- [x] T002 [US1, US2] tests next to it
- [x] T003 [US3] variants + dense, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs manifest), changeset
- [x] T005 checks (vitest, eslint, tsc)
