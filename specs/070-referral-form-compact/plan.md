# Implementation Plan: Referral Form (compact)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `referral-form-compact` (button, checkbox, field, input, select, separator, textarea,
  toggle-group, referral-form, medkit-utils, medkit-theme): `form` root with
  `@container/referral-compact`; each row a `Field` that becomes a `9rem | 1fr` grid at
  `@md`; priority `ToggleGroup` (single, never empty) named by its label; footer with the button.
- Base: export `ReferralFormDraft`, `initialReferralFormDraft`, `referralFormDay`,
  `referralFormFieldOrder` and `referralFormRecord` from `referral-form` (no behaviour change).
- Docs: `design: 'Form'` on the base, `designOf` + `design: 'Compact'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/referral-form-compact/referral-form-compact.tsx
- [x] T002 [US1] tests next to it (keyboard path on the priority)
- [x] T003 [US2] variants + dense, shared variant tests
- [x] T004 demo (inline, narrow, in a Sheet), integration snippets, changeset
- [x] T005 checks
