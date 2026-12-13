# Implementation Plan: Patient Card (wristband)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- `patient-card`: export `patientFlags()` and the `PatientCardFlag` type (adds `short`, the
  segment value: "Airborne" for airborne precautions), plus `precautionShortLabel`.
- New item `patient-card-wristband` (depends on `@medkit/patient-card`, avatar, skeleton):
  `section` root with `@container`; left: optional photo, name `h3`, identity line (MRN mono,
  DOB + age, sex, neutral flags), optional `barcode` slot, `actions`; right: `ul` "Safety
  flags" of tone segments (icon, uppercase heading, value), `border-l` between; below
  `@lg` the list wraps under with `border-t`.
- Docs: `design: 'Card'` on the base, `designOf` + `design: 'Wristband'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared
record and vocabulary through `patient-card`, as `vitals-card-list` does).

## Tasks

- [x] T001 Export `patientFlags`, `PatientCardFlag`, `precautionShortLabel` from patient-card
- [x] T002 [US1] apps/www/registry/medkit/patient-card-wristband/patient-card-wristband.tsx
- [x] T003 [US1] tests next to it
- [x] T004 [US2] variants + dense, shared variant tests
- [x] T005 demo, docs manifest, registry.json, packages/react export, changeset
- [x] T006 checks + screenshots
