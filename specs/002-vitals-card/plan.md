# Implementation Plan: Vitals Card

**Branch**: `002-vitals-card` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

## Summary

A `vitals-card` registry item: a shadcn `Card` holding a responsive grid of vital-sign tiles.
Each tile formats a reading from a definition table, assesses it against a reference range and
shows the status in words and theme colour. The default definitions are exported and can be
overridden per reading or per card.

## Technical Context

**Language/Version**: TypeScript strict, React 19
**Primary Dependencies**: shadcn `card`, `badge`, `skeleton`; `@medkit/medkit-utils`
(`formatDateTime`, new); `@medkit/medkit-theme` tokens `medkit-normal|abnormal|critical`
**Testing**: Vitest + React Testing Library
**Constraints**: theme tokens only, status always carries text, fictional demo data

## Constitution Check

- **I. You own the code**: one file with the definitions table at the top so consumers can edit
  ranges in place. ✔
- **II. Build on shadcn**: `Card*`, `Badge`, `Skeleton`; status colour via the `medkit-theme`
  tokens, which this item depends on. ✔
- **III. Accessible**: readings are a `dl` of `dt`/`dd`; status text is visible, not only in a
  colour; tests query by term/definition roles and text. ✔
- **IV. Clinical honesty**: defaults are presentation values, documented as such; override
  paths exist at three levels (reading `range`, card `definitions`, reading `status`). ✔
- **V. Simplicity**: assessment is one pure function; no provider or context. ✔

## Project Structure

```text
specs/002-vitals-card/{spec,plan,tasks}.md
apps/www/registry.json                              # + vitals-card
apps/www/registry/medkit/lib/medkit.ts              # + formatDateTime
apps/www/registry/medkit/vitals-card/
├── vitals-card.tsx
└── vitals-card.test.tsx
apps/www/src/components/ui/card.tsx                 # added via shadcn CLI
apps/www/src/demos/vitals-card.tsx
apps/www/src/docs/registry.tsx                      # + manifest entry
```

## Design

- `assessVital(value, range)` → `{ status, flag }`: critical bounds checked first, then
  low/high, else normal; no range → unknown.
- Blood pressure: value `{ systolic, diastolic }`, definition carries `systolic` and
  `diastolic` ranges; the worse assessment wins (critical > abnormal > normal).
- `VitalSign` tile is exported too so consumers can lay tiles out themselves.
- Status visuals: `Badge variant="outline"` with text, `text-medkit-*` on the badge and a
  left border on the tile in the same token.

## Complexity Tracking

None.
