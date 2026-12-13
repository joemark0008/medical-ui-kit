# Implementation Plan: Growth Chart (compact)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- Base `growth-chart`: export `measurementsFor` and the `AssessedMeasurement` type (no behaviour
  change).
- New item `growth-chart-compact` (button, chart, skeleton, table, growth-chart, medkit-utils,
  recharts): `section` with `@container/growth`, `ul` grid of tiles (`h4` measure, value and age,
  percentile words, change line with a trend arrow, recharts sparkline in `role="img"` named in
  words), reference source line, a table of every reading (sr-only unless `showPercentileTable`).
- Docs: `design: 'Chart'` on the base, `designOf` + `design: 'Compact'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, same props).

## Tasks

- [x] T001 [US1] base exports
- [x] T002 [US1] apps/www/registry/medkit/growth-chart-compact/growth-chart-compact.tsx
- [x] T003 [US1] tests next to it
- [x] T004 [US2] variants + dense, shared variant tests
- [x] T005 demo, integration snippets (registry.json, docs manifest), changeset
- [x] T006 checks
