# Tasks: Appointment Card

**Input**: `specs/011-appointment-card/spec.md`, `plan.md`, `data-model.md`, `contracts/appointment-card.md`

Tests are part of every item (constitution: tests next to the source), so each story has a test task.

## Phase 1: Setup

- [x] T001 Confirm `avatar`, `badge`, `button`, `skeleton`, `toggle`, `toggle-group` exist in
      `apps/www/src/components/ui/`; create `apps/www/registry/medkit/appointment-card/`

## Phase 2: Foundational

- [x] T002 `formatTime`, `formatDuration`, `AppointmentStatus`, `appointmentStatuses`,
      `appointmentStatusLabel`, `AppointmentModality`, `appointmentModalities`,
      `appointmentModalityLabel`, `AppointmentProvider`, `AppointmentPatient`, `Appointment`
      (fields per `data-model.md` `Appointment.start` required, `Appointment.status` default
      scheduled, `Appointment.provider`, `Appointment.patient`) in
      `apps/www/registry/medkit/lib/medkit.ts`
- [x] T003 Tests for the vocabularies, `formatTime` and `formatDuration` (floor, clamp, "1 h",
      "1 h 15 min", invalid dates throw) in `apps/www/registry/medkit/lib/medkit.test.ts`

## Phase 3: User Story 1 - Read one appointment on a clinic schedule (P1)

**Goal**: a `section` card with the time line (start, end time of day or full date-time,
duration), the facts `dl` (Type, Modality with icon, Location, Provider, Reason, Note), the
patient line (avatar, name, acuity badge, MRN, age, sex), `hidePatient`, `timeZone`, `now`.
**Independent test**: render the fixture; check the time text, the facts, the patient line and
the badge; render `start` only and check no blanks.

- [x] T004 [US1] `AppointmentCard` root (`section`, `aria-label` who + when, `data-slot`,
      `data-variant`, `data-dense`, `data-status`), header row with `Clock` and the `h3`/`time`
      time text (same-day end as time of day, else full; duration; raw string for a malformed
      start), facts `dl` with `modalityIcon` and `MapPin`, patient line with `Avatar`,
      `TriageBadge` from `@/components/triage-badge`, MRN · age (`formatAge`, try/catch) · sex
      (`sexLabel`), `hidePatient`, `timeZone`, `now` in
      `apps/www/registry/medkit/appointment-card/appointment-card.tsx`
- [x] T005 [US1] Tests: accessible name, time text forms (start only, same-day end, other-day
      end, malformed start, end before start), each fact label and value, modality word with
      icon, provider with and without role, patient line and age, triage badge present/absent,
      `hidePatient`, `timeZone` in
      `apps/www/registry/medkit/appointment-card/appointment-card.test.tsx`

## Phase 4: User Story 2 - See the status without colour (P1)

- [x] T006 [US2] Status badge with `appointmentStatusLabel`, `appointmentStatusTone`
      (`active` = medkit-normal classes, `muted`, `neutral`), `data-tone`, root muted for
      cancelled/no-show, missing status as scheduled, no clock-based inference in
      `appointment-card.tsx`
- [x] T007 [US2] Tests for every status word, tone and `data-status`, muted root for
      cancelled/no-show, no line-through, and a past scheduled appointment staying "Scheduled"
      in `appointment-card.test.tsx`

## Phase 5: User Story 3 - Open and act on an appointment (P2)

- [x] T008 [US3] `onSelect` (role button, `tabIndex`, click, Enter, Space, focus ring classes),
      `actions` slot stopping click and keydown propagation in `appointment-card.tsx`
- [x] T009 [US3] Tests for mouse and keyboard selection, static without `onSelect`, actions
      not selecting, a video card with a Join action in `appointment-card.test.tsx`

## Phase 6: User Story 4 - Fit the card to the screen (P2)

- [x] T010 [US4] `appointmentCardVariants` (`default`, `plain`, `outline`; `dense` key), dense
      single row (time of day, name or type, modality icon with `sr-only` word, status,
      actions), loading skeleton with `aria-busy`, "Loading appointment" and `actions` kept,
      `className` merge and prop forwarding in `appointment-card.tsx`
- [x] T011 [US4] Tests for every variant through the same queries, dense content, loading
      state, forwarded props and the exported map in `appointment-card.test.tsx`

## Phase 7: Ship

- [x] T012 [P] Registry entry (deps `avatar`, `badge`, `button`, `skeleton`,
      `@medkit/triage-badge`, `@medkit/medkit-utils`, `@medkit/medkit-theme`; category
      workflow) and the `medkit-utils` description in `apps/www/registry.json`
- [x] T013 [P] Demo in `apps/www/src/demos/appointment-card.tsx` (look switch, dense toggle,
      six fictional appointments covering every status and modality, one with a triage level,
      status-appropriate action buttons, selection readout, portal example with `hidePatient`,
      loading card)
- [x] T014 [P] Manifest entry (category workflow) in `apps/www/src/docs/registry.tsx`
- [x] T015 [P] Export in `packages/react/src/index.ts`; `.changeset/appointment-card.md`;
      README row, status count and "Next up" list; `ROADMAP.md` row 5 → live
- [x] T016 Prettier, lint, format:check, typecheck, tests, `registry:build`, `packages/react`
      build per `quickstart.md`

## Dependencies

- T002 → T003; T002 → T004 → T006 → T008 → T010; each test task follows its implementation
  task. T012–T015 parallel after T010; T016 last.

## Implementation strategy

MVP is Phase 3 (US1) on top of Phase 2; US2 is also P1 and lands before the interactions (US3)
and the looks (US4). Phases 3–6 edit the same two files, so they run in sequence; Phase 7
fans out.
