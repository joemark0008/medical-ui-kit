# Implementation Plan: Prescription Form (sig)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `prescription-form-sig` (button, checkbox, field, input, select, separator, textarea,
  prescription-form, medkit-utils, medkit-theme): `form` root with `@container/rx-sig`;
  medication field, then a `fieldset` "Directions" holding one wrapping sentence of inline
  inputs (sr-only labels), a small route `Select` and the as-needed checkbox, errors listed under
  it; plain-language preview `output`; instructions, indication and substitution below.
- Exports `prescriptionPlainSig`, `prescriptionRoutePhrase`, `splitDose`.
- Base: export `PrescriptionFormDraft`, `initialPrescriptionFormDraft`,
  `prescriptionFormFieldOrder`, `prescriptionFormDuration` and `prescriptionFormRecord` from
  `prescription-form` (no behaviour change).
- Docs: `design: 'Form'` on the base, `designOf` + `design: 'Sig'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/prescription-form-sig/prescription-form-sig.tsx
- [x] T002 [US1] tests next to it
- [x] T003 [US2] variants + dense, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs entry), changeset
- [x] T005 checks
