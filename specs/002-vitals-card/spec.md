# Feature Specification: Vitals Card

**Feature Branch**: `002-vitals-card`

**Created**: 2026-12-12

**Status**: Implemented

**Input**: User description: "next component, vitals card"

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Read the latest vital signs (Priority: P1)

A clinician opens a patient and sees the most recent set of vital signs at a glance: blood
pressure, heart rate, respiratory rate, temperature, oxygen saturation and others, each with its
unit and when it was taken.

**Why this priority**: vitals are the first thing checked on every encounter; the card is the
anchor of the patient summary screen.

**Independent Test**: render the card with a fictional set of readings and check that each
reading shows its label, formatted value, unit and time.

**Acceptance Scenarios**:

1. **Given** readings for six vitals, **When** the card renders, **Then** each shows label, value
   and unit; blood pressure reads "120/80 mmHg"; temperature keeps one decimal.
2. **Given** no readings, **When** the card renders, **Then** it shows "No vitals recorded".
3. **Given** `loading`, **When** the card renders, **Then** placeholder tiles appear and the
   card is marked busy.
4. **Given** a reading of an unknown kind with a `label` and `unit`, **When** it renders,
   **Then** it shows as given with no assessment.

---

### User Story 2 - Spot abnormal and critical values (Priority: P2)

Each reading is assessed against a reference range and flagged Normal, Low, High, Critical low
or Critical high, in words and colour, so an out-of-range value cannot be missed.

**Why this priority**: the point of showing vitals is catching deterioration; a flat list hides
it.

**Independent Test**: render readings on each side of the default adult ranges and check the
status text and the token used.

**Acceptance Scenarios**:

1. **Given** heart rate 72, **When** rendered, **Then** the tile says "Normal".
2. **Given** heart rate 110, **When** rendered, **Then** the tile says "High" and uses the
   `medkit-abnormal` token.
3. **Given** SpO2 88, **When** rendered, **Then** the tile says "Critical low" and uses the
   `medkit-critical` token.
4. **Given** blood pressure 185/95, **When** rendered, **Then** the worst of systolic and
   diastolic wins: "Critical high".

---

### User Story 3 - Use my own ranges (Priority: P3)

A consumer overrides the reference range for one reading (paediatric, pregnancy, local policy)
or for a kind across the card, or sets the status directly from their own rules engine.

**Why this priority**: built-in ranges are adult defaults and must never be the last word.

**Independent Test**: pass a custom `range` on a reading and a `definitions` override on the
card and confirm the assessment follows them; pass `status` and confirm it is used verbatim.

**Acceptance Scenarios**:

1. **Given** heart rate 110 with `range: { high: 120 }`, **When** rendered, **Then** "Normal".
2. **Given** `definitions={{ heartRate: { range: { high: 120 } } }}`, **When** a 110 reading
   renders, **Then** "Normal".
3. **Given** `status: 'critical'` on a reading in range, **When** rendered, **Then** "Critical".

### Edge Cases

- Readings for kinds without a default range (weight, height) show no status.
- A `range` with only `high` never flags low; with only `criticalLow`, values below it are
  critical and anything else normal.
- Timestamps render in the consumer's time zone unless `timeZone` is given.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: Installable as `@medkit/vitals-card`; depends on shadcn `card`, `badge`,
  `skeleton`, `@medkit/medkit-utils` and `@medkit/medkit-theme`.
- **FR-002**: Ships default adult definitions (label, unit, range, formatting) for blood
  pressure, heart rate, respiratory rate, temperature, SpO2, blood glucose, pain score, weight,
  height and BMI, exported for reuse and override.
- **FR-003**: Assessment yields `normal | abnormal | critical | unknown` with a flag
  `low | high | none`, shown as text and colour token.
- **FR-004**: Loading, empty and populated states.
- **FR-005**: `formatDateTime` is added to `medkit-utils` for timestamps.

### Key Entities

- **VitalReading**: kind, value (number or systolic/diastolic), optional label, unit, takenAt,
  range, status.
- **VitalDefinition**: label, unit, range (low, high, criticalLow, criticalHigh), optional
  systolic/diastolic ranges for blood pressure, fraction digits.

## Success Criteria _(mandatory)_

- **SC-001**: `npx shadcn add @medkit/vitals-card` into a fresh shadcn project typechecks and
  renders.
- **SC-002**: All acceptance scenarios covered by passing tests.
- **SC-003**: Docs page with live demo, install, usage and props.

## Assumptions

- Default ranges are adult, resting values for presentation only; the docs page and README say
  consumers must validate them for their setting.
- Trends and history charts are a later item.
