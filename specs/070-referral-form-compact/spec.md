# Feature Specification: Referral Form (compact)

**Feature**: `070-referral-form-compact` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Write a referral in a side sheet without leaving the chart (P1)

A clinician opens a side sheet and fills a short two-column form: labels on the left, inputs on
the right, the priority as a segmented Routine / Urgent / STAT toggle. Sending submits the same
`ReferralValues` record as `referral-form`.

**Acceptance**: missing specialty, reason or patient agreement and a past see-by date give the
base messages in words, focus moves to the first; sent and failed are reported in words; one
priority is always chosen and the group works with arrow keys.

### User Story 2 - Fit the form to its panel (P2)

A developer picks no frame (default, for a sheet), card or muted, and dense, without the fields
or behaviour changing; a narrow container puts the labels above the inputs.

### Edge Cases

- With `specialties` the specialty is a select; without, a text input.
- Clicking the chosen priority again keeps it chosen.

## Requirements

- **FR-001** Same props, `ReferralValues`, validation (`validateReferralForm`), focus order and
  record building (`referralFormRecord`) as `referral-form`.
- **FR-002** Priority is a `ToggleGroup` named "Priority", labels in words.
- **FR-003** `variant` (default/card/muted) from exported `referralFormCompactVariants`, `dense`,
  `data-variant` on the root; variants change the frame only.
- **FR-004** Docs: lives on the Referral Form page (`designOf: 'referral-form'`, design "Compact").

## Success Criteria

- **SC-001** At 448 px (a side sheet) labels sit left of inputs; at 360 px they stack.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base form keeps its look; it is labelled design "Form".
