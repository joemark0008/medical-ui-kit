# Contract: `@medkit/appointment-card`

Installed as `components/appointment-card.tsx`. Named exports:

```ts
export function AppointmentCard(props: AppointmentCardProps): JSX.Element
export const appointmentCardVariants: ReturnType<typeof cva> // variant: default | plain | outline; dense
export type AppointmentCardVariant = 'default' | 'plain' | 'outline'
export type AppointmentStatusTone = 'neutral' | 'active' | 'muted'
export const appointmentStatusTone: Record<AppointmentStatus, AppointmentStatusTone>
export const appointmentSexLabel: Record<PatientSex, string>
export const defaultAppointmentLabel = 'Appointment'
export type AppointmentCardProps = Omit<ComponentProps<'section'>, 'onSelect'> & {
  appointment: Appointment
  now?: Date // reference date for the patient's age
  timeZone?: string
  hidePatient?: boolean
  onSelect?: (appointment: Appointment) => void
  actions?: ReactNode
  loading?: boolean
  variant?: AppointmentCardVariant
  dense?: boolean
}
```

Root element contract:

- `<section data-slot="appointment-card" data-variant=<variant> data-dense=<true|absent>
data-status=<status> aria-label="<patient name | type | Appointment>, <start>">`.
- With `onSelect`: `role="button"`, `tabIndex=0`, click/Enter/Space call
  `onSelect(appointment)`; a focus ring; `hover:bg-muted/50`. Without: no role, no tabindex.
- Header row: `Clock` icon (aria-hidden); `<h3>` holding `<time dateTime=<ISO start>>` with the
  time text ("12 Dec 2026, 08:30 – 09:00 (30 min)"; dense "08:30 – 09:00"; `title` = full
  text); `<Badge variant="outline" data-slot="appointment-status" data-tone>` with the status
  word; `actions` inside `<div data-slot="appointment-card-actions">` that stops click and
  keydown propagation.
- Patient line (patient given and not `hidePatient`): `Avatar` with `AvatarImage` and
  initials fallback; the name; `<TriageBadge level dense />` when `triageLevel`; not dense:
  "<MRN> · <age> · <sex word>" (missing parts omitted). Dense: name and badge only.
- Facts (not dense): `<dl>` rows in the order Type, Modality, Location, Provider, Reason,
  Note, each only when present. Modality `dd` = icon (aria-hidden) + word; Location `dd` =
  `MapPin` (aria-hidden) + text; Provider `dd` = "name, role" or "name".
- Dense: one row — time, patient name (or type), modality icon with `sr-only` word, status
  badge, actions.
- `cancelled` / `no-show`: root gets `text-muted-foreground`; no line-through.
- Loading: `aria-busy="true"`, `aria-label="Loading appointment"`, no role, skeleton shapes,
  `actions` still rendered, no appointment text.

`medkit-utils` additions: `formatTime`, `formatDuration`, `AppointmentStatus`,
`appointmentStatuses`, `appointmentStatusLabel`, `AppointmentModality`,
`appointmentModalities`, `appointmentModalityLabel`, `AppointmentProvider`,
`AppointmentPatient`, `Appointment`.

Registry entry: `registry:component`, `registryDependencies: ["avatar", "badge", "button",
"skeleton", "@medkit/triage-badge", "@medkit/medkit-utils", "@medkit/medkit-theme"]`,
`dependencies: ["class-variance-authority"]`, `categories: ["workflow"]`.
