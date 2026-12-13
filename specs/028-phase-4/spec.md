# Feature Specification: Phase 4 clinical items

**Feature Branch**: `028-phase-4` | **Created**: 2026-12-13 | **Status**: In progress
**Input**: "please start phase 4 in roadmap" (ROADMAP.md Phase 4 candidates)

## User Scenarios & Testing

### User Story 1 - Book and see the day (P1)

A scheduler opens a day view with one column per clinician or room and sees every appointment
as a block at its time, the status in words, and can click a block or an empty slot.

**Acceptance**: `schedule-grid` lays `Appointment[]` out by `ScheduleResource` columns on a
time axis (configurable day start, end and slot minutes), each block names patient, type and
status, overlapping blocks stay readable, "Now" line when the day is today, keyboard reachable,
empty day says so.

### User Story 2 - Record vitals, intake and output (P1)

A nurse enters a set of vitals in one form with validation and gets `VitalReading[]` back;
records fluid intake and output and sees running totals and the balance for the period.

**Acceptance**: `vitals-entry` fields per vital kind from `vitalDefinitions` of
`@/components/vitals-card` (blood pressure as two fields), taken-at, note; range hints in
words, values outside the critical bounds flagged in words before submit (not blocked), submit
gives readings. `fluid-balance` table of `FluidEntry[]` by time with direction and kind in
words, totals per kind, intake/output/balance summary (sign in words and symbol), optional add
form (`onAdd`), period grouping by shift.

### User Story 3 - Follow growth (P2)

A paediatric chart shows a child's measurements plotted against the reference curves the
application supplies, with the percentile in words for the latest point.

**Acceptance**: `growth-chart` on the shadcn `chart` primitive: reference curves labelled by
percentile, measurements as points, latest point described in words ("8.2 kg at 9 m, about
the 60th percentile of Illustrative demo curves"), tooltip in words, measure switch when
several references are given, source named on the chart, no reference data bundled.

### User Story 4 - Discharge document (P2)

A discharge summary as a readable document: admission and discharge dates, diagnoses,
course, medication changes grouped New/Changed/Continue/Stop, follow-up, instructions,
pending results, return precautions, status and signature.

### User Story 5 - Intake and consent forms (P2)

`intake-form` collects identity, contact, emergency contact, payer, reason, history (free
text), language and the two acknowledgements; `consent-form` lists statements to acknowledge,
a decision, signer name and relationship, witness and interpreter, date; both validate on
submit with field errors and focus, follow `appointment-request`'s pattern (plain state +
shadcn `field`, no form library).

## Requirements

- FR-001 Seven items (`schedule-grid`, `vitals-entry`, `fluid-balance`, `growth-chart`,
  `discharge-summary`, `intake-form`, `consent-form`), categories workflow/clinical, each with
  `variant` + `dense`, tests, demo, docs entry, registry entry, npm export, changeset.
- FR-002 Records from `medkit-utils` (Phase 4 section) and `Appointment`, `Patient`,
  `NoteStatus`; `vitals-entry` reuses `vitalDefinitions`/`VitalReading` from `vitals-card`.
- FR-003 No clinical decisions: flags and ranges are presentation defaults; growth charts take
  reference curves from the application and name the source.
- FR-004 Fictional data; forms collect no more than the record defines.

## Out of scope

Listing in the shadcn registry directory is a submission, not code; left for the user.
