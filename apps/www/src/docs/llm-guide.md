# MedKit guide for AI coding agents

MedKit is a set of medical UI components for React: clinical chart components (patients,
vitals, medications, labs, orders, notes), an app shell (sidebars, dashboard frames, KPI tiles),
website blocks for clinic and hospital sites (header, hero, services, doctors, hours, locations,
booking form, insurance, testimonials, FAQ, articles, footer) and theme presets. Everything is
built on shadcn/ui and Tailwind CSS 4 and uses only theme tokens, so it follows the project's
own palette, fonts and radius.

It ships two ways:

1. **shadcn registry (preferred)**: `npx shadcn@latest add @medkit/<item>` copies the source
   into the project under `@/components/<item>.tsx` and the shared helpers under
   `@/lib/medkit.ts`. The project owns the code and can edit it.
2. **npm**: `npm i {{npmPackage}}`, then `import { PatientBanner } from '{{npmPackage}}'` and the
   stylesheets `{{npmPackage}}/styles.css` and `{{npmPackage}}/theme.css` (or
   `{{npmPackage}}/themes/<preset>.css`).

## Setup (registry)

The project needs shadcn/ui on Tailwind CSS 4 (`npx shadcn@latest init`). Then:

1. Register the namespace in `components.json`:

   ```json
   { "registries": { "@medkit": "{{registryUrl}}" } }
   ```

2. Add the theme tokens once: `npx shadcn@latest add @medkit/medkit-theme` (clinical status
   colours `medkit-normal`, `medkit-abnormal`, `medkit-critical` and their soft tints).
3. Add items: `npx shadcn@latest add @medkit/patient-banner @medkit/vitals-card`. Each item
   pulls the shadcn primitives it builds on and `@medkit/medkit-utils` automatically.
4. Optional: a whole palette with `npx shadcn@latest add @medkit/theme-navy` (also `theme-warm`,
   `theme-slate`; `theme-teal` is the default), or a custom theme from
   {{url}}/docs/customizer (paste the CSS it generates).

Any item can also be added by URL: `npx shadcn@latest add {{itemUrlExample}}`.

## Conventions every item follows

- **Props mirror a record.** Each item takes one typed object or array from `@/lib/medkit`
  (`Patient`, `VitalReading`, `Medication`, `Appointment`, `Practitioner`, `Location`,
  `OpeningHours`, ...) plus a few presentational props. Build data in that shape; do not
  reshape components to your data.
- **`variant` and `dense`.** Every item has a `variant` prop from an exported `cva` map
  (`<item>Variants`; `default` is the house look, others such as `plain`, `outline`,
  `striped`, `muted`) and a `dense` boolean for tighter lists. Variants change surfaces and
  spacing only, never structure or behaviour.
- **Designs are separate items.** A different arrangement of the same data is its own item
  named `<component>-<design>` (`patient-table-cards`, `lab-result-table-cards`,
  `medication-list-table`, `app-sidebar-rail`, `dashboard-shell-split`). Swap the import,
  keep the data.
- **Status is always words.** Flags, levels and states render text or an icon with an
  accessible name, never colour alone. Reference ranges and flags are presentation defaults
  the application must validate; no item makes a clinical decision.
- **Dates** are ISO strings or `Date`; items accept a `now` prop for stable ages and "open
  now" states. Use fictional data in demos and tests; never real patient data.
- **Accessible by default**: landmarks, labelled controls, keyboard support. Keep the roles
  and labels when editing an installed item.
- Vocabularies (status words, labels) are exported tables at the top of each item file; edit
  them there after installing.

## Recipes

**Clinic website landing page** (`site` category, no patient data):

```tsx
<SiteHeader brand={brand} items={nav} phone="+63 900 000 0000" cta={{ label: 'Book an appointment', href: '/book' }} />
<main>
  <ClinicHero headline="Care for every family" copy="..." primaryAction={{ label: 'Book', href: '/book' }} accreditations={[{ label: 'DOH licensed' }]} />
  <ServiceGrid services={services} grouped />
  <DoctorDirectory practitioners={doctors} locations={locations} />
  <OpeningHoursCard hours={hours} />
  <LocationList locations={locations} />
  <AppointmentRequestForm services={services} practitioners={doctors} locations={locations} onSubmit={send} />
  <FaqList entries={faq} />
</main>
<SiteFooter brand={brand} groups={footerNav} contact={contact} legal={legal} />
```

**Clinical web app page** (chart):

```tsx
<DashboardShell brand={brand} nav={navGroups} user={user} crumbs={crumbs} title={patient.name}>
  <PatientBanner patient={patient} />
  <VitalsCard vitals={vitals} takenAt={takenAt} />
  <AllergyList allergies={allergies} />
  <MedicationList medications={medications} />
  <LabResultTable results={results} />
</DashboardShell>
```

Use `DashboardShellTopnav` or `DashboardShellSplit` for other frames, `AppSidebarPatient`
inside a chart, `StatCard` tiles on dashboards, `BedBoard`, `TaskList` and `OrderList` on
ward screens.

## Starters

Four complete apps live in the repository's `templates/` folder, each standalone (Vite, React,
TanStack Router) with every page wired to fictional data and the MedKit component code inside
`src/components`: `clinic-dashboard` (outpatient web app), `hospital-webapp` (inpatient web
app), `clinic-site` (practice website), `hospital-site` (hospital website). To start a project,
copy one (`npx degit joemark0008/medical-ui-kit/templates/<name>#main my-app`), run `npm install`
and `npm run dev`, then point each `src/feature/*/operations.ts` at the real backend and delete `src/data`. Page list and
details: {{url}}/docs/starters

## Where to read more

- Index of every item: {{url}}/llms.txt
- One page per item (props, records, source): {{url}}/docs/<item>.md
- Everything in one file: {{url}}/llms-full.txt
- Agent skill for the consumer project: `npx shadcn@latest add @medkit/agent-skill`
  (installs `.claude/skills/medkit/SKILL.md`; the same text is at
  {{url}}/docs/agent-skill.md for Cursor or Codex rules)
- Item JSON as the CLI reads it: {{url}}/r/<item>.json
