# Implementation Plan: Opening Hours (compact)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `opening-hours-compact` (opening-hours, medkit-utils, medkit-theme): `section` root with
  `@container/hours`; today block (label, large hours, exception or note, `OpeningHoursStatus`)
  beside or above a seven-column `ul` strip (sr-only "Monday: 08:00–17:00", visible initial and
  stacked times); notes list, emergency and note below.
- Base: `formatExceptionDate` exported from `opening-hours` (no behaviour change).
- Docs: `design: 'Table'` on the base, `designOf` + `design: 'Compact'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/opening-hours-compact/opening-hours-compact.tsx
- [x] T002 [US1] tests next to it
- [x] T003 [US2] notes, exceptions, variants + dense, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs manifest), changeset
- [x] T005 checks
