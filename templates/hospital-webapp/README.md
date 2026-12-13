# Hospital web app starter

An inpatient web app built with [MedKit](https://medical-ui-kit.joemarkgimeno.com): ward
overview, bed boards, an emergency board, a patient list, a full patient chart (vitals, fluid
balance, growth chart for children, medications, results, orders, notes, timeline, care team),
discharge summaries, vitals entry and consent forms, a theatre and clinic schedule and ward
tasks. Vite 8, React 19, TanStack Router, Tailwind CSS 4, shadcn/ui.

Everything is fictional: the hospital, the people, the records. Sign-in is a mock. This is a
UI starter, not a medical device.

## Run it

```sh
npm install
npm run dev        # http://localhost:5176
npm test           # route tests (Vitest + Testing Library)
npm run build      # dist/ plus a typecheck
```

Sign in with any name. The demo "today" is 12 December 2026, so the fictional records read as
current.

## Folder map

| Path                           | What it is                                                                                 |
| ------------------------------ | ------------------------------------------------------------------------------------------ |
| `src/routes/`                  | File-based routes. `_app.tsx` guards the signed-in pages; `_app/*` are the pages.          |
| `src/routes/_app/patients/`    | Patient list, chart (`$id.tsx`), and the vitals, discharge and consent pages (`$id_.*`).   |
| `src/api/index.ts`             | The data layer: async functions every page reads through. Replace this to use a backend.   |
| `src/data/`                    | Fictional records behind the API. Delete once the API talks to a real backend.             |
| `src/components/app-frame.tsx` | The dashboard shell plus sidebar, wired to the router and the session.                     |
| `src/components/*.tsx`         | MedKit items, copied from the registry (see below). Yours to edit.                         |
| `src/components/ui/`           | shadcn/ui primitives the items build on.                                                   |
| `src/lib/medkit.ts`            | The shared record types (`Patient`, `Bed`, `Task`, `Order`, …) and helpers.                |
| `src/lib/session.ts`           | Mock sign-in: a flag in local storage and the `AppUser`.                                   |
| `src/lib/theme.ts`             | Light / dark / system appearance, applied before first paint by `index.html`.              |
| `src/styles/`                  | `app.css` (Tailwind entry), `tokens.css` (MedKit colours), `theme.css` (Tailwind mapping). |

## Replacing the data layer

Pages never import `src/data`; they call the functions in `src/api/index.ts`
(`getWardOverview`, `listPatients`, `getChart`, `recordVitals`, …) and get MedKit record
types back. To connect a backend, keep the function names and return types and swap the
bodies for your requests. The comment at the top of that file says how. Replace
`src/lib/session.ts` with your identity provider the same way: the app only needs an
`AppUser`.

## Adding MedKit items

`components.json` already points at the `@medkit` registry, so any item installs with one
command and lands in `src/components/`:

```sh
npx shadcn@latest add @medkit/immunization-list
```

Browse the catalogue at https://medical-ui-kit.joemarkgimeno.com/components. Every item takes
a `variant` prop for its look and a `dense` boolean for density; records come from
`@/lib/medkit`.

## Theme

Colours are CSS variables in `src/styles/tokens.css`; swap them for a preset or a customizer
design from https://medical-ui-kit.joemarkgimeno.com/docs/customizer. The `ThemeToggle` in
the header switches light, dark and system.

## Deploy

`Dockerfile` builds the app and serves `dist/` from nginx on port 80 with `/health`:

```sh
docker build -t hospital-webapp .
docker run -p 8080:80 hospital-webapp
```

## For MedKit maintainers

Inside the MedKit repository this folder is a workspace. `medkit.json` lists the items it
uses; `npm run templates:sync` (repo root) copies them and their dependencies from the
registry sources, and CI fails when a copy drifts. Do not edit the synced files here; change
the registry item instead.
