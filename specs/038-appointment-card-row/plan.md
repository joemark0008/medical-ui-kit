# Implementation Plan: Appointment Card (row)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `appointment-card-row` (badge, skeleton, appointment-card, triage-badge, medkit-utils,
  medkit-theme): `section` root with `@container/appt-row`; inner flex row of a time stub
  (`h3` start, end, duration) and a wrapping body (`dl` of facts with sr-only terms, status badge,
  actions). `appointmentRowTime()` splits the times.
- appointment-card now exports `appointmentModalityIcon` and `appointmentStatusToneClass` (no
  behaviour change) so both designs share icons and tones.
- Docs: `design: 'Card'` on the base, `designOf` + `design: 'Row'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/appointment-card-row/appointment-card-row.tsx
- [x] T002 [US1] tests next to it
- [x] T003 [US2] variants + dense, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs manifest), changeset
- [x] T005 lint, typecheck, tests
