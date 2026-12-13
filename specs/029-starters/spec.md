# Feature Specification: Starter templates

**Feature Branch**: `029-starters` | **Created**: 2026-12-13 | **Status**: In progress
**Input**: "a boilerplate to easy start this project: admin dashboard, website; build also for
hospital website and hospital web app; same stack standalone Vite + React + TanStack Router,
create template folder"

## User Scenarios & Testing

### User Story 1 - Start an app from a template (P1)

A developer copies `templates/<name>` out of the repository, runs `npm install` and `npm run dev`,
and has a working app with fictional data, every page wired, light/dark theme, and the MedKit
component code in their own `src/components/` to edit.

**Acceptance**: each template builds, typechecks and tests standalone (own package.json,
tsconfig, vite config; no import of anything outside its folder); `README.md` explains setup,
the data layer and how to add items (`npx shadcn add @medkit/<item>`, components.json has the
registry).

### User Story 2 - Templates never drift from the registry (P1)

`npm run templates:sync` copies the items each template lists in `medkit.json` (plus their
registry dependencies, the shadcn primitives, `lib/medkit.ts`, `lib/utils.ts` and the theme
stylesheets) from the registry sources; `npm run templates:check` fails CI when a copy differs.

### User Story 3 - Four starters (P1)

- `clinic-dashboard`: outpatient web app. Sign-in (mock), overview (stats, today's schedule,
  tasks), patients (table + search), patient chart (banner, vitals card + chart, allergies,
  medications, problems, labs, immunizations, notes, encounters, orders, care team), schedule
  (schedule grid + appointment cards), new patient intake, record vitals, consent.
- `hospital-webapp`: inpatient web app. Sign-in (mock), ward overview (stats, bed board, task
  list), emergency board (triage badges, appointment/arrival cards), patients (table), patient
  chart (as above plus fluid balance, growth chart for paediatric patients), orders, discharge
  (discharge summary), schedule (theatre/clinic resources), forms (vitals entry, consent).
- `clinic-site`: public site for a family clinic. Home (hero, services, doctors, hours,
  testimonials, FAQ), services, doctors (directory) and doctor profile, locations, insurance,
  book an appointment, health articles and article page, contact; header and footer everywhere.
- `hospital-site`: public site for a hospital. Home (hero with emergency line, departments,
  find a doctor, locations, news), departments (grouped services) and department page, doctors
  (directory with facets) and profile, patients and visitors (visiting hours, admissions,
  insurance, FAQ), locations, emergency page, appointment request, news and article page.

## Requirements

- FR-001 Same stack as the docs site: Vite 8, React 19, TanStack Router (file routes),
  Tailwind 4, shadcn primitives, Vitest. Templates are npm workspaces (`templates/*`) so root
  `build`, `typecheck`, `test`, `lint`, `format:check` cover them.
- FR-002 Data layer: fictional records in `src/data/*.ts` behind `src/api/*.ts` async functions
  (simulated latency), so a real backend replaces one folder. No auth; the sign-in page is a
  mock that sets a flag.
- FR-003 Every page has a route test (renders, key landmark/heading present).
- FR-004 Each template has a Dockerfile (nginx static) that builds.
- FR-005 Docs site: a "Starters" page (`/docs/starters`) and the LLM guide mention the
  templates; README and ROADMAP record them.
- FR-006 Fictional data only; demo brand names are invented ("Sampaguita Family Clinic",
  "San Lorenzo General Hospital").

## Out of scope

Live demo deployments (can be added as Coolify applications later), a `create-medkit` CLI,
prerendering for the sites.
