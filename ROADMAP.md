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
| `theme-teal`          | theme    | live   |
| `theme-navy`          | theme    | live   |
| `theme-warm`          | theme    | live   |
| `theme-slate`         | theme    | live   |
| `medkit-utils`        | lib      | live   |
| `patient-banner`      | patient  | live   |
| `patient-card`        | patient  | live   |
| `patient-table`       | patient  | live   |
| `patient-table-cards` | patient  | live   |
| `allergy-list`        | patient  | live   |
| `vitals-card`         | clinical | live   |

## Phase 2 - the clinical core (live)

Built in this order so each item landed on a shared record type the next ones reuse, small
ones first.

| #   | Item                     | Category | Serves                                                                                                                                                                             | Shared type (`medkit-utils`) | Status |
| --- | ------------------------ | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- | ------ |
| 1   | `triage-badge`           | workflow | Acuity at a glance on ED boards and worklists: level 1-5 (ESI by default, any 5-level scale by label override), always level number + word, `default`/`solid`/`outline`.           | `TriageLevel`                | live   |
| 2   | `medication-list`        | clinical | Current medications on the chart: name, dose, route, frequency, indication, prescriber, start/stop; status active/held/PRN/discontinued; high-alert in words; grouped by status.   | `Medication`                 | live   |
| 3   | `problem-list`           | clinical | Conditions and diagnoses: name, optional code shown verbatim, onset, status active/chronic/resolved/inactive; sorted active first; explicit "no active problems".                  | `Problem`                    | live   |
| 4   | `lab-result-table`       | clinical | Results by panel: test, value, unit, reference range, flag (low/high/critical) in words, collected at; abnormal rows readable without colour; sortable; row select.                | `LabResult`, `LabPanel`      | live   |
| 5   | `appointment-card`       | workflow | One appointment: patient, provider, start/end, location, modality (in person/video/phone), type, status (scheduled ... no-show); actions slot; whole card selectable.              | `Appointment`                | live   |
| 6   | `encounter-timeline`     | workflow | A patient's history as a vertical timeline grouped by day: visits, admissions, discharges, procedures, results, notes, medication changes; type icon + word; `max` with show more. | `Encounter`                  | live   |
| 7   | `immunization-list`      | clinical | Vaccination record: vaccine, date, dose in series, site, lot, status given/due/overdue/refused; due and overdue explicit in words; grouped by vaccine.                             | `Immunization`               | live   |
| 8   | `patient-search`         | patient  | Find a patient by name or MRN: controlled query, results as rows with identity and DOB, keyboard navigation (shadcn `command`), loading, "no patients match", recent patients.     | `Patient` (existing)         | live   |
| 9   | `medication-list-table`  | clinical | Table design of the medication list for MAR-style screens: same `Medication[]`, columns for dose/route/frequency, sortable.                                                        | `Medication`                 | live   |
| 10  | `lab-result-table-cards` | clinical | Cards design of lab results for phones and side panels: one card per test with value, range bar and flag word.                                                                     | `LabResult`                  | live   |

## Phase 3 - workflow surfaces, documents and the first chart (build queue, in order)

Scheduled 2026-12-12 after phase 2 shipped. Same rules: shared record types first, one commit
per item, `variant` + `dense` on every item.

| #   | Item             | Category | Serves                                                                                                                                                                                   | Shared type (`medkit-utils`)        | Status |
| --- | ---------------- | -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------- | ------ |
| 1   | `bed-board`      | workflow | A unit's beds as a grid grouped by bay: bed label, status (occupied/empty/cleaning/blocked/reserved) as icon + word, patient identity, triage badge, length of stay; counts; selectable. | `Bed`                               | live   |
| 2   | `task-list`      | workflow | Nursing and ward tasks: title, patient, kind, due time, priority (routine/urgent/stat) in words, assignee; grouped overdue/due/later/done; checkbox to complete; selectable.             | `Task`                              | live   |
| 3   | `care-team-card` | workflow | The patient's care team: name, role, specialty, service, primary and on-call in words, contact lines; primary first; actions slot.                                                       | `CareTeamMember`                    | live   |
| 4   | `order-list`     | clinical | Active orders: kind (medication/lab/imaging/procedure/diet/nursing/consult), name, detail, priority (routine/urgent/stat) and status in words, ordered by/at; grouped by kind.           | `Order`                             | live   |
| 5   | `clinical-note`  | clinical | One note as a document: kind, author, time, status (draft/signed/amended) in words, cosigner; sections (SOAP or any headings) with preserved line breaks; collapsible.                   | `ClinicalNoteRecord`, `NoteSection` | live   |
| 6   | `vitals-chart`   | clinical | Trend of one vital over time on the shadcn `chart` primitive: line with points, reference range band, critical bounds, flagged points in words in the tooltip; period and `now`.         | `VitalRange` (vitals-card)          | live   |

## Phase 4 - clinical workflow and forms (shipped 2026-12-14, spec 028)

