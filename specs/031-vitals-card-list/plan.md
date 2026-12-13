# Implementation Plan: Vitals Card (list design)

**Branch**: `031-vitals-card-list` | **Date**: 2026-12-13 | **Spec**: [spec.md](./spec.md)

## Summary

New registry item `vitals-card-list`: the `VitalReading[]` that `vitals-card` shows as a tile
grid, rendered as one compact row per vital inside a Card. It imports the record types,
assessment, formatting, `RangeBar`, `Sparkline` and `summarizeVitals` from
`@/components/vitals-card` (as `vitals-chart` and `vitals-entry` already do), so both designs
always agree on status. Adds `vitalsCardListVariants` (`default`, `flush`) and `dense`.

**Purpose / clinical screen**: patient sidebar, chart side panel, handover list, ward
overview drawer: anywhere 280–420 px wide where the tile grid is too tall.

## Technical Context

**Language/Version**: TypeScript strict, React 19
**Primary Dependencies**: shadcn `card`, `skeleton`; `@medkit/vitals-card`, `@medkit/medkit-utils`,
`@medkit/medkit-theme`; `class-variance-authority`
**Testing**: Vitest + Testing Library (jsdom), accessible queries
**Target Platform**: shadcn registry item + `@joemark0008/medkit` npm package
**Project Type**: component library (registry) + Vite docs site
**Performance Goals**: n/a (≤ ~15 rows)
**Constraints**: theme tokens only; status has a word; no horizontal scroll at 280 px
**Scale/Scope**: 1 item, 1 demo, 1 docs entry

## Constitution Check

| Gate                                                                             | Status               |
| -------------------------------------------------------------------------------- | -------------------- |
| I. You own the code: one readable file, props mirror `VitalsCard`                | Pass                 |
| II. shadcn Card/Skeleton, theme tokens, words with colour                        | Pass                 |
| III. `dl` with `dt`/`dd`, named range bars, tests via roles/text                 | Pass                 |
| IV. Fictional demo data; ranges remain consumer-validated defaults               | Pass                 |
| V. No new shared abstraction: reuses `vitals-card` exports, no base component    | Pass                 |
| Designs rule: own item `<component>-<design>`, `designOf`, own `variant`/`dense` | Pass                 |
| Shared record type in `medkit-utils`                                             | Deviation, see below |

Post-design re-check: unchanged.

## Project Structure

```text
apps/www/registry/medkit/vitals-card-list/
├── vitals-card-list.tsx
└── vitals-card-list.test.tsx
apps/www/registry.json                 # + item
apps/www/src/components/vitals-card-list.ts   # docs re-export (like vitals-card.ts)
apps/www/src/demos/vitals-card-list-demo.tsx
apps/www/src/docs/registry.tsx         # + manifest entry, designOf: 'vitals-card'
packages/react/src/index.ts            # + export
.changeset/vitals-card-list.md
```

## Complexity Tracking

| Violation                                                 | Why Needed                                                               | Simpler Alternative Rejected Because                                                         |
| --------------------------------------------------------- | ------------------------------------------------------------------------ | -------------------------------------------------------------------------------------------- |
| `VitalReading` lives in `vitals-card`, not `medkit-utils` | Already the established home; `vitals-chart`/`vitals-entry` depend on it | Moving it is a cross-item refactor with a breaking change for installed copies; out of scope |
