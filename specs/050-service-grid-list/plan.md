# Implementation Plan: Service Grid (list)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `service-grid-list` (button, toggle-group, service-grid, medkit-utils): `section` root
  with `@container/services`; heading, intro, department toggle group, then one ruled `ul` (or one
  per department) of rows (link, button or plain) with icon, `h3` name, summary, "Featured" and an
  arrow. Words, props type and grouping come from `@/components/service-grid` and `groupServices`.
- Docs: `design: 'Cards'` on the base, `designOf` + `design: 'List'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/service-grid-list/service-grid-list.tsx
- [x] T002 [US1] tests next to it
- [x] T003 [US2] variants + dense, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs entry), changeset
- [x] T005 checks