Records in `medkit-utils` (`ScheduleResource`, `FluidEntry` with intake/output summaries,
`GrowthReference` with percentile interpolation, `DischargeSummaryRecord`, `IntakeFormValues`,
`ConsentStatement`/`ConsentFormValues`); every item takes `variant` + `dense`. Forms use plain
state with the shadcn `field` primitives, no form library. Growth charts take their reference
curves from the application and name the source; MedKit ships no reference data.

| Item                | Category | Serves                                                                                           | Status |
| ------------------- | -------- | ------------------------------------------------------------------------------------------------ | ------ |
| `schedule-grid`     | workflow | A day schedule on a CSS grid: a time axis with hour labels and one column per clinician, room o… | live   |
| `vitals-entry`      | clinical | Form for recording a set of vital signs: one numeric input per vital labelled with its unit and… | live   |
| `fluid-balance`     | clinical | Intake and output chart: every recorded volume in time order, optional grouping by shift with s… | live   |
| `growth-chart`      | clinical | A child's measurements plotted over the percentile curves of a reference the application suppli… | live   |
| `discharge-summary` | clinical | A discharge document from a DischargeSummaryRecord: status word, admission and discharge times…  | live   |
| `intake-form`       | workflow | New patient intake form in sections: about you (name, date of birth not in the future, sex, pre… | live   |
| `consent-form`      | workflow | Consent form: title, procedure and clinician, a description of what the consent covers in the a… | live   |

Still open: listing in the shadcn registry directory (a submission, not code).

## App shell (live)

Added 2026-12-12 on request: the frame the clinical components live in. Shared navigation and
KPI records (`NavItem`, `NavGroup`, `AppBrand`, `AppUser`, `Crumb`, `Stat`) in `medkit-utils`;
every item takes `variant` + `dense`; designs follow rule 11.

| Item                     | Category | Serves                                                                                            | Status |
| ------------------------ | -------- | ------------------------------------------------------------------------------------------------- | ------ |
| `app-sidebar`            | shell    | Primary navigation on the shadcn sidebar: groups, counts, collapsible sections, brand, user menu. | live   |
| `app-sidebar-rail`       | shell    | Rail design: icon-only column with tooltips, never expands.                                       | live   |
| `app-sidebar-patient`    | shell    | Patient design for the chart: identity, allergy line, sections with counts, back to the list.     | live   |
| `dashboard-shell`        | shell    | Page frame: sidebar, header with toggle, breadcrumbs, title, actions, content in main.            | live   |
| `dashboard-shell-topnav` | shell    | Top-nav design: horizontal bar with brand, items and user; drawer on small screens.               | live   |
| `dashboard-shell-split`  | shell    | Split design: list pane beside a detail pane (worklist and chart).                                | live   |
| `stat-card`              | shell    | KPI tile: value with unit, delta with trend word, tone in words, hint; clickable.                 | live   |

## Phase 5 - medical websites (shipped 2026-12-13, spec 026)

MedKit is for medical **websites** as well as clinical web applications: the public site of a
clinic, hospital, practice, lab or pharmacy, built with the same registry. These items are
marketing and information blocks, not chart components, so they take no patient data. They
live in a `site` category, keep the same rules (`variant` + `dense`, tokens only, tests, docs,
npm export) and share site-level record types (`Practitioner`, `Location`, `Service`) in
`medkit-utils`.

All thirteen are on `staging` (spec `026-site-blocks`), each with tests, demo, docs page, npm export and changeset. The records they share live in `medkit-utils` (`SiteBrand`, `Address`, `OpeningHours`, `Location`, `Service`, `Practitioner`, `Insurer`, `Testimonial`, `FaqEntry`, `HealthArticle`, `Accreditation`, `AppointmentRequest`).

| Item                  | Serves                                                                                                     |
| --------------------- | ---------------------------------------------------------------------------------------------------------- |
| `site-header`         | Clinic header: logo, navigation, phone, "Book an appointment" call to action, emergency line               |
| `clinic-hero`         | Landing hero: headline, supporting copy, primary/secondary calls to action, trust line (accreditations)    |
| `service-grid`        | Services and specialties as cards with icon, summary and link; filterable by department                    |
| `doctor-card`         | One practitioner: photo, name, credentials, specialty, languages, accepting-new-patients, book link        |
| `doctor-directory`    | Searchable, filterable list of practitioners on `doctor-card` (specialty, location, language, gender)      |
| `opening-hours`       | Weekly hours with "open now" state, holidays and emergency hours; readable by assistive technology         |
| `location-card`       | Address, map link or embed, parking and transport notes, phone, hours per site; multi-site list            |
| `appointment-request` | Appointment request form: reason, preferred time, new or returning, contact, consent (shadcn `form`)       |
| `insurance-list`      | Accepted insurers and payment options, grouped, with a search                                              |
| `testimonial-list`    | Patient reviews with rating in words, source and date; carousel and grid designs                           |
| `faq-list`            | Questions and answers on shadcn `accordion`, grouped by topic, deep-linkable                               |
| `health-article-card` | Article teaser for health information pages: title, summary, author, reviewed-by and date, reading time    |
| `site-footer`         | Footer: contact, hours summary, legal links (privacy, accessibility, notice of privacy practices), socials |

## Starters (shipped 2026-12-13, spec 029)

Four standalone starter apps in `templates/` (`clinic-dashboard`, `hospital-webapp`,
`clinic-site`, `hospital-site`), kept in step with the registry by `scripts/sync-templates.mjs`.
Possible follow-ups, unscheduled: live demo deployments, a `create-medkit` CLI, prerendering for
the sites.

## Phase 6 - registration and sign-in (shipped 2026-12-14, spec 030)

Scheduled 2026-12-14 on request. The administrative front door of a clinical app: registering
a patient and the account pages. Records in `medkit-utils` (`PatientRegistration`,
`ContactMethod`, `LoginValues`, `PasswordRule` with `defaultPasswordRules` and
`passwordRuleFailures`, `maskContact`). Password rules and messages are presentation defaults;
the application's identity provider owns sessions and policy. Sign-in items live in a new
`account` docs category.

| Item                        | Category | Serves                                                                                                                                                                                                  | Status |
| --------------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------ |
| `patient-registration-form` | patient  | Front-desk registration: names, date of birth, sex, optional record number and national ID, contact and preferred method, address, emergency contact, insurance, primary clinician, language, consents. | live   |
| `login-form`                | account  | Sign-in card: brand, email or username, password with show/hide, remember me, forgot link, server error in words, busy state, SSO slot.                                                                 | live   |
| `login-form-split`          | account  | Split design: brand panel with tagline beside the form, full page.                                                                                                                                      | live   |
| `forgot-password-form`      | account  | Email in; neutral "if an account exists we sent a link" out; back to sign-in.                                                                                                                           | live   |
| `reset-password-form`       | account  | New password and confirmation; rules listed in words and ticked as met; done state with sign-in link.                                                                                                   | live   |
| `otp-form`                  | account  | Verification code on shadcn `input-otp`: masked "sent to" hint, resend with countdown, wrong-code error.                                                                                                | live   |

## Phase 7 - accounts, coverage, forms, messaging and billing (shipped 2026-12-14, spec 030)

Suggested with Phase 6 and built on the same "go". Records in `medkit-utils`
(`AccountSetupValues`, `TwoFactorSetup`, `EmergencyContact`, `InsuranceCoverage`,
`Questionnaire`/`QuestionnaireResponse` (the form exports `QuestionnaireForm`) with `scoreQuestionnaire`, `ReferralValues`,
`PrescriptionValues`, `Message` with `groupMessagesByDay`, `QueueTicket` with `sortQueue`,
`InvoiceRecord` with `invoiceTotals`, `AuditEvent`). Questionnaire bands and score words come
from the application; MedKit ships no instrument.

| Item                     | Category | Serves                                                                                                                         | Status |
| ------------------------ | -------- | ------------------------------------------------------------------------------------------------------------------------------ | ------ |
| `session-timeout-dialog` | account  | Auto-logout warning: countdown in words, "Stay signed in" and "Sign out now"; focus trapped; announces the time left.          | live   |
| `account-setup-form`     | account  | Invite acceptance: name, email (fixed), password with rules, role choice, terms.                                               | live   |
| `two-factor-setup`       | account  | Authenticator setup: QR code or secret for manual entry, verify with a code, recovery codes shown once with copy and download. | live   |
| `emergency-contact-card` | patient  | The patient's emergency contacts: primary first, relationship, phones, language; actions slot.                                 | live   |
| `insurance-card`         | patient  | Coverage on file: payer, plan, member and group numbers, policy holder, status and priority in words, dates, copay.            | live   |
| `questionnaire`          | clinical | Scored screening form from a `Questionnaire`: one radio group per question, running score, band in words, submit.              | live   |
| `referral-form`          | workflow | Referral: specialty, recipient, priority, reason, summary, question, see-by date, patient informed.                            | live   |
| `prescription-form`      | clinical | Prescription: medication, dose, route, frequency, duration, quantity, refills, instructions, substitution, as needed.          | live   |
| `message-thread`         | workflow | Secure messaging: messages by day, mine on the right, status in words, attachments, composer with send.                        | live   |
| `queue-board`            | workflow | Waiting room display: now serving per station in large type, waiting list, lanes in words; numbers only, never names.          | live   |
| `invoice-summary`        | billing  | A bill: lines with codes, subtotal, payer and patient share, paid, balance, status in words, due date.                         | live   |
| `audit-log-table`        | billing  | Access log: when, who, action in words, subject, detail; filter by action; sortable.                                           | live   |

## Rules of the queue

- One item per commit on `staging`, gates green (`lint`, `format:check`, `typecheck`, `test`,
  `registry:build`, `packages/react` build) before the commit.
- Record types for a new domain go into `medkit-utils` first so later designs share them.
- Status words, vocabularies and default ranges live in small exported tables at the top of each
  item, so a consumer can edit them after `shadcn add`.
- Demo data is fictional. No clinical claims in copy; flags and ranges are presentation defaults.
