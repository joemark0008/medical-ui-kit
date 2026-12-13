# Implementation Plan: Vitals Entry (compact)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- Base `vitals-entry`: export `initialValues`, `parseNumber` and `vitalsEntryBloodPressureKeys`
  (no behaviour change).
- New item `vitals-entry-compact` (button, field, input, input-group, tooltip, vitals-entry,
  vitals-card): `form` with a wrapping flex row of `Field`s: taken-at, one `InputGroup` per vital
  with the unit addon, a tooltip and sr-only description for the usual range, an inline flag in
  words; blood pressure as a `FieldSet` pair; optional one-line note; Save.
- Docs: `design: 'Form'` on the base, `designOf` + `design: 'Compact'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, same props).

## Tasks

- [x] T001 [US1] base exports
- [x] T002 [US1] apps/www/registry/medkit/vitals-entry-compact/vitals-entry-compact.tsx
- [x] T003 [US1] tests next to it
- [x] T004 [US2] variants + dense, shared variant tests
- [x] T005 demo, integration snippets (registry.json, docs manifest), changeset
- [x] T006 checks
