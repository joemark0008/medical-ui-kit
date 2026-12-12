# Implementation Plan: Appointment Card

**Branch**: `011-appointment-card` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

## Summary

An `appointment-card` registry item (category workflow): one appointment as a `section` card
with a header row (clock icon, the time line as the heading: start date and time, end time of
day and duration; the status word as a badge; the `actions` slot), a compact patient line
(avatar initials, name, acuity badge through `triage-badge`, MRN, age, sex) and a description
list of facts (Type, Modality with icon, Location, Provider, Reason, Note). The whole card is a
button with `onSelect`; `actions` never triggers it. `hidePatient` for portals. `variant`
(`default`, `plain`, `outline`) from `appointmentCardVariants`, `dense` (one row: time of day,
patient name or type, modality icon with hidden word, status, actions), `loading`, `now`,
`timeZone`. The status is never inferred from the clock. The `Appointment` record, its
vocabularies, `formatDuration` and `formatTime` go into `medkit-utils`.

## Technical Context

**Language/Version**: TypeScript strict, React 19
**Primary Dependencies**: shadcn `avatar`, `badge`, `skeleton` (and `button` for the actions
in the demo and docs); `class-variance-authority`; `lucide-react` (`Clock`, `Video`, `Phone`,
`MapPin`, `Hospital`); `@medkit/triage-badge`; `@medkit/medkit-utils`
(`Appointment`, labels, `formatDateTime`, `formatTime`, `formatDuration`, `formatAge`,
`initials`); `@medkit/medkit-theme` tokens
**Testing**: Vitest + React Testing Library, `timeZone="UTC"` and a fixed `now` in tests
**Constraints**: theme tokens only; status and modality in words; no "late"/"overdue"
inference; no line-through; fictional data; one file

## Constitution Check

- **I. You own the code**: one file; vocabularies in `medkit-utils`; the tone table at the top
  of the item; `appointmentCardVariants` exported; no hidden runtime. ✔
- **II. Build on shadcn**: `Avatar` for the patient, `Badge` for the status word, `Skeleton`
  for loading, `TriageBadge` (a MedKit item) for acuity; cva for the looks; tokens only
  (`text-medkit-normal`, `bg-medkit-normal-soft`, `border-medkit-normal/40`,
  `text-muted-foreground`). ✔
- **III. Accessible**: `section` with an accessible name (who and when); `h3` for the time
  line; `dl` for facts; the modality icon is `aria-hidden` next to its word; `role="button"`,
  `tabIndex`, Enter/Space and a focus ring with `onSelect`; `aria-busy` while loading; tests
  via `getByRole`/`getByText`. ✔
- **IV. Clinical honesty**: the status shown is the record's; no late/overdue computed; the
  acuity badge is the record's `triageLevel`; no clinical claim in copy. ✔
- **V. Simplicity**: one component, two small pure helpers, no scheduling logic, no
  selection state inside the item. ✔

Post-design re-check: unchanged, no deviations.

## Project Structure

```text
specs/011-appointment-card/{spec,plan,research,data-model,quickstart,tasks}.md, contracts/, checklists/
apps/www/registry.json                              # + appointment-card; medkit-utils description
apps/www/registry/medkit/lib/medkit.ts              # + formatTime, formatDuration, AppointmentStatus, appointmentStatusLabel, AppointmentModality, appointmentModalityLabel, AppointmentProvider, AppointmentPatient, Appointment
apps/www/registry/medkit/lib/medkit.test.ts         # + tests
apps/www/registry/medkit/appointment-card/
├── appointment-card.tsx
└── appointment-card.test.tsx
apps/www/src/demos/appointment-card.tsx             # look switch, dense toggle, six-appointment clinic list, selection readout, portal example, loading
apps/www/src/docs/registry.tsx                      # + manifest entry (category workflow)
packages/react/src/index.ts                         # + export
.changeset/appointment-card.md
README.md                                           # + row, status count, "Next up" list
ROADMAP.md                                          # appointment-card → live
```

## Design

- `medkit-utils`: see `data-model.md`. `formatTime(value, locale, timeZone)` uses
  `Intl.DateTimeFormat` with `hour: '2-digit', minute: '2-digit'` (the time part of
  `formatDateTime`). `formatDuration(start, end)` floors the span to whole minutes, clamps at
  0, and reads "0 min" / "45 min" / "1 h" / "1 h 15 min".
- `appointment-card.tsx`:
  - `appointmentCardVariants` = the `patient-card` map (same three keys, same `dense` key) so
    the two cards look alike side by side.
  - `appointmentStatusTone: Record<AppointmentStatus, 'neutral' | 'active' | 'muted'>` at the
    top of the file, with a class per tone (`active` = the medkit-normal tint; `muted` =
    `text-muted-foreground`; `neutral` = none).
  - `modalityIcon: Record<AppointmentModality, typeof Video>`; `appointmentSexLabel` (the `patient-card` table, exported under its own name so the npm bundle has no duplicate export).
  - Root `<section data-slot="appointment-card" data-variant data-dense data-status
aria-label="<who>, <start>">`; `role="button"`/`tabIndex`/`onClick`/`onKeyDown` with
    `onSelect`, as `patient-card`; `cancelled`/`no-show` add `text-muted-foreground` on the
    root.
  - Header row: `Clock` (aria-hidden) + `<h3>` with the time text (`<time dateTime>` for the
    start); status `Badge variant="outline" data-tone`; `actions` in a `div` that stops
    `click` and `keydown` propagation.
  - Time text: `formatDateTime(start)`; with `end`: " – " + (`formatTime(end)` when same
    calendar day in the zone, else `formatDateTime(end)`) + " (" + `formatDuration` + ")".
    Dense: `formatTime(start)` + " – " + `formatTime(end)`; the `h3` carries `title` with the
    full text. A malformed `start` shows the raw string, no end, no duration.
  - Patient line (not `hidePatient`, patient given): `Avatar` (size-8, `AvatarImage` + initials
    fallback), name in `font-medium`, `TriageBadge level dense` when `triageLevel`, then a
    muted "MRN-00042 · 36 y · Female" line (age via `formatAge(dateOfBirth, now)` in a
    try/catch; sex word from `appointmentSexLabel`). Dense: the name (and the badge) only.
  - Facts `dl` (not dense): `grid grid-cols-[max-content_minmax(0,1fr)]` like `patient-card`,
    rows Type, Modality (icon + word), Location (`MapPin` + text), Provider ("name, role"),
    Reason, Note; each only when present.
  - Dense row: `flex items-center gap-3`: time (`tabular-nums`), patient name or type,
    modality icon with `sr-only` word, status badge, actions.
  - Loading: `aria-busy`, `aria-label="Loading appointment"`, skeleton shapes for the time
    line, the patient line and two facts; `actions` still rendered.
- Demo: look `ToggleGroup`, dense `Toggle`, a half-day clinic list of six fictional
  appointments (08:00–12:00, Asia/Manila zone) covering the seven statuses across the three
  modalities, one with `triageLevel`, each with a status-appropriate action button (Check in,
  Start, Join, Reschedule); a selection readout; a portal section with `hidePatient` and a
  "Join video visit" action; a loading card.

## Complexity Tracking

None.
