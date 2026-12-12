# MedKit roadmap

What ships, in what order, and why. Each item follows the constitution
(`.specify/memory/constitution.md`) and the `ui-design` skill: one folder under
`apps/www/registry/medkit/`, tests next to it, a `registry.json` entry, a docs page with a demo,
an npm export and a changeset, built through Spec Kit (`specs/NNN-<item>/`). Every item takes
`variant` (exported `cva` map) and `dense`; a second design of the same data is its own
`<component>-<design>` item on the shared record type in `medkit-utils`.

Status words: **live** (on the docs site and in the registry), **building**, **queued**, **later**.

## Phase 1 - foundation (live)

| Item                  | Category | Status |
| --------------------- | -------- | ------ |
| `medkit-theme`        | theme    | live   |
| `medkit-utils`        | lib      | live   |
| `patient-banner`      | patient  | live   |
| `patient-card`        | patient  | live   |
| `patient-table`       | patient  | live   |
| `patient-table-cards` | patient  | live   |
| `allergy-list`        | patient  | live   |
| `vitals-card`         | clinical | live   |

## Phase 2 - the clinical core (build queue, in order)

Ordered so each item lands on a shared record type the next ones reuse, small ones first.

| #   | Item                     | Category | Serves                                                                                                                                                                             | Shared type (`medkit-utils`) | Status |
| --- | ------------------------ | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- | ------ |
| 1   | `triage-badge`           | workflow | Acuity at a glance on ED boards and worklists: level 1-5 (ESI by default, any 5-level scale by label override), always level number + word, `default`/`solid`/`outline`.           | `TriageLevel`                | live   |
| 2   | `medication-list`        | clinical | Current medications on the chart: name, dose, route, frequency, indication, prescriber, start/stop; status active/held/PRN/discontinued; high-alert in words; grouped by status.   | `Medication`                 | live   |
| 3   | `problem-list`           | clinical | Conditions and diagnoses: name, optional code shown verbatim, onset, status active/chronic/resolved/inactive; sorted active first; explicit "no active problems".                  | `Problem`                    | queued |
| 4   | `lab-result-table`       | clinical | Results by panel: test, value, unit, reference range, flag (low/high/critical) in words, collected at; abnormal rows readable without colour; sortable; row select.                | `LabResult`, `LabPanel`      | queued |
| 5   | `appointment-card`       | workflow | One appointment: patient, provider, start/end, location, modality (in person/video/phone), type, status (scheduled ... no-show); actions slot; whole card selectable.              | `Appointment`                | queued |
| 6   | `encounter-timeline`     | workflow | A patient's history as a vertical timeline grouped by day: visits, admissions, discharges, procedures, results, notes, medication changes; type icon + word; `max` with show more. | `Encounter`                  | queued |
| 7   | `immunization-list`      | clinical | Vaccination record: vaccine, date, dose in series, site, lot, status given/due/overdue/refused; due and overdue explicit in words; grouped by vaccine.                             | `Immunization`               | queued |
| 8   | `patient-search`         | patient  | Find a patient by name or MRN: controlled query, results as rows with identity and DOB, keyboard navigation (shadcn `command`), loading, "no patients match", recent patients.     | `Patient` (existing)         | queued |
| 9   | `medication-list-table`  | clinical | Table design of the medication list for MAR-style screens: same `Medication[]`, columns for dose/route/frequency, sortable.                                                        | `Medication`                 | queued |
| 10  | `lab-result-table-cards` | clinical | Cards design of lab results for phones and side panels: one card per test with value, range bar and flag word.                                                                     | `LabResult`                  | queued |

## Phase 3 - later

Not scheduled. Candidates, roughly in order of pull:

- Charts: `vitals-chart` (trend lines with reference bands), `growth-chart`, `fluid-balance`.
- Workflow surfaces: `bed-board`, `schedule-grid`, `task-list` (nursing tasks), `care-team-card`.
- Documents: `clinical-note` (SOAP sections), `order-list`, `discharge-summary`.
- Forms: `intake-form`, `consent-form`, `vitals-entry` (shadcn `form` + `react-hook-form`).
- Listing in the shadcn registry directory.

## Rules of the queue

- One item per commit on `staging`, gates green (`lint`, `format:check`, `typecheck`, `test`,
  `registry:build`, `packages/react` build) before the commit.
- Record types for a new domain go into `medkit-utils` first so later designs share them.
- Status words, vocabularies and default ranges live in small exported tables at the top of each
  item, so a consumer can edit them after `shadcn add`.
- Demo data is fictional. No clinical claims in copy; flags and ranges are presentation defaults.
