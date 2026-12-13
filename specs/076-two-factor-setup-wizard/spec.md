# Feature Specification: Two-Factor Setup (wizard)

**Feature**: `076-two-factor-setup-wizard` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Turn on two-step sign-in one step at a time (P1)

A clinician turning on two-step sign-in sees only the step they are on, with "Step 2 of 3" and a
progress bar above it, and Back and the forward action (Continue, Verify, Done) in a footer.

**Acceptance**: step 1 shows the QR code, account and key with copy; Continue opens step 2 and
focuses its heading; an incomplete or wrong code is refused in words and cleared; a right code
opens step 3 with the recovery codes (copy all, download); Done shows "Two-step sign-in is on."
and calls `onDone`.

### User Story 2 - Fit the wizard (P2)

A developer picks a framed card, no frame or border only, and dense, without the steps changing.

### Edge Cases

- No QR code: the key alone. Clipboard blocked: `onCopy` still receives the text.
- No Back on step 1, nor on step 3 (the code is already verified), as in the base.

## Requirements

- **FR-001** Same props, steps, words and callbacks as `two-factor-setup`; reuses its exported
  `useTwoFactorSetup` hook and step parts, so behaviour never drifts.
- **FR-002** Progress in words ("Step 2 of 3") and as a labelled progress bar.
- **FR-003** `variant` (default/plain/outline) from exported `twoFactorSetupWizardVariants`,
  `dense`, `data-variant` and `data-step` on the root; the rest forwarded to the `section`.
- **FR-004** Docs: lives on the Two-Factor Setup page (`designOf: 'two-factor-setup'`,
  design "Wizard").

## Success Criteria

- **SC-001** The base's flow tests pass against the wizard.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base keeps its step list; it is labelled design "Stepper".
