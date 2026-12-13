# Feature Specification: Vitals Entry (compact)

**Feature**: `081-vitals-entry-compact` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Record a round of vitals in one row (P1)

A nurse at the bedside or in a flowsheet types a set of vitals into one strip: small labelled
inputs with the unit as a suffix, the usual range on hover, then Save. A value outside the usual
range is flagged inline in words ("High", "Critical low") and still saves.

**Acceptance**: heart rate 110 shows "High" next to the input and in its description; SpO₂ 88
shows "Critical low"; Save sends the same readings and meta as `vitals-entry`. An empty Save says
"Enter at least one value." and focuses the first input.

### User Story 2 - Fit the row to its place (P2)

A developer picks a framed strip, a plain row or a muted band, and dense, without the fields
changing; on a narrow container the row wraps.

### Edge Cases

- Diastolic at or above systolic, text, and values beyond input bounds: the base messages under
  the input, focus on the first problem.
- Saving disables Save; a failure is reported in words and keeps the entries; success offers
  "Record another".

## Requirements

- **FR-001** Same props, `VitalsEntryValues`, definitions, `validateVitalsEntry`, `readingsOf`
  and `onSubmit` contract as `vitals-entry`; imported, not copied.
- **FR-002** Flags use the `vitals-card` words (`statusLabel`), tone and icon as extra cues only.
- **FR-003** `variant` (default/plain/muted) from exported `vitalsEntryCompactVariants`,
  `dense`, `data-variant` on the root; variants change the surface only.
- **FR-004** Docs: lives on the Vitals Entry page (`designOf: 'vitals-entry'`, design "Compact").

## Success Criteria

- **SC-001** At 1100 px the default six vitals, time and Save fit in at most two lines.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base form keeps its look; it is labelled design "Form".
