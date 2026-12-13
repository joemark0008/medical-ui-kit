# Feature Specification: Patient Card (wristband design)

**Feature Branch**: `033-patient-card-wristband`

**Created**: 2026-12-13

**Status**: Implemented

**Input**: "next is patient-card, make another design for it too" → chosen: **wristband**. A
second design of `patient-card` (constitution "Designs", `ui-design` rule 11) on the same
`PatientCardPatient` record.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Positive identification at a glance (Priority: P1)

A nurse at the bedside, a porter collecting a patient or a clerk printing a label checks the
patient's identity and safety flags the way they read a wristband: a horizontal band with the
name large, then MRN, date of birth with age and sex on one line, and the safety flags as
coloured end segments, each with an icon, a short heading and the value in words (ALLERGY
Penicillin, Latex +2 · CODE DNR · ISOLATION Airborne · ALERT Falls risk). Neutral facts (No
known allergies, Full code) are text on the identity line, not segments.

**Independent Test**: Render Maria Clara Santos (DNR, four allergies, airborne, falls risk);
check the name heading, "MRN-00042", date of birth with age, "Female", a list "Safety flags"
with four items whose text names kind and value; render Andres Bonifacio (full code, NKA) and
check "Full code" and "No known allergies" on the identity line and only his alert as a segment.

**Acceptance Scenarios**:

1. Code status other than full → critical segment; allergies, precautions, alerts → abnormal
   segments; order: code, allergies, precautions, alerts (same as the base card).
2. `maxAllergies` limits names with "+N"; the full list is in the segment's title.
3. On a narrow container the segments move under the identity as a row; nothing scrolls.
4. A `barcode` slot renders the consumer's own barcode/QR; the item draws none itself.
5. `onSelect` makes the band a button (click, Enter, Space); `actions` never select it;
   `loading` shows placeholders; malformed dates show raw text without an age.

### User Story 2 - Looks and density (Priority: P2)

`variant` `default` (framed band) / `plain` (no frame), `dense` (tighter, smaller name);
neither changes content or behaviour.

## Requirements _(mandatory)_

- **FR-001**: Same record, vocabulary and flag rules as `patient-card` (shared code, not a copy).
- **FR-002**: Every segment states its kind and value in text; colour is never the only cue.
- **FR-003**: Root is a `section` named by the patient; segments are a list named "Safety flags".
- **FR-004**: `patientCardWristbandVariants` cva map with `data-variant`, plus `dense`.
- **FR-005**: Tests, registry entry depending on `@medkit/patient-card`, docs entry with
  `designOf: 'patient-card'`, fictional demo, npm export, changeset.

## Success Criteria _(mandatory)_

- **SC-001**: Identity and all safety flags read in one horizontal glance at ≥ 640 px.
- **SC-002**: All flags identifiable with colour removed.

## Assumptions

- No generated barcode: a decorative one could be mistaken for a scannable ID (constitution IV).
- Names are shown as recorded; no surname reformatting.
