# Feature Specification: Prescription Form (sig)

**Feature**: `071-prescription-form-sig` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Write the directions as one sentence (P1)

A prescriber names the medication, then fills the blanks of one sentence the way it is said:
"Take [1] [tablet] [by mouth] [twice daily] [as needed] for [7] days, dispense [14], refills [0]".
Underneath, the directions read back in plain language as they type ("Take 1 tablet by mouth
twice daily for 7 days. Dispense 14. No refills."). Sending submits the same
`PrescriptionValues` as `prescription-form`, the dose amount and unit joined ("1 tablet").

**Acceptance**: missing medication, dose, route or frequency, a duration that is not whole and
refills over the maximum give the base messages in words; focus moves to the first; sent and
failed are reported in words.

### User Story 2 - Fit the form to its place (P2)

A developer picks the card, outline or plain look and dense, without the fields or behaviour
changing; on a narrow container the sentence wraps.

### Edge Cases

- An initial dose "500 mg" splits into amount 500 and unit mg; a dose without a number goes to
  the unit.
- Routes without a phrase read as "<route> route".

## Requirements

- **FR-001** Same props, `PrescriptionValues`, validation (`validatePrescriptionForm`), focus order
  and record building (`prescriptionFormRecord`) as `prescription-form`.
- **FR-002** Every blank has an accessible name; dose errors mark both dose blanks.
- **FR-003** Live plain-language preview in an `output` with `aria-live="polite"`.
- **FR-004** `variant` (default/outline/plain) from exported `prescriptionFormSigVariants`,
  `dense`, `data-variant` on the root; variants change the frame only.
- **FR-005** Docs: lives on the Prescription Form page (`designOf: 'prescription-form'`,
  design "Sig").

## Success Criteria

- **SC-001** At 672 px the sentence fits on two lines.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base form keeps its look; it is labelled design "Form". No drug data, no interaction checks.
