# Implementation Plan: Immunization List (grid)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `immunization-list-grid` (badge, button, card, skeleton, table, immunization-list,
  medkit-utils, medkit-theme): `Card` region with the list's header and summary, then a shadcn
  `Table`: row headers per vaccine with the dose count, columns "Dose N" plus "Booster".
- `immunizationGrid()` places doses in columns; `immunizationGridCellText()` words a cell.
- Reuses the list's status tone/icon, summary, dose count and empty-state messages via
  `@/components/immunization-list` (new re-export in `apps/www/src/components/`).
- Docs: `design: 'List'` on the base, `designOf` + `design: 'Grid'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/immunization-list-grid/immunization-list-grid.tsx
- [x] T002 [US1] tests next to it
- [x] T003 [US2] variants + dense, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs manifest), changeset
- [x] T005 checks
