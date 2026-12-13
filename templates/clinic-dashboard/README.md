# Clinic dashboard starter

A working outpatient web app built with [MedKit](https://medical-ui-kit.joemarkgimeno.com):
sign-in, an overview of the day, a patient list with search, a full patient chart, the day's
schedule, a task list and three forms (new patient intake, record vitals, consent). Every record
and every name in it is fictional.

Stack: Vite 8, React 19, TanStack Router (file-based routes), Tailwind CSS 4, shadcn/ui,
Vitest. No backend, no auth: both are mocked so you can replace them.

## Run it

```sh
npm install
npm run dev        # http://localhost:5174
npm test
npm run build      # static files in dist/
```

Sign in with any email and password.

## Folder map

```
src/
  api/          the data layer: async functions the pages call (replace this)
  data/         fictional records behind the data layer (delete when you have a backend)
  components/   MedKit items (synced copies you own) and the app's own pieces
    ui/         shadcn primitives
    app-shell.tsx   the dashboard frame (sidebar, breadcrumbs, title, actions)
  lib/
    medkit.ts   MedKit record types and helpers (synced copy)
    session.ts  mock sign-in
    theme.ts    light / dark / system
  routes/       pages; _app.tsx guards everything under it with the session
  styles/       app.css, plus the MedKit tokens and Tailwind registrations
```

## Pages

| Path                    | What it shows                                                                                                    |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------- |
| `/sign-in`              | Mock sign-in card                                                                                                |
| `/`                     | Stat cards, the rest of today's appointments, the task list                                                      |
| `/patients`             | Patient search and the patient table                                                                             |
| `/patients/:id`         | Banner, vitals, allergies, medications, problems, labs, charts, immunizations, notes, history, orders, care team |
| `/patients/:id/vitals`  | Record vital signs                                                                                               |
| `/patients/:id/consent` | Consent form                                                                                                     |
| `/schedule`             | Day schedule by clinician and room, with a day switcher                                                          |
| `/tasks`                | Clinic tasks with done toggling                                                                                  |
| `/forms/intake`         | New patient intake, which registers the patient                                                                  |

The demo clock is fixed at Saturday 12 December 2026, 10:10 Manila time (`src/data/schedule.ts`),
so the schedule and the task buckets look the same every day. Replace `demoNow` with `new Date()`
once your data is live.

## Replace the data layer

Pages import only from `@/api`. Keep the function names and signatures in `src/api/index.ts`,
swap the bodies for calls to your backend that return the same record shapes (the MedKit types in
`src/lib/medkit.ts`), then delete `src/data/`. See `src/api/README.md`.

## Replace the sign-in

`src/lib/session.ts` keeps a user record in localStorage; `src/routes/_app.tsx` redirects to
`/sign-in` when it is missing. Put your identity provider behind the same three functions
(`readSession`, `signIn`, `signOut`).

## Add more MedKit items

`components.json` already points at the `@medkit` registry:

```sh
npx shadcn@latest add @medkit/growth-chart
```

The file lands in `src/components/` next to the others. The full catalogue is at
https://medical-ui-kit.joemarkgimeno.com/components (and as Markdown for coding agents at
https://medical-ui-kit.joemarkgimeno.com/llms.txt).

## Theme

`src/styles/tokens.css` holds the MedKit colour tokens (light and dark). Paste a preset or a
customizer snippet from the docs site's Theming pages into `app.css` to restyle everything.
The toggle in the header switches light, dark and system; `index.html` applies the stored
choice before the first paint.

## Deploy

`Dockerfile` builds the static site and serves it from nginx on port 80 (`/health` answers
`ok`). Any static host works too: upload `dist/`.

## For MedKit maintainers

This folder lives in the MedKit repository as a workspace. `npm run templates:sync` (at the
repository root) copies the items listed in `medkit.json` from the registry sources into
`src/components/`, `src/lib/` and `src/styles/`; CI fails when a copy differs. Never edit the
synced files here; change the registry item instead.
