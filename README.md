# MedKit

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-%E2%98%95-ffdd00?logo=buymeacoffee&logoColor=000)](https://buymeacoffee.com/joemark0008)

Medical UI components for React, built on [shadcn/ui](https://ui.shadcn.com) and installed the
same way: the source is copied into your project, so you own it and can change it.

> Status: pre-1.0. Over 120 items are live, most in two designs; see the [roadmap](ROADMAP.md).
> Contributions welcome.

## Install

1. Add the `@medkit` registry to your project's `components.json` (a shadcn/ui project on
   Tailwind CSS 4):

   ```json
   {
     "registries": {
       "@medkit": "https://medical-ui-kit.joemarkgimeno.com/r/{name}.json"
     }
   }
   ```

2. Add components:

   ```sh
   npx shadcn@latest add @medkit/medkit-theme @medkit/patient-banner
   ```

   Dependencies (shadcn primitives, the shared `medkit-utils` lib) are pulled in automatically.

3. Use them:

   ```tsx
   import { PatientBanner } from '@/components/patient-banner'

   ;<PatientBanner
     patient={{
       name: 'Maria Clara Santos',
       mrn: 'MRN-00042',
       dateOfBirth: '1990-04-12',
       allergies: ['Penicillin'],
     }}
   />
   ```

Docs and live demos: https://medical-ui-kit.joemarkgimeno.com (Installation, Theming for
colours, fonts and dark mode, a Customizer that writes the CSS for your own primary, radius and
fonts, Starters, and AI docs (`llms.txt` and a Markdown page per item); the header's Theme menu
switches light, dark or system and previews any palette).

### Or as an npm package

The same components ship as [`@joemark0008/medkit`](packages/react) for projects that prefer a
dependency over owning the source:

```sh
npm install @joemark0008/medkit
```

```css
@import '@joemark0008/medkit/styles.css'; /* component utilities */
@import '@joemark0008/medkit/theme.css'; /* optional default tokens */
```

```tsx
import { PatientBanner, PatientTable, VitalsCard } from '@joemark0008/medkit'
```

## Components

