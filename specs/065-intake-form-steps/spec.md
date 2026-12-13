# Feature Specification: Intake Form (steps)

**Feature**: `065-intake-form-steps` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Fill in the intake one section at a time (P1)

A new patient on a phone or a lobby tablet sees one section per screen under a step indicator
("Step 2 of 7", the current step marked), moves on with Next and back with Back. Next checks only
the section shown: problems are marked in words and focus lands on the first one. Values are kept
when moving between steps.

**Acceptance**: with an empty name, Next stays on "About you", shows "Enter your full name." and
focuses the name field; with valid values Next shows "Contact" and focuses its heading.

### User Story 2 - Review before sending (P1)

The last step lists every answer by section ("Not given" for blanks, "Agreed" for agreements) with
an Edit button per section. Sending submits the same `IntakeFormValues` as `IntakeForm`.

### User Story 3 - Fit the wizard to its place (P2)

Default/plain/outline looks and dense; on a narrow container only the current step is named in
the indicator and the buttons stack.

### Edge Cases

- A reached step can be reopened from the indicator; moving forward validates the step shown.
- "No known allergies" shows as such on the review and drops the allergy text.
- Sending disables Next/Back; failure is reported in words and values are kept.

## Requirements

- **FR-001** Same props, `IntakeFormValues`, validation rules (`validateIntakeForm` per section)
  and record shaping (`intakeFormRecord`) as `intake-form`; nothing duplicated.
- **FR-002** Indicator is a labelled list; the current step carries `aria-current="step"`, each
  step's state is in words ("completed", "current step", "not started").
- **FR-003** `variant` from exported `intakeFormStepsVariants`, `dense`, `data-variant` on the root.
- **FR-004** `onStepChange` reports the step shown.
- **FR-005** Docs: on the Intake Form page (`designOf: 'intake-form'`, design "Steps").

## Success Criteria

- **SC-001** A complete intake takes Next six times and one Send, with no mouse needed.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base keeps its single-page layout and is labelled design "Single page".
