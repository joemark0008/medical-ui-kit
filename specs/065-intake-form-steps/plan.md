# Implementation Plan: Intake Form (steps)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- Base `intake-form` exports (no behaviour change): `IntakeFormDraft`, `initialIntakeFormDraft`,
  `intakeFormFieldOrder`, `intakeFormRecord`, `intakeFormDay`; `src/components/intake-form.ts`.
- New item `intake-form-steps`: `form` root with `@container/intake-steps`; header; step indicator
  (`ol`, `aria-current="step"`, reached steps are ghost buttons); one `section` per step with a
  focusable `h3`; review blocks (`h4` + Edit + `dl`); Back / Next (submit) bar. The wizard shell
  (indicator, review block, nav) lives in the item file so it installs on its own.
- Docs: `design: 'Single page'` on the base, `designOf` + `design: 'Steps'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] base exports + apps/www/registry/medkit/intake-form-steps/intake-form-steps.tsx
- [x] T002 [US1][US2] tests next to it (12)
- [x] T003 [US3] variants + dense, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs entry), changeset
- [x] T005 lint, typecheck, prettier
