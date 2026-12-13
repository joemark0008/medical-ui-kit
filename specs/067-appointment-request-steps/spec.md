# Feature Specification: Appointment Request (steps)

**Feature**: `067-appointment-request-steps` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Request an appointment on a phone, a few fields at a time (P1)

A visitor on a clinic site, usually on a phone, answers four short screens: who (name, phone,
email, new or returning), when (location, doctor, date, time: all optional), why (reason, service,
note) and a review with the consent. A bar indicator names the four steps and marks the current
one; Back and Next are full width on a phone.

**Acceptance**: with an empty name and a bad email, Next stays on "Who", lists the three
messages and focuses the name; with valid values Next shows "When" and focuses its heading.

### User Story 2 - Check and send (P1)

The review lists the answers by step ("No preference" for unchosen options, "Not given" for
blanks) with Edit per step, and asks for consent; Send without consent focuses the checkbox.
Sending submits the same `AppointmentRequest` as `AppointmentRequestForm`.

### User Story 3 - Fit the wizard to its place (P2)

Default/plain/outline looks and dense; on wider containers the buttons sit apart at auto width.

### Edge Cases

- Selects with no options (no services, doctors or locations) are left out of step and review.
- A past preferred date is refused on "When".
- Sending disables the buttons; failure is reported in words and values are kept.

## Requirements

- **FR-001** Same props, `AppointmentRequest`, validation (`validateAppointmentRequest`, filtered
  per step) and record shaping (`appointmentRequestRecord`) as the base; nothing duplicated.
- **FR-002** Indicator is a labelled list; the current step carries `aria-current="step"`; states
  in words.
- **FR-003** `variant` from exported `appointmentRequestStepsVariants`, `dense`, `data-variant` on
  the root; `onStepChange` reports the step shown.
- **FR-004** Docs: on the Appointment Request page (`designOf`, design "Steps").

## Success Criteria

- **SC-001** At 360 px every step fits without horizontal scrolling and both buttons are at least
  36 px tall.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base keeps its single-page layout and is labelled design "Single page".
