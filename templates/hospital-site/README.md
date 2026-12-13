# Hospital website starter

A public website for a hospital, built with [MedKit](https://medical-ui-kit.joemarkgimeno.com)
on Vite, React 19, TanStack Router and Tailwind CSS 4. Fictional content for "San Lorenzo
General Hospital": a main campus, two satellite centers, departments, a doctor directory,
patient and visitor information, an emergency page, an appointment request form and news.

## Start

```sh
npm install
npm run dev
```

Open the address Vite prints. `npm run build` writes a static site to `dist/`; `npm test` runs
the route tests; `npm run typecheck` checks the types.

## Folders

| Path                 | What it is                                                                                                                                                                                                                                |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `src/data/site.ts`   | All content: brand, navigation, locations and hours, services, doctors, insurers, FAQ, news, visitor information. Replace this with yours.                                                                                                |
| `src/api/site.ts`    | The data layer the pages read through (async functions with a small delay). Point these at your CMS or API and the pages stay the same.                                                                                                   |
| `src/routes/`        | One file per page (TanStack Router file routes). `_site.tsx` is the layout with the emergency strip, header and footer.                                                                                                                   |
| `src/components/`    | MedKit items copied from the registry (`site-header.tsx`, `doctor-directory.tsx`, ...) and the few page helpers of this starter (`page-header.tsx`, `section.tsx`, `emergency-banner.tsx`, `prose.tsx`, `not-found.tsx`, `use-async.ts`). |
| `src/components/ui/` | shadcn/ui primitives.                                                                                                                                                                                                                     |
| `src/lib/medkit.ts`  | The record types and helpers the items share (`Location`, `Practitioner`, `OpeningHours`, ...).                                                                                                                                           |
| `src/styles/`        | `app.css` (entry), `tokens.css` (colours, light and dark) and `theme.css` (Tailwind registrations).                                                                                                                                       |

## Pages

`/` home · `/departments` and `/departments/<slug>` · `/doctors` and `/doctors/<id>` ·
`/patients-visitors` · `/insurance` · `/faq` · `/locations` · `/emergency` · `/appointments` ·
`/news` and `/news/<slug>` · `/contact`. Unknown paths show a 404 inside the layout.

## Make it yours

- **Content**: edit `src/data/site.ts`. Every phone number, address, doctor and review there is
  invented. Keep the shapes (they are the MedKit records) and the pages adapt.
- **Appointment form**: `submitAppointmentRequest` in `src/api/site.ts` only logs the request.
  Replace its body with a request to your booking system; the form shows "sent" when the
  promise resolves and an error message when it rejects.
- **Links**: MedKit blocks render plain `<a href>` from the records. `useInternalLinks` in
  `src/lib/links.ts` routes clicks on internal links through the router, so no full reloads.
- **Theme**: `src/styles/tokens.css` holds the palette for light and dark. Pick a preset or
  design your own on the [customizer](https://medical-ui-kit.joemarkgimeno.com/docs/customizer)
  and paste the CSS it gives you. The header has a light/dark/system toggle.
- **More components**: the `@medkit` registry is already in `components.json`, so
  `npx shadcn@latest add @medkit/<item>` adds any other item next to the ones here.

## Deploy

The site is static. `docker build -t hospital-site .` builds an nginx image that serves `dist/`
with a fallback to `index.html` for client-side routes; any static host works the same way
(configure the fallback). It is a single-page app: search engines that do not run JavaScript
see only the shell. Add prerendering if you need every page indexed.

## For MedKit maintainers

This folder lives in the MedKit monorepo. The component files under `src/components/` (except
the starter's own helpers), `src/components/ui/`, `src/lib/medkit.ts`, `src/lib/utils.ts`,
`src/styles/tokens.css` and `src/styles/theme.css` are copied from the registry by
`npm run templates:sync` at the repository root; `medkit.json` lists the items. CI fails when a
copy differs. Edit the registry, not the copies.
