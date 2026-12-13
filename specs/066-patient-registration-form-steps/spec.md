# Feature Specification: Patient Registration Form (steps)

**Feature**: `066-patient-registration-form-steps` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Register a patient one section at a time (P1)

A registrar at the front desk (or a patient on a kiosk) sees one section per screen under a step
indicator ("Step 3 of 8", the current step marked) and moves with Next and Back. Next checks only
the section shown: problems are marked in words and focus lands on the first one. Values are kept
when moving between steps.

**Acceptance**: with only the family name, Next stays on "Identity", lists the given name, date of
birth and sex messages and focuses the given name; with valid values Next shows "Contact" and
focuses its heading.

### User Story 2 - Review the record before saving (P1)

The last step lists the record by section (address as one formatted block, "Not given" for
blanks) with an Edit button per section. Saving submits the same `PatientRegistration` as
`PatientRegistrationForm`.

### User Story 3 - Fit the wizard to its place (P2)

Default/plain/outline looks and dense; on a narrow container only the current step is named in
the indicator and the buttons stack.

### Edge Cases

- `mrnField` adds the record number to Identity and to the review.
- Leaving out the address section leaves `address` undefined, as in the base.
- Saving disables Next/Back; failure is reported in words and values are kept.

## Requirements

- **FR-001** Same props, `PatientRegistration`, validation (`validatePatientRegistrationForm` per
  section) and record shaping (`patientRegistrationFormRecord`) as the base; nothing duplicated.
- **FR-002** Indicator is a labelled list; the current step carries `aria-current="step"`; states
  in words.
- **FR-003** `variant` from exported `patientRegistrationFormStepsVariants`, `dense`,
  `data-variant` on the root; `onStepChange` reports the step shown.
- **FR-004** Docs: on the Patient Registration Form page (`designOf`, design "Steps").

## Success Criteria

- **SC-001** A full registration needs no mouse: Next seven times and one Register.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base keeps its single-page layout and is labelled design "Single page".
