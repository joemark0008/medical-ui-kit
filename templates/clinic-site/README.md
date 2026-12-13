# Clinic site starter

A public website for a family clinic, built with [MedKit](https://medical-ui-kit.joemarkgimeno.com)
on Vite, React 19, TanStack Router and Tailwind CSS 4. Home, services, doctors and profiles,
hours and locations, insurance, booking form, questions, health articles and contact, with a
light/dark theme. All content is fictional ("Sampaguita Family Clinic").

## Start

```sh
npm install
npm run dev        # http://localhost:5175
npm run build      # static output in dist/
npm test           # page tests (Vitest + Testing Library)
```

Copy this folder out of the MedKit repository to start your own project; it has no imports from
outside the folder.

## Where things are

| Path                | What                                                                                                                                                                                                                    |
| ------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/data/site.ts`  | Everything the site says: brand, navigation, locations, hours, services, doctors, insurers, testimonials, questions, articles. Edit this first.                                                                         |
| `src/api/site.ts`   | The data layer the pages read through. Swap its bodies for `fetch` calls to a CMS or API; keep the signatures. `submitAppointmentRequest` is where the booking form posts.                                              |
| `src/routes/`       | One file per page (TanStack file routes). `_site.tsx` is the layout with header and footer; `__root.tsx` applies the theme.                                                                                             |
| `src/components/`   | MedKit blocks (`site-header`, `clinic-hero`, `doctor-directory`, ...) and shadcn primitives under `ui/`. Yours to edit. `site-layout.tsx`, `section.tsx`, `not-found.tsx` and `theme-toggle.tsx` belong to the starter. |
| `src/lib/medkit.ts` | The record types and helpers the blocks share (`Location`, `Practitioner`, `OpeningHours`, ...).                                                                                                                        |
| `src/styles/`       | `app.css` (Tailwind entry), `tokens.css` (colours), `theme.css` (Tailwind registrations).                                                                                                                               |

## Connecting the booking form

`/book` renders `AppointmentRequestForm` and calls `submitAppointmentRequest(request)` in
`src/api/site.ts`. Replace the body with a request to your endpoint and throw on failure; the
form shows its sending, sent and failed states by itself. The address `/book?doctor=<id>` or
`?service=<id>` pre-fills the selects, which is how the doctor profile links in.

## Adding more MedKit items

`components.json` already registers the `@medkit` registry, so:

```sh
npx shadcn@latest add @medkit/<item>
```

puts the item in `src/components/` with the primitives it needs. The catalog is at
https://medical-ui-kit.joemarkgimeno.com/components (or `/llms.txt` for an AI agent).

Maintainers of the MedKit repository refresh the copied items from the registry sources with
`npm run templates:sync` at the repository root; `medkit.json` lists which items this starter
takes. Do not edit the synced files inside the repository: edit the registry.

## Theme

`src/lib/theme.ts` stores light / dark / system in `localStorage` and `index.html` applies it
before the first paint. To change colours, edit `src/styles/tokens.css` or paste the CSS from
the [theme customizer](https://medical-ui-kit.joemarkgimeno.com/docs/customizer).

## Deploy

`Dockerfile` builds the site and serves `dist/` from nginx with a `/health` endpoint:

```sh
docker build -t clinic-site .
docker run -p 8080:80 clinic-site
```

Any static host works too: upload `dist/` and route every path to `index.html`.

## Notes

- The site is a single-page app: search engines that run JavaScript index it, and each page
  sets its own title. Prerendering (a static HTML file per route) can be added later if you
  need it.
- Internal links inside the MedKit blocks are plain anchors; `SiteLayout` turns clicks on them
  into client-side navigations, so pages change without a reload.
