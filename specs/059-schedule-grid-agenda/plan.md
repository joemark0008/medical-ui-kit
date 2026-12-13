# Implementation Plan: Schedule Grid (agenda)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `schedule-grid-agenda` (button, skeleton, schedule-grid, medkit-utils, medkit-theme):
  `section` root with `@container/agenda`; reuses `layoutBlocks`, `deriveResources`, `slotInstant`,
  `dayLabel`, `timeOf`, `scheduleStatusTone` from `@/components/schedule-grid` (the last three
  helpers newly exported from the base, no behaviour change).
- Groups by slot or by column; each row is a 2-column grid that becomes 4 columns at `@xl`.
- Docs: `design: 'Grid'` on the base, `designOf` + `design: 'Agenda'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared records).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/schedule-grid-agenda/schedule-grid-agenda.tsx
- [x] T002 [US1] tests next to it
- [x] T003 [US2] groupBy, onSelect, onSlotSelect, Now marker
- [x] T004 variants + dense, shared variant tests
- [x] T005 demo, integration snippets (registry.json, docs entry), changeset
- [x] T006 checks (vitest, eslint, tsc)
