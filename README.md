# MedKit

[![Buy Me a Coffee](https://img.shields.io/badge/Buy%20me%20a%20coffee-%E2%98%95-ffdd00?logo=buymeacoffee&logoColor=000)](https://buymeacoffee.com/joemark0008)

Medical UI components for React, built on [shadcn/ui](https://ui.shadcn.com) and installed the
same way: the source is copied into your project, so you own it and can change it.

> Status: early. Twenty-four items are live; see the [roadmap](ROADMAP.md). Contributions welcome.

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
fonts, Brand; the header's Theme menu switches light, dark or system and previews any palette).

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
| `app-sidebar`                                           | component | App sidebar on the shadcn sidebar: grouped links with icons and counts, collapsible sections, brand and user menu; default/floating/inset looks                                                                                                                |
| `app-sidebar-patient`                                   | component | Patient design of the app sidebar: identity and allergy line, chart sections with counts, back to the list                                                                                                                                                     |
| `app-sidebar-rail`                                      | component | Rail design of the app sidebar: icon-only column with tooltips that never expands                                                                                                                                                                              |
| `dashboard-shell`                                       | component | Page frame: sidebar, header with toggle, breadcrumbs, title and actions, content in main; default/inset/contained looks                                                                                                                                        |
| `dashboard-shell-split`                                 | component | Split design of the shell: list pane beside a detail pane (worklist and chart)                                                                                                                                                                                 |
| `dashboard-shell-topnav`                                | component | Top-nav design of the shell: horizontal navigation with brand, items and user, drawer on small screens                                                                                                                                                         |
| `medkit-theme`                                          | theme     | Clinical status colours: `medkit-normal`, `-abnormal`, `-critical`                                                                                                                                                                                             |
| `theme-teal`, `theme-navy`, `theme-warm`, `theme-slate` | theme     | Whole base palettes, light and dark, installed with one command; status colours unchanged. Preview them at /docs/theming.                                                                                                                                      |
| `medkit-utils`                                          | lib       | Age, date, time and duration helpers; the shared `Patient`, `Medication`, `Order`, `ClinicalNoteRecord`, `Problem`, `LabResult`, `Immunization`, `Appointment`, `Encounter`, `Bed`, `Task` and `CareTeamMember` records, triage vocabulary and `matchPatients` |
| `allergy-list`                                          | component | Allergies and intolerances sorted by severity, prominent when dangerous; explicit NKA / not-assessed states                                                                                                                                                    |
| `appointment-card`                                      | component | One appointment: start/end and duration, status word (never inferred), modality icon + word, type, provider, patient line with triage badge; selectable, actions slot                                                                                          |
| `bed-board`                                             | component | A unit's beds grouped by bay: status as icon + word, patient with sex and age, triage badge, length of stay, flags; counts; selectable tiles                                                                                                                   |
| `care-team-card`                                        | component | The patient's care team: role, specialty, service, contact lines; Primary and On call in words; primary first; selectable                                                                                                                                      |
| `clinical-note`                                         | component | One note as a document: author, time, Draft/Signed/Amended in words, SOAP or any sections with paragraphs kept; collapsible                                                                                                                                    |
| `encounter-timeline`                                    | component | A patient's history as a vertical timeline grouped by day: kind icon + word, status word, "Needs attention" flag, tags; filter, cap, selectable rows                                                                                                           |
| `immunization-list`                                     | component | Vaccination record grouped by vaccine with dose counts; given/due/overdue/refused/contraindicated/not-given in words, never computed from dates                                                                                                                |
| `lab-result-table`                                      | component | Lab results by panel: value with unit, reference text, the record's flag in words, status, change; sortable, rows selectable                                                                                                                                   |
| `lab-result-table-cards`                                | component | Cards design of the lab result table for phones and side panels: one card per test with the value, a reference bar and the flag word, same `LabResult` record                                                                                                  |
| `medication-list`                                       | component | Current medications grouped by status (active, as needed, held, discontinued); high-alert and held in words                                                                                                                                                    |
| `medication-list-table`                                 | component | Table design of the medication list for MAR-style screens: the same `Medication` record in columns, row groups per status with counts, sortable, selectable, hideable columns                                                                                  |
| `order-list`                                            | component | Orders grouped by kind or status: priority (Urgent, STAT) and status in words, ordered by/at, due; STAT first; selectable rows                                                                                                                                 |
| `patient-banner`                                        | component | Patient identity header with MRN, DOB/age and allergy badges                                                                                                                                                                                                   |
| `patient-card`                                          | component | Compact patient summary: identity, safety flags in words (allergies, code status, precautions, alerts), facts                                                                                                                                                  |
| `patient-search`                                        | component | Patient lookup box on the shadcn command primitive: consumer-owned query and results, rows with identity and MRN, matched text marked, keyboard picking, recent patients, states in words                                                                      |
| `patient-table`                                         | component | Sortable patient list with selection, an actions column, and default/plain/striped/grid looks plus dense                                                                                                                                                       |
| `patient-table-cards`                                   | component | Cards design of the patient table: the same list as a responsive card grid, same `Patient` record                                                                                                                                                              |
| `problem-list`                                          | component | Conditions and diagnoses grouped by status (active, chronic, inactive, resolved); codes verbatim, severity in words                                                                                                                                            |
| `stat-card`                                             | component | KPI tile: label, value with unit, delta with trend icon and word, tone in words, hint; clickable                                                                                                                                                               |
| `task-list`                                             | component | Ward tasks grouped overdue / due now / later / done against a clock you control; priority and due in words; checkbox to mark done; selectable                                                                                                                  |
| `triage-badge`                                          | component | Acuity badge: triage level as number + word (ESI default, any five-level scale), default/solid/outline looks                                                                                                                                                   |
| `vitals-card`                                           | component | Vital-sign tiles with Normal/Low/High/Critical assessment                                                                                                                                                                                                      |
| `vitals-chart`                                          | component | Trend of one vital over time: line, reference band, critical bounds, flagged readings in words; readings table for screen readers                                                                                                                              |
| `site-header`                                           | component | A clinic site's top bar: brand (logo or icon and name), main navigation with one level of dropdown sub-items, the phone as a call link, an…                                                                                                                    |
| `clinic-hero`                                           | component | The landing section of a clinic site: eyebrow, headline (h1, or h2 with headingLevel), supporting copy, primary and secondary call-to-action…                                                                                                                  |
| `site-footer`                                           | component | A clinic site's contentinfo landmark: brand, link groups as named navigations, contact facts with call and mail links and the address, an hours…                                                                                                               |
| `service-grid`                                          | component | Services and specialties of a clinic as cards with an icon or initial, name, summary, the word Featured and a link; optional grouping by…                                                                                                                      |
| `doctor-card`                                           | component | One practitioner on a public site: photo or initials, name with credentials, title, specialties as badges, languages, the sites they see patients…                                                                                                             |
| `doctor-directory`                                      | component | A searchable, filterable list of practitioners on doctor-card for a clinic website: a search box over name, title, specialties and languages,…                                                                                                                 |
| `opening-hours`                                         | component | Weekly opening hours as a table with today's row marked, an open-now line with the closing time or the next opening (in the site's time zone),…                                                                                                                |
| `location-card`                                         | component | One site of the organisation: name with the main-location word, address, directions link, phone, fax and email links, today's hours with the open…                                                                                                             |
| `appointment-request`                                   | component | Appointment request form for a public site: full name, phone, optional email, new or returning, reason with a length counter, optional service,…                                                                                                               |
| `insurance-list`                                        | component | Accepted insurers and payment options for a clinic website: insurers grouped by scheme (HMO, Government, …) with plans as badges or "All plans",…                                                                                                              |
| `testimonial-list`                                      | component | Patient reviews for a clinic website: each as a figure with the quote, the author as cite, what it is about, the rating in words with decorative…                                                                                                              |
| `faq-list`                                              | component | Questions and answers for a clinic website on the shadcn accordion: grouped by topic, one or several answers open, an entry open by default or by…                                                                                                             |
| `health-article-card`                                   | component | Article teaser for health-information pages: optional image, topic badge, the title as a link, a clamped summary and a meta line with the author,…                                                                                                             |
| `schedule-grid`                                         | component | A day schedule on a CSS grid: a time axis with hour labels and one column per clinician, room or device; appointments as blocks named by patient, typ…                                                                                                         |
| `vitals-entry`                                          | component | Form for recording a set of vital signs: one numeric input per vital labelled with its unit and showing its usual range from the vital definitions, b…                                                                                                         |
| `fluid-balance`                                         | component | Intake and output chart: every recorded volume in time order, optional grouping by shift with subtotals, intake, output and balance totals with the s…                                                                                                         |
| `growth-chart`                                          | component | A child's measurements plotted over the percentile curves of a reference the application supplies, with a measure switch, every reading in a table wi…                                                                                                         |
| `discharge-summary`                                     | component | A discharge document from a DischargeSummaryRecord: status word, admission and discharge times with the length of stay, attending, service and dispos…                                                                                                         |
| `intake-form`                                           | component | New patient intake form in sections: about you (name, date of birth not in the future, sex, preferred language, interpreter), contact (phone, optiona…                                                                                                         |
| `consent-form`                                          | component | Consent form: title, procedure and clinician, a description of what the consent covers in the application's words, statements to acknowledge as check…                                                                                                         |
| `patient-registration-form`                             | component | Front-desk patient registration form in sections: identity (family, given and middle names, date of birth not in the future, sex, optional record…                                                                                                             |
| `emergency-contact-card`                                | component | The patient's emergency contacts on a card: primary first and marked "Call first" in words, relationship, phone and alternate phone as call links…                                                                                                             |
| `insurance-card`                                        | component | The coverage on file on a card: primary, secondary, tertiary in order, each with payer, plan, member and group numbers, policy holder and…                                                                                                                     |
| `login-form`                                            | component | Sign-in form: the product (icon and name) at the top, an email or username field and a password field with a show/hide button (aria-pressed), an…                                                                                                              |
| `login-form-split`                                      | component | Split design of the sign-in page: a full-height brand panel (name, tagline, optional decorative image, free content and a bottom line) beside the…                                                                                                             |
| `forgot-password-form`                                  | component | Forgot-password form: an email field validated on submit with focus back to it, a busy state while sending, then a neutral sent state ("If an account…                                                                                                         |
| `reset-password-form`                                   | component | Reset-password form: new password and confirmation with show/hide buttons and autocomplete new-password, the password rules listed in words and…                                                                                                               |
| `otp-form`                                              | component | Verification code form on the shadcn input-otp primitive: one slot per digit (6 by default), the masked destination of the code ("m•••@example.com"…                                                                                                           |
| `two-factor-setup`                                      | component | Two-step sign-in setup in three ordered steps with the current one marked (aria-current="step"): add the account to an authenticator app (the QR code…                                                                                                         |
| `account-setup-form`                                    | component | Account setup form for an invited person: full name, the invited email read-only, a password and its confirmation against rules listed in words and…                                                                                                           |
| `session-timeout-dialog`                                | component | Auto-logout warning on the shadcn dialog: the time left in words ("1 minute 30 seconds") updated live in a polite live region, in 5-second steps over…                                                                                                         |
| `questionnaire`                                         | component | Scored screening questionnaire from a Questionnaire record the application supplies (questions, shared or per-question answer choices, score bands…                                                                                                            |
| `referral-form`                                         | component | Referral form: specialty or service (a select when the application gives a list, typed otherwise), a named recipient, priority routine/urgent/stat as…                                                                                                         |
| `prescription-form`                                     | component | Prescription form: medication, dose, route from an editable list (prescriptionRoutes by default), frequency, as needed, duration in days, quantity…                                                                                                            |
| `message-thread`                                        | component | Secure messaging thread: messages grouped by day in time order, the viewer's own on the right with their status in words (sending, sent, delivered…                                                                                                            |
| `queue-board`                                           | component | Waiting-room display: the ticket now being served at each station in large type with its status and priority lane in words (a polite live region)…                                                                                                             |
| `invoice-summary`                                       | component | A bill as a document from an InvoiceRecord: number, status in words with an icon (draft, issued, partially paid, paid, overdue, void), issued and due…                                                                                                         |
| `audit-log-table`                                       | component | The access log as a table of AuditEvent records: when, who with role, the action in words with an icon (viewed, created, updated, deleted, printed…                                                                                                            |

## Looks and designs

Every item takes `variant` (looks from an exported `cva` map, e.g. `patientTableVariants`) and
`dense`. A different arrangement of the same data ships as its own item named
`<component>-<design>` (e.g. `patient-table-cards`), built on the same record type from
`medkit-utils`, so you can swap designs without reshaping your data.

## Roadmap

See [ROADMAP.md](ROADMAP.md). Phase 2 (the clinical core) is live. Phase 3, in order:
`bed-board`, `task-list`, `care-team-card`, `order-list`, `clinical-note`, `vitals-chart`.
Phase 5 adds building blocks for medical **websites** (clinic headers, heroes, services, doctor
directories, opening hours, locations, appointment requests), not only web applications.

## Starters

Four complete apps to copy and make your own, in [`templates/`](templates/): `clinic-dashboard`
(outpatient web app), `hospital-webapp` (inpatient web app), `clinic-site` (practice website)
and `hospital-site` (hospital website). Each is a standalone Vite + React + TanStack Router
project with every page wired to fictional data and the MedKit component code inside
`src/components`. Copy one and run it:

```sh
npx degit joemark0008/medical-ui-kit/templates/clinic-dashboard my-app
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
```

Layout:

```
apps/www/registry.json          registry manifest (what `shadcn build` publishes)
apps/www/registry/medkit/       shipped sources, one folder per item, tests next to them
apps/www/src/                   docs site (TanStack Router, Tailwind 4)
apps/www/src/docs/registry.tsx  docs manifest: one entry per item (demo, props, install)
apps/www/src/demos/             live examples shown on the docs pages
packages/react/                 @joemark0008/medkit: the same sources bundled for npm (tsdown + Tailwind CLI)
.changeset/                     release notes; `npx changeset` with every package change
```

Rules for contributors are in [CONTRIBUTING.md](CONTRIBUTING.md) and
[`.specify/memory/constitution.md`](.specify/memory/constitution.md).

## Release (npm)

`@joemark0008/medkit` is versioned with [Changesets](.changeset/README.md). Every push to `main`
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
