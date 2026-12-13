# Implementation Plan: Fluid Balance (chart)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `fluid-balance-chart` (chart, skeleton, table, fluid-balance, medkit-utils,
  medkit-theme; npm recharts): `section` root; exported `bucketFluids` (hourly or per shift, with
  running balance); `ComposedChart` with `stackOffset="sign"`, intake bar up, output bar down,
  running balance line, `ChartLegend`; sr-only bucket table; by-kind table; shared add form.
- Base `fluid-balance` now exports `FluidEntryForm` and `periodText` (no behaviour change).
- Docs: `design: 'Table'` on the base, `designOf` + `design: 'Chart'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared records).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/fluid-balance-chart/fluid-balance-chart.tsx
- [x] T002 [US1] tests next to it (bucket maths, summary, plot, sr table)
- [x] T003 [US2] groupBy shift, by-kind totals, add form, loading/empty
- [x] T004 variants + dense, shared variant tests
- [x] T005 demo, integration snippets, changeset
- [x] T006 checks (vitest, eslint, tsc)
