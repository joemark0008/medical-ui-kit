# Implementation Plan: Stat Card (meter) + Stat Card Strip

**Branch**: `032-stat-card-meter` | **Date**: 2026-12-13 | **Spec**: [spec.md](./spec.md)

## Summary

1. `medkit-utils`: add `max?`, `target?` to `Stat`; add `statMeter(stat)` (domain, value,
   target, text) used by both designs.
2. `stat-card`: new layout. Header row = label + tone word (dot + word); figure + unit; delta
   chip (icon, signed value, period); `StatMeter` (role meter, fill in tone colour, target tick
   - "Target n", "of max unit" at the end); hint. Top rule in tone colour for
     abnormal/critical. Export `StatMeter`, `StatDelta`, `StatToneWord` for the strip.
3. `stat-card-strip` (new item, depends on `@medkit/stat-card`): Card > `ul` grid with
   container queries (2 → 3 → n columns), hairline rules between cells, each cell the tile's
   content; stretched label button for `onSelect`, `aria-current` on `selectedId`; loading,
   empty; `statCardStripVariants` default/plain, `dense`.

**Screen**: ward and ED dashboards, `dashboard-shell` headers.
**Primitives**: card, skeleton (badge no longer needed by the tile).

## Constitution Check

| Gate                                                                        | Status |
| --------------------------------------------------------------------------- | ------ |
| I readable, own the code; visual change noted in changeset                  | Pass   |
| II tokens only; tone has a word                                             | Pass   |
| III meter role with value text; list semantics; keyboard selection          | Pass   |
| IV fictional data                                                           | Pass   |
| V strip reuses tile parts, no new base abstraction                          | Pass   |
| Designs rule: `stat-card-strip`, `designOf: 'stat-card'`, own variant/dense | Pass   |

## Files

```text
apps/www/registry/medkit/lib/medkit.ts            # Stat.max/target, statMeter()
apps/www/registry/medkit/stat-card/*              # restyle + exports, tests
apps/www/registry/medkit/stat-card-strip/*        # new item + tests
apps/www/registry.json, src/docs/registry.tsx, src/demos/{stat-card,stat-card-strip}.tsx,
src/demos/shell-data.ts, packages/react/src/index.ts, .changeset/*.md
```
