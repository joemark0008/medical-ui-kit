# Implementation Plan: Appointment Request (steps)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- Base `appointment-request` exports (no behaviour change): `AppointmentRequestDraft`,
  `AppointmentRequestErrors`, `initialAppointmentRequestDraft`, `appointmentRequestFieldOrder`,
  `appointmentRequestRecord`, `appointmentRequestDay`, and its select as
  `AppointmentRequestChoiceField`; `src/components/appointment-request.ts`.
- New item `appointment-request-steps`: steps who / when / why / review (consent on review);
  `@container/appointment-steps` root; bar indicator (`ol`, `aria-current="step"`, four named
  segments); focusable step `h3` with a question heading; review blocks with Edit; Back / Next as
  a two-column full-width grid, apart at `@md`. Shell kept in the item file.
- Docs: `design: 'Single page'` on the base, `designOf` + `design: 'Steps'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] base exports + registry/medkit/appointment-request-steps/*.tsx
- [x] T002 [US1][US2] tests next to it (11)
- [x] T003 [US3] variants + dense, shared variant tests
- [x] T004 demo, integration snippets, changeset; template copies of the base re-synced
- [x] T005 lint, typecheck, prettier
