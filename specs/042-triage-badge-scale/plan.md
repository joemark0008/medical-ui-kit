# Implementation Plan: Triage Badge (scale)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `triage-badge-scale` (triage-badge, medkit-utils, medkit-theme): `span role="img"`
  root named by `triageBadgeScaleName()`, five segment spans from `triageLevels`, the current one
  styled by `triageBadgeScaleSegmentVariants` (variant × status), then the word in its tone.
- Reuses `TriageScale` and `defaultTriageScaleName` via `@/components/triage-badge`.
- Docs: `design: 'Badge'` on the base, `designOf` + `design: 'Scale'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, same props).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/triage-badge-scale/triage-badge-scale.tsx
- [x] T002 [US1] tests next to it
- [x] T003 [US2] variants + dense, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs manifest), changeset
- [x] T005 checks
