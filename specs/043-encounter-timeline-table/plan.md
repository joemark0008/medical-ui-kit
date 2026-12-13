# Implementation Plan: Encounter Timeline (table)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `encounter-timeline-table` (badge, button, card, skeleton, table, encounter-timeline,
  medkit-utils, medkit-theme): `Card` region, shadcn `Table` with five column headers and one
  `tbody` per day whose first row is a `th scope="rowgroup"` day header.
- Reuses `groupEncountersByDay`, `encounterKindIcon`, `encounterStatusTone`,
  `encounterClinician`, `flaggedLabel`, `noMatchMessage` and `encounterTime`.
- Base change: `encounterTime` (and its `EncounterTimeText` type) exported from
  `encounter-timeline`; no behaviour change. New re-export `apps/www/src/components/encounter-timeline.ts`.
- Docs: `design: 'Timeline'` on the base, `designOf` + `design: 'Table'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/encounter-timeline-table/encounter-timeline-table.tsx
- [x] T002 [US1] tests next to it
- [x] T003 [US2] variants + dense, filter, cap, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs manifest), changeset
- [x] T005 checks
