# Implementation Plan: Insurance List (grid)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `insurance-list-grid` (avatar, badge, input, insurance-list, medkit-utils): `section`
  root with `@container/insurers`; heading and note, search (`Input`), `role="status"` results
  line, per-scheme `h3` + labelled `ul` grid of tiles (`Avatar` logo or initials, name or link,
  scheme, plans summary, note unless dense), payment options as badges.
- `columns` 1/2/3 maps to up to 2/3/4 tiles a row via container queries.
- Docs: `design: 'List'` on the base, `designOf` + `design: 'Grid'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/insurance-list-grid/insurance-list-grid.tsx
- [x] T002 [US1] tests next to it
- [x] T003 [US2] search, payment options, variants + dense, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs manifest), changeset
- [x] T005 checks
