# Implementation Plan: Vitals Chart (compact)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `vitals-chart-compact` (chart, skeleton, table, vitals-chart, vitals-card,
  medkit-utils, medkit-theme; npm recharts): `figure` root; reuses `assessPoints`,
  `valueDomain`, `describePoint`, `vitalStatusColor` from `@/components/vitals-chart`; exported
  `vitalChange`; hidden-axis `LineChart` with the reference band and dots on flagged readings;
  `dl` of min/max/ref; sr-only readings table.
- Docs: `design: 'Chart'` on the base, `designOf` + `design: 'Compact'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared records).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/vitals-chart-compact/vitals-chart-compact.tsx
- [x] T002 [US1] tests next to it
- [x] T003 [US2] caption, sr-only table, showTable, empty/loading
- [x] T004 variants + dense, shared variant tests
- [x] T005 demo, integration snippets, changeset
- [x] T006 checks (vitest, eslint, tsc)
