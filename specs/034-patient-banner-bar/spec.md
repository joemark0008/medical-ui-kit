# Feature Specification: Patient Banner (bar)

**Feature**: `034-patient-banner-bar` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Identify the patient at a glance from a chart header (P1)

A clinician working in a chart or order screen sees one slim line at the top: name, sex and age,
date of birth, MRN and status, plus the allergies named in words. The line stays short enough to
pin at the top of the page.

**Acceptance**: given a patient with allergies, the bar shows the name as a heading, "F · 36 y",
the date of birth, the MRN verbatim and a chip "Allergies: Penicillin, Latex". An empty list reads
"No known allergies"; an omitted list shows no chip.

### User Story 2 - Fit the bar to its place (P2)

A developer picks a framed bar, a full-bleed page header or a muted band, and dense, without the
content changing; on a narrow container the facts wrap under the name.

### Edge Cases

- No sex: the age stands alone. Long allergy lists wrap in the chip, never cut off.
- Loading shows placeholders and `aria-busy`.

## Requirements

- **FR-001** Same `Patient` record as `patient-banner`; no reshaping.
- **FR-002** Allergies are labelled in words, with tone and icon as extra cues only.
- **FR-003** `variant` (default/header/muted) from exported `patientBannerBarVariants`, `dense`,
  `data-variant` on the root; variants change the surface only.
- **FR-004** `actions`, `showAvatar`, `loading`, `now`; the rest forwarded to the root `section`.
- **FR-005** Docs: lives on the Patient Banner page (`designOf: 'patient-banner'`, design "Bar").

## Success Criteria

- **SC-001** At 1100 px the bar is one line for a patient with two allergies.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base banner keeps its look; it is labelled design "Header".
