# Implementation Plan: Discharge Summary (patient)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `discharge-summary-patient` (button, card, skeleton, discharge-summary, medkit-utils,
  medkit-theme): `article` root with `@container/dsp`, header (title, name, stay, draft notice,
  Print), inner grid of `Card` regions; warning card first and full width in the critical-soft
  tone; reuses `courseParagraphs` and `formatFollowUpWhen` from the base.
- Docs: `design: 'Clinical'` on the base, `designOf` + `design: 'Patient'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/discharge-summary-patient/discharge-summary-patient.tsx
- [x] T002 [US1] tests next to it
- [x] T003 [US2] variants + dense, print, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs entry), changeset
- [x] T005 checks
