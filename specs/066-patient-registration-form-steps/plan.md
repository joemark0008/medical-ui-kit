# Implementation Plan: Patient Registration Form (steps)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- Base `patient-registration-form` exports (no behaviour change): `PatientRegistrationFormDraft`,
  `initialPatientRegistrationFormDraft`, `patientRegistrationFormFieldOrder`,
  `patientRegistrationFormRecord`, `patientRegistrationFormDay`;
  `src/components/patient-registration-form.ts`.
- New item `patient-registration-form-steps`: the wizard shape of `intake-form-steps` (indicator
  `ol` with `aria-current="step"`, focusable step `h3`, review blocks with Edit, Back / Next bar),
  shell kept in the item file so it installs on its own.
- Docs: `design: 'Single page'` on the base, `designOf` + `design: 'Steps'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] base exports + registry/medkit/patient-registration-form-steps/*.tsx
- [x] T002 [US1][US2] tests next to it (11)
- [x] T003 [US3] variants + dense, shared variant tests
- [x] T004 demo, integration snippets, changeset
- [x] T005 lint, typecheck, prettier
