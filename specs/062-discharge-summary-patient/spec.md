# Feature Specification: Discharge Summary (patient)

**Feature**: `062-discharge-summary-patient` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Take the summary home and understand it (P1)

A patient or family member reads the discharge record as large, plain-language cards: the
warning signs first ("Come back or get help if"), then what happened, your medicines, follow-up
appointments, things to do at home, results still to come and who looked after you.

**Acceptance**: given a signed summary, the page is titled "Your hospital stay" with the name,
"9 Dec 2026 to 12 Dec 2026 · 2 days in hospital"; medicines read "Start taking (new)", "Take
differently (changed)", "Keep taking", "Stop taking"; every sentence comes from the record.

### User Story 2 - Print it and fit it (P2)

A Print button prints the cards one after another; default, soft and plain looks and dense
change surfaces and type size only.

### Edge Cases

- Empty sections are left out; the "What happened" and "Who looked after you" cards always show.
- A draft says "Draft: this summary is not final yet" in words. Bad dates are left out.
- Loading shows placeholders and `aria-busy`.

## Requirements

- **FR-001** Same `DischargeSummaryRecord` as `discharge-summary`; no new clinical text, only
  friendly headings (exported `dischargePatientHeading`, `dischargePatientMedicineHeading`).
- **FR-002** Warning signs marked in words and icon, never colour alone.
- **FR-003** `variant` (default/soft/plain) from `dischargeSummaryPatientVariants`, `dense`,
  `data-variant`/`data-dense` on the root.
- **FR-004** `title`, `contact` slot, `printable`, `actions`, `loading`; rest forwarded to the
  root `article`.
- **FR-005** Docs on the Discharge Summary page (`designOf: 'discharge-summary'`, "Patient").

## Success Criteria

- **SC-001** Body type is 18 px (16 px dense); two columns from a 672 px container.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base summary is labelled design "Clinical".