| Item                                                    | Type      | Description                                                                                                                                                                                                                                                    |
| ------------------------------------------------------- | --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `medkit-theme`                                          | theme     | Clinical status colours: `medkit-normal`, `-abnormal`, `-critical`                                                                                                                                                                                             |
| `theme-teal`, `theme-navy`, `theme-warm`, `theme-slate` | theme     | Whole base palettes, light and dark, installed with one command; status colours unchanged. Preview them at /docs/theming.                                                                                                                                      |
| `medkit-utils`                                          | lib       | Age, date, time and duration helpers; the shared `Patient`, `Medication`, `Order`, `ClinicalNoteRecord`, `Problem`, `LabResult`, `Immunization`, `Appointment`, `Encounter`, `Bed`, `Task` and `CareTeamMember` records, triage vocabulary and `matchPatients` |
| `patient-banner`                                        | component | Patient identity header with MRN, DOB/age and allergy badges                                                                                                                                                                                                   |
| `patient-banner-bar`                                    | component | Bar design of the patient banner: the same Patient record as one slim line for the top of a chart, an order screen or a sticky header. Name, sex and…                                                                                                          |
| `patient-card`                                          | component | Compact patient summary: identity, safety flags in words (allergies, code status, precautions, alerts), facts                                                                                                                                                  |
| `patient-card-wristband`                                | component | Wristband design of the patient card for positive identification at the bedside, in worklists and on labels: the same PatientCardPatient as a…                                                                                                                 |
| `patient-table`                                         | component | Sortable patient list with selection, an actions column, and default/plain/striped/grid looks plus dense                                                                                                                                                       |
| `patient-table-cards`                                   | component | Cards design of the patient table: the same list as a responsive card grid, same `Patient` record                                                                                                                                                              |
| `vitals-card`                                           | component | Vital-sign tiles with Normal/Low/High/Critical assessment                                                                                                                                                                                                      |
| `vitals-card-list`                                      | component | List design of the vitals card for sidebars and narrow panels: the same VitalReading[] as vitals-card, one compact row per vital with label and time…                                                                                                          |
| `allergy-list`                                          | component | Allergies and intolerances sorted by severity, prominent when dangerous; explicit NKA / not-assessed states                                                                                                                                                    |
| `allergy-list-table`                                    | component | Table design of the allergy list for reconciliation screens: the same AllergyEntry[] as allergy-list in columns (Allergen with the note, Type…                                                                                                                 |
| `triage-badge`                                          | component | Acuity badge: triage level as number + word (ESI default, any five-level scale), default/solid/outline looks                                                                                                                                                   |
| `triage-badge-scale`                                    | component | Scale design of the triage badge: the same level and scale props drawn as the whole five-level scale. The current level's segment is filled in its…                                                                                                            |
| `medication-list`                                       | component | Current medications grouped by status (active, as needed, held, discontinued); high-alert and held in words                                                                                                                                                    |
| `medication-list-table`                                 | component | Table design of the medication list for MAR-style screens: the same `Medication` record in columns, row groups per status with counts, sortable, selectable, hideable columns                                                                                  |
| `problem-list`                                          | component | Conditions and diagnoses grouped by status (active, chronic, inactive, resolved); codes verbatim, severity in words                                                                                                                                            |
| `problem-list-table`                                    | component | Table design of the problem list for admission, handover and coding review: the same Problem[] as problem-list in columns (Problem with severity in…                                                                                                           |
| `lab-result-table`                                      | component | Lab results by panel: value with unit, reference text, the record's flag in words, status, change; sortable, rows selectable                                                                                                                                   |
| `lab-result-table-cards`                                | component | Cards design of the lab result table for phones and side panels: one card per test with the value, a reference bar and the flag word, same `LabResult` record                                                                                                  |
| `appointment-card`                                      | component | One appointment: start/end and duration, status word (never inferred), modality icon + word, type, provider, patient line with triage badge; selectable, actions slot                                                                                          |
| `appointment-card-row`                                  | component | Row design of the appointment card for dense worklists: the same Appointment record as one ticket-like row, a bold time column on the left (start…                                                                                                             |
| `encounter-timeline`                                    | component | A patient's history as a vertical timeline grouped by day: kind icon + word, status word, "Needs attention" flag, tags; filter, cap, selectable rows                                                                                                           |
| `encounter-timeline-table`                              | component | Table design of the encounter timeline: the same Encounter record as a compact ruled table for audit-heavy review. One row per event with the time…                                                                                                            |
| `immunization-list`                                     | component | Vaccination record grouped by vaccine with dose counts; given/due/overdue/refused/contraindicated/not-given in words, never computed from dates                                                                                                                |
| `immunization-list-grid`                                | component | Grid design of the immunization list: the same Immunization record laid out like a printed vaccination card. One row per vaccine with its dose count…                                                                                                          |
| `patient-search`                                        | component | Patient lookup box on the shadcn command primitive: consumer-owned query and results, rows with identity and MRN, matched text marked, keyboard picking, recent patients, states in words                                                                      |
| `patient-search-dialog`                                 | component | Command-palette design of patient-search: a trigger button naming the selected patient (or "Search patients") with a Ctrl/⌘ K hint opens the shadcn…                                                                                                           |
| `bed-board`                                             | component | A unit's beds grouped by bay: status as icon + word, patient with sex and age, triage badge, length of stay, flags; counts; selectable tiles                                                                                                                   |
| `bed-board-table`                                       | component | Table design of the bed board for a nurse station on desktop: the same Bed records as one row per bed under bay row headers with their own counts.…                                                                                                            |
| `task-list`                                             | component | Ward tasks grouped overdue / due now / later / done against a clock you control; priority and due in words; checkbox to mark done; selectable                                                                                                                  |
| `task-list-board`                                       | component | Board design of the task list: the same Task records, clock and actions with the groups (overdue, due now, later, done, cancelled) as columns side by…                                                                                                         |
| `care-team-card`                                        | component | The patient's care team: role, specialty, service, contact lines; Primary and On call in words; primary first; selectable                                                                                                                                      |
| `care-team-card-list`                                   | component | List design of the care team card for side panels: the same CareTeamMember records as a compact avatar list, each row with name, role and service…                                                                                                             |
| `order-list`                                            | component | Orders grouped by kind or status: priority (Urgent, STAT) and status in words, ordered by/at, due; STAT first; selectable rows                                                                                                                                 |
| `order-list-table`                                      | component | Table design of the order list for order review on rounds and pharmacy verification: the same Order[] as order-list in columns (Order with detail and…                                                                                                         |
| `clinical-note`                                         | component | One note as a document: author, time, Draft/Signed/Amended in words, SOAP or any sections with paragraphs kept; collapsible                                                                                                                                    |
| `clinical-note-compact`                                 | component | Compact design of the clinical note for note lists and side panels: the same ClinicalNoteRecord and props as clinical-note. One header line with…                                                                                                              |
| `vitals-chart`                                          | component | Trend of one vital over time: line, reference band, critical bounds, flagged readings in words; readings table for screen readers                                                                                                                              |
| `vitals-chart-compact`                                  | component | Compact sparkline-tile design of the vitals chart for dashboards: the same readings and props, the latest value large with its status in words and…                                                                                                            |
| `app-sidebar`                                           | component | App sidebar on the shadcn sidebar: grouped links with icons and counts, collapsible sections, brand and user menu; default/floating/inset looks                                                                                                                |
| `app-sidebar-rail`                                      | component | Rail design of the app sidebar: icon-only column with tooltips that never expands                                                                                                                                                                              |
| `app-sidebar-patient`                                   | component | Patient design of the app sidebar: identity and allergy line, chart sections with counts, back to the list                                                                                                                                                     |
| `dashboard-shell`                                       | component | Page frame: sidebar, header with toggle, breadcrumbs, title and actions, content in main; default/inset/contained looks                                                                                                                                        |
| `dashboard-shell-topnav`                                | component | Top-nav design of the shell: horizontal navigation with brand, items and user, drawer on small screens                                                                                                                                                         |
| `dashboard-shell-split`                                 | component | Split design of the shell: list pane beside a detail pane (worklist and chart)                                                                                                                                                                                 |
| `stat-card`                                             | component | KPI tile: label, value with unit, delta with trend icon and word, tone in words, hint; clickable                                                                                                                                                               |
| `stat-card-strip`                                       | component | Strip design of the stat card: several Stat figures in one card divided by hairline rules (one row wide, three or two columns narrow), each cell with…                                                                                                         |
| `site-header`                                           | component | A clinic site's top bar: brand (logo or icon and name), main navigation with one level of dropdown sub-items, the phone as a call link, an…                                                                                                                    |
| `site-header-centered`                                  | component | Centred design of the site header: the brand centred on its own row with the phone (as a call link) on one side and the emergency line in words, an…                                                                                                           |
| `clinic-hero`                                           | component | The landing section of a clinic site: eyebrow, headline (h1, or h2 with headingLevel), supporting copy, primary and secondary call-to-action…                                                                                                                  |
| `clinic-hero-centered`                                  | component | Centred, full-bleed design of the clinic hero: eyebrow, headline (h1, or h2 with headingLevel), copy, primary and secondary call-to-action links…                                                                                                              |
| `site-footer`                                           | component | A clinic site's contentinfo landmark: brand, link groups as named navigations, contact facts with call and mail links and the address, an hours…                                                                                                               |
| `site-footer-compact`                                   | component | Compact design of the site footer in two lines: the brand, every link group as one inline navigation and the social links with accessible names; then…                                                                                                         |
| `service-grid`                                          | component | Services and specialties of a clinic as cards with an icon or initial, name, summary, the word Featured and a link; optional grouping by…                                                                                                                      |
| `service-grid-list`                                     | component | List design of the service grid: the same Service records and props as a ruled list, one row per service with icon, name, summary, Featured in words…                                                                                                          |
| `doctor-card`                                           | component | One practitioner on a public site: photo or initials, name with credentials, title, specialties as badges, languages, the sites they see patients…                                                                                                             |
| `doctor-card-row`                                       | component | Row design of the doctor card for directories and search results: the same Practitioner record and props as one horizontal row, photo left, name with…                                                                                                         |
| `doctor-directory`                                      | component | A searchable, filterable list of practitioners on doctor-card for a clinic website: a search box over name, title, specialties and languages,…                                                                                                                 |
| `doctor-directory-sidebar`                              | component | Sidebar design of the doctor directory: the same Practitioner records, props and filtering (the base's useDoctorDirectory) as a results page, the…                                                                                                             |
| `opening-hours`                                         | component | Weekly opening hours as a table with today's row marked, an open-now line with the closing time or the next opening (in the site's time zone),…                                                                                                                |
| `opening-hours-compact`                                 | component | Compact design of the opening hours: the same OpeningHours record and props, with today's hours large and the open-now line, the week as a small…                                                                                                              |
| `location-card`                                         | component | One site of the organisation: name with the main-location word, address, directions link, phone, fax and email links, today's hours with the open…                                                                                                             |
| `location-card-compact`                                 | component | Compact row design of the location card for lists of many sites: the same Location record and props as one row with the name and the main-location…                                                                                                            |
| `appointment-request`                                   | component | Appointment request form for a public site: full name, phone, optional email, new or returning, reason with a length counter, optional service,…                                                                                                               |
| `appointment-request-steps`                             | component | Mobile-first step-by-step design of the appointment request: the same AppointmentRequest, validation rules and onSubmit in four steps, who (name…                                                                                                              |
| `insurance-list`                                        | component | Accepted insurers and payment options for a clinic website: insurers grouped by scheme (HMO, Government, …) with plans as badges or "All plans",…                                                                                                              |
| `insurance-list-grid`                                   | component | Grid design of the insurance list: the same Insurer[] and props as tiles grouped by scheme, each with the logo or the insurer's initials, the name…                                                                                                            |
| `testimonial-list`                                      | component | Patient reviews for a clinic website: each as a figure with the quote, the author as cite, what it is about, the rating in words with decorative…                                                                                                              |
| `testimonial-list-carousel`                             | component | Carousel design of the testimonial list: the same Testimonial records one to three per view (one on narrow containers) on the shadcn carousel, with…                                                                                                           |
| `faq-list`                                              | component | Questions and answers for a clinic website on the shadcn accordion: grouped by topic, one or several answers open, an entry open by default or by…                                                                                                             |
| `faq-list-tabs`                                         | component | Tabs design of the FAQ list: the same FaqEntry records with the topics as shadcn tabs (or a side list on wide containers with orientation vertical)…                                                                                                           |
| `health-article-card`                                   | component | Article teaser for health-information pages: optional image, topic badge, the title as a link, a clamped summary and a meta line with the author,…                                                                                                             |
| `health-article-card-featured`                          | component | Featured design of the health article card: the same HealthArticle as a large image with the topic badge, the title as a link covering the card, the…                                                                                                          |
| `agent-skill`                                           | file      | A skill file for AI coding agents (Claude Code reads .claude/skills; paste it into Cursor or Codex rules): what MedKit is, how to install items, the…                                                                                                          |
| `schedule-grid`                                         | component | A day schedule on a CSS grid: a time axis with hour labels and one column per clinician, room or device; appointments as blocks named by patient, typ…                                                                                                         |
| `schedule-grid-agenda`                                  | component | Agenda design of the schedule grid: the same appointments, resources and props as a list grouped by time slot or by column, one ruled row per…                                                                                                                 |
| `discharge-summary`                                     | component | A discharge document from a DischargeSummaryRecord: status word, admission and discharge times with the length of stay, attending, service and dispos…                                                                                                         |
| `discharge-summary-patient`                             | component | Patient-facing design of the discharge summary: the same DischargeSummaryRecord as large plain-language cards for the patient and family. "Come back…                                                                                                          |
| `fluid-balance`                                         | component | Intake and output chart: every recorded volume in time order, optional grouping by shift with subtotals, intake, output and balance totals with the s…                                                                                                         |
| `fluid-balance-chart`                                   | component | Chart design of the fluid balance on the shadcn chart primitive: the same FluidEntry records and props, intake per hour or shift as bars above zero…                                                                                                           |
| `growth-chart`                                          | component | A child's measurements plotted over the percentile curves of a reference the application supplies, with a measure switch, every reading in a table wi…                                                                                                         |
| `growth-chart-compact`                                  | component | Summary design of the growth chart: the same props and reference data as growth-chart as one tile per measure (weight, length/height, head…                                                                                                                    |
| `vitals-entry`                                          | component | Form for recording a set of vital signs: one numeric input per vital labelled with its unit and showing its usual range from the vital definitions, b…                                                                                                         |
| `vitals-entry-compact`                                  | component | Compact one-row design of the vitals entry form for a bedside or a flowsheet: the same props, values, vital definitions, validation and onSubmit as…                                                                                                           |
| `intake-form`                                           | component | New patient intake form in sections: about you (name, date of birth not in the future, sex, preferred language, interpreter), contact (phone, optiona…                                                                                                         |
| `intake-form-steps`                                     | component | Step-by-step design of the intake form: the same IntakeFormValues, validation rules and onSubmit with one section per step (about you, contact…                                                                                                                |
| `consent-form`                                          | component | Consent form: title, procedure and clinician, a description of what the consent covers in the application's words, statements to acknowledge as check…                                                                                                         |
| `consent-form-document`                                 | component | Document design of the consent form: the same props, ConsentFormValues, validation and onSubmit as consent-form, laid out like a printed consent. A…                                                                                                           |
| `patient-registration-form`                             | component | Front-desk patient registration form in sections: identity (family, given and middle names, date of birth not in the future, sex, optional record…                                                                                                             |
| `patient-registration-form-steps`                       | component | Step-by-step design of the patient registration form: the same PatientRegistration, validation rules and onSubmit with one section per step…                                                                                                                   |
| `emergency-contact-card`                                | component | The patient's emergency contacts on a card: primary first and marked "Call first" in words, relationship, phone and alternate phone as call links…                                                                                                             |
| `emergency-contact-card-list`                           | component | List design of the emergency contact card for side panels and handover sheets: the same EmergencyContact records as one ruled row per contact, name…                                                                                                           |
| `insurance-card`                                        | component | The coverage on file on a card: primary, secondary, tertiary in order, each with payer, plan, member and group numbers, policy holder and…                                                                                                                     |
| `insurance-card-member`                                 | component | Member-card design of the insurance card: the same InsuranceCoverage records and props as insurance-card, each plan drawn like the physical member…                                                                                                            |
| `login-form`                                            | component | Sign-in form: the product (icon and name) at the top, an email or username field and a password field with a show/hide button (aria-pressed), an…                                                                                                              |
| `login-form-split`                                      | component | Split design of the sign-in page: a full-height brand panel (name, tagline, optional decorative image, free content and a bottom line) beside the…                                                                                                             |
| `forgot-password-form`                                  | component | Forgot-password form: an email field validated on submit with focus back to it, a busy state while sending, then a neutral sent state ("If an account…                                                                                                         |
| `forgot-password-form-split`                            | component | Split design of the forgot-password page: the forgot-password-form itself (same props, fields, states and values) beside the full-height brand panel…                                                                                                          |
| `reset-password-form`                                   | component | Reset-password form: new password and confirmation with show/hide buttons and autocomplete new-password, the password rules listed in words and…                                                                                                               |
| `reset-password-form-split`                             | component | Split design of the reset-password page: the reset-password-form itself (same props, fields, states and values) beside the full-height brand panel of…                                                                                                         |
| `otp-form`                                              | component | Verification code form on the shadcn input-otp primitive: one slot per digit (6 by default), the masked destination of the code ("m•••@example.com"…                                                                                                           |
| `otp-form-split`                                        | component | Split design of the verification-code page: the otp-form itself (same props, fields, states and values) beside the full-height brand panel of…                                                                                                                 |
| `two-factor-setup`                                      | component | Two-step sign-in setup in three ordered steps with the current one marked (aria-current="step"): add the account to an authenticator app (the QR code…                                                                                                         |
| `two-factor-setup-wizard`                               | component | Wizard design of the two-step sign-in setup: only the current step visible under "Step 2 of 3" and a labelled progress bar, with Back and the step's…                                                                                                          |
| `account-setup-form`                                    | component | Account setup form for an invited person: full name, the invited email read-only, a password and its confirmation against rules listed in words and…                                                                                                           |
| `account-setup-form-split`                              | component | Split design of the invitation (account setup) page: the account-setup-form itself (same props, fields, states and values) beside the full-height…                                                                                                             |
| `session-timeout-dialog`                                | component | Auto-logout warning on the shadcn dialog: the time left in words ("1 minute 30 seconds") updated live in a polite live region, in 5-second steps over…                                                                                                         |
| `session-timeout-dialog-banner`                         | component | Non-modal banner design of the session timeout warning: the same props as session-timeout-dialog as a sticky strip at the top of the page with the…                                                                                                            |
| `questionnaire`                                         | component | Scored screening questionnaire from a Questionnaire record the application supplies (questions, shared or per-question answer choices, score bands…                                                                                                            |
| `questionnaire-stepper`                                 | component | Stepper design of the questionnaire: the same Questionnaire record, initial answers, showScore and onSubmit as questionnaire, asked one question at a…                                                                                                         |
| `referral-form`                                         | component | Referral form: specialty or service (a select when the application gives a list, typed otherwise), a named recipient, priority routine/urgent/stat as…                                                                                                         |
| `referral-form-compact`                                 | component | Compact design of the referral form for a side sheet or a narrow panel: the same props, ReferralValues, validation and onSubmit as referral-form…                                                                                                              |
| `prescription-form`                                     | component | Prescription form: medication, dose, route from an editable list (prescriptionRoutes by default), frequency, as needed, duration in days, quantity…                                                                                                            |
| `prescription-form-sig`                                 | component | Sig-builder design of the prescription form: the same props, PrescriptionValues, validation and onSubmit as prescription-form…                                                                                                                                 |
| `message-thread`                                        | component | Secure messaging thread: messages grouped by day in time order, the viewer's own on the right with their status in words (sending, sent, delivered…                                                                                                            |
| `message-thread-compact`                                | component | Compact, email-style design of the message thread: the same Message records and props as message-thread. Messages are stacked full width instead of…                                                                                                           |
| `queue-board`                                           | component | Waiting-room display: the ticket now being served at each station in large type with its status and priority lane in words (a polite live region)…                                                                                                             |
| `queue-board-list`                                      | component | List design of the queue board for a reception desk monitor rather than a wall: the same QueueTicket records as a compact table of stations with the…                                                                                                          |
| `invoice-summary`                                       | component | A bill as a document from an InvoiceRecord: number, status in words with an icon (draft, issued, partially paid, paid, overdue, void), issued and due…                                                                                                         |
| `invoice-summary-receipt`                               | component | Receipt design of the invoice summary: the same InvoiceRecord as a narrow till receipt that prints at 80 mm. Centred header with an optional clinic…                                                                                                           |
| `audit-log-table`                                       | component | The access log as a table of AuditEvent records: when, who with role, the action in words with an icon (viewed, created, updated, deleted, printed…                                                                                                            |
| `audit-log-table-timeline`                              | component | Timeline design of the audit log: the same AuditEvent records and props as audit-log-table, grouped by day in the given time zone as a vertical…                                                                                                               |
| `permission-matrix`                                     | component | Role permission editor as a checkbox grid: Permission records as rows grouped by module, roles as columns, a tri-state group row per module…                                                                                                                   |
| `permission-matrix-board`                               | component | Drag-and-drop design of the permission matrix: tabs pick a role, permissions are dragged between Available and Granted columns…                                                                                                                                |
| `user-list`                                             | component | System user accounts as a table: roles, status in words with an icon, two-factor, last sign-in; search, role and status filters, sorting and a per-user actions menu                                                                                           |
| `user-list-cards`                                       | component | Card design of the user list: the same records, filters and actions menu as a responsive grid of cards                                                                                                                                                         |

## Looks and designs

Every item takes `variant` (looks from an exported `cva` map, e.g. `patientTableVariants`) and
`dense`. A different arrangement of the same data ships as its own item named
`<component>-<design>` (e.g. `patient-table-cards`), built on the same record type from
`medkit-utils`, so you can swap designs without reshaping your data.

## Roadmap

See [ROADMAP.md](ROADMAP.md). Phases 1-7 are live: the foundation and theme, the clinical
core, workflow surfaces and charts, clinical forms, the app shell, building blocks for medical
**websites**, registration and sign-in, and accounts, coverage, messaging and billing. Every
component now also ships a second design. Next: a listing in the shadcn registry directory.

## Starters

Four complete apps to copy and make your own, in [`templates/`](templates/): `clinic-dashboard`
(outpatient web app), `hospital-webapp` (inpatient web app), `clinic-site` (practice website)
and `hospital-site` (hospital website). Each is a standalone Vite + React + TanStack Router
project with every page wired to fictional data and the MedKit component code inside
`src/components`. Copy one and run it:

```sh
npx degit joemark0008/medical-ui-kit/templates/clinic-dashboard#main my-app
cd my-app && npm install && npm run dev
```

`npm run templates:sync` keeps the copied components identical to the registry sources; CI
fails when they drift. Details: https://medical-ui-kit.joemarkgimeno.com/docs/starters

## Develop

Requires Node 22 (or Docker). From the repository root:

```sh
npm install
npm run dev          # docs site + registry at http://localhost:5173
npm test             # Vitest
npm run lint && npm run format:check && npm run typecheck
npm run registry:build   # apps/www/public/r/*.json
npm run templates:sync   # copy changed registry items into templates/ (templates:check in CI)
```

Layout:

```
apps/www/registry.json          registry manifest (what `shadcn build` publishes)
apps/www/registry/medkit/       shipped sources, one folder per item, tests next to them
apps/www/src/                   docs site (TanStack Router, Tailwind 4)
apps/www/src/docs/registry.tsx  docs manifest: one entry per item (demo, props, install)
apps/www/src/demos/             live examples shown on the docs pages
templates/                      the four starter apps (copies of registry items, kept in sync)
specs/                          Spec Kit artifacts, one folder per feature (spec, plan, tasks)
packages/react/                 @joemark0008/medkit: the same sources bundled for npm (tsdown + Tailwind CLI)
.changeset/                     release notes; `npx changeset` with every package change
```

Work happens on the `staging` branch: branch from it and open pull requests against it, never
against `main`. `main` is the release branch and is updated only by merging `staging`. Rules for
contributors are in [CONTRIBUTING.md](CONTRIBUTING.md) and
[`.specify/memory/constitution.md`](.specify/memory/constitution.md).

## Release (npm)

`@joemark0008/medkit` is versioned with [Changesets](.changeset/README.md). Changes land on
`staging` with their changesets; the maintainer merges `staging` into `main`. Every push to `main`
runs the `Release` workflow: pending changesets become a "Version Packages" pull request, and
merging that PR publishes to npm through trusted publishing (OIDC). No npm token is stored
anywhere.

One-time setup on npmjs.com (account `joemark0008`):

1. The package lives under the `@joemark0008` user scope, so no organization is needed.
2. Publish the first version from your own machine, because a trusted publisher is configured
   on an existing package: `npm login`, then `npm run build -w packages/react` and
   `npm publish -w packages/react` (publishing needs 2FA: an authenticator code or a granular
   token with 2FA bypass).
3. On the package page, Settings → Trusted Publisher → GitHub Actions: organization or user
   `joemark0008`, repository `medical-ui-kit`, workflow filename `release.yml`. Every later
   release is then automatic.

## Deploy

- `docker-compose.yml`: live dev server with hot reload (what the public site runs today).
- `apps/www/Dockerfile`: static production image (nginx) serving the site and `/r/*.json`.

## Support

MedKit is free and MIT licensed. If it saves you time, you can
[buy me a coffee](https://buymeacoffee.com/joemark0008) to help keep it going.

## Disclaimer

MedKit is a user-interface library. It is not a medical device and makes no clinical
decisions; reference ranges and labels are presentation defaults that you must validate for your
setting. All demo data is fictional.

## License

[MIT](LICENSE)
