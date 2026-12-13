# Implementation Plan: Two-Factor Setup (wizard)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- `two-factor-setup` exports `useTwoFactorSetup`, `twoFactorSetupSteps`,
  `twoFactorSetupStepLabel`, `TwoFactorSetupScan`, `TwoFactorSetupCodeField`,
  `TwoFactorSetupRecovery`, `TwoFactorSetupFinished`, and uses them itself (no behaviour change).
- New item `two-factor-setup-wizard` (button, progress, @medkit/two-factor-setup): header with
  "Step N of 3", title and `Progress`; one step body; footer with Back and the forward action.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, same props).

## Tasks

- [x] T001 [US1] export the parts from two-factor-setup; base tests still pass
- [x] T002 [US1] apps/www/registry/medkit/two-factor-setup-wizard/two-factor-setup-wizard.tsx
- [x] T003 [US1] tests next to it
- [x] T004 [US2] variants + dense, shared variant tests
- [x] T005 demo, integration snippets, changeset; checks (vitest, eslint, tsc)
