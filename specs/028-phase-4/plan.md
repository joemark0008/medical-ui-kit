# Implementation Plan: Phase 4

Same conventions as `specs/026-site-blocks/plan.md` ("Conventions for every block"): one
folder per item, `<item>Variants` cva with `default` plus `plain`/`outline` (cards) or
`striped` (tables), `dense`, `data-slot`, forwarded props, vocab tables at the top, tests with
accessible queries, demo with variant switch + Dense toggle, changeset, and a
`specs/028-phase-4/contracts/<item>.md` with the registry.json entry, the DocsItem (with its
three import lines) and the npm export line; the integrating session wires the shared files.

Primitives available: table, card, badge, button, input, textarea, checkbox, radio-group,
select, field, label, skeleton, tooltip, chart, toggle-group, separator, dialog, sheet.

Items:

- `schedule-grid` (workflow): CSS grid time axis; `Appointment[]`, `ScheduleResource[]`,
  `date`, `dayStart`/`dayEnd` (HH:MM), `slotMinutes`, `timeZone`, `now`, `onSelect(appointment)`,
  `onSlotSelect(resource, start)`, status words from `appointmentStatusLabel`.
- `vitals-entry` (clinical): form; imports `vitalDefinitions`, `VitalKind`, `VitalReading`
  from `@/components/vitals-card` (registryDependencies `@medkit/vitals-card`).
- `fluid-balance` (clinical): table + summary + optional add form.
- `growth-chart` (clinical): recharts via `@/components/ui/chart`, like `vitals-chart`.
- `discharge-summary` (clinical): document like `clinical-note`.
- `intake-form`, `consent-form` (workflow): forms like `appointment-request`.
