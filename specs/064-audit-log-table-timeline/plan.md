# Implementation Plan: Audit Log Table (timeline)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `audit-log-table-timeline` (button, input, label, select, audit-log-table,
  medkit-utils, medkit-theme): `section` root, the base toolbar plus an order button, then a
  `section` per day (`h3` day heading) holding an `ol` of entries on a three-column grid (time,
  icon dot on a vertical rule, body). Body becomes a ghost `Button` with `aria-pressed` when
  `onSelect` is given.
- Exported helpers `groupAuditEventsByDay` and `formatAuditDay`; vocabulary, icons, actions,
  filter and sort come from the base.
- Docs: `design: 'Table'` on the base, `designOf` + `design: 'Timeline'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/audit-log-table-timeline/audit-log-table-timeline.tsx
- [x] T002 [US1] [US2] [US3] tests next to it
- [x] T003 variants + dense, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs entry), changeset
- [x] T005 checks
