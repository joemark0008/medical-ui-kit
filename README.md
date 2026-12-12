# MedKit

Medical UI components for React, built on [shadcn/ui](https://ui.shadcn.com) and installed the
same way: the source is copied into your project, so you own it and can change it.

> Status: early. `patient-banner`, `patient-table` and `vitals-card` are live; see the
> [roadmap](#roadmap). Contributions welcome.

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

Docs and live demos: https://medical-ui-kit.joemarkgimeno.com

## Components

| Item             | Type      | Description                                                        |
| ---------------- | --------- | ------------------------------------------------------------------ |
| `medkit-theme`   | theme     | Clinical status colours: `medkit-normal`, `-abnormal`, `-critical` |
| `medkit-utils`   | lib       | Age, date and initials helpers                                     |
| `patient-banner` | component | Patient identity header with MRN, DOB/age and allergy badges       |
| `patient-table`  | component | Sortable patient list with selection and an actions column         |
| `vitals-card`    | component | Vital-sign tiles with Normal/Low/High/Critical assessment          |

## Roadmap

- Patient: `patient-card`, `patient-search`
- Clinical data: `allergy-list`, `medication-card`, `problem-list`,
  `lab-result-table`
- Workflow: `appointment-card`, `triage-badge`, `encounter-timeline`
- Later: an npm package (`@medkit/react`) built from the same sources, vitals charts, clinical
  forms.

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
```

Rules for contributors are in [CONTRIBUTING.md](CONTRIBUTING.md) and
[`.specify/memory/constitution.md`](.specify/memory/constitution.md).

## Deploy

- `docker-compose.yml`: live dev server with hot reload (what the public site runs today).
- `apps/www/Dockerfile`: static production image (nginx) serving the site and `/r/*.json`.

## Disclaimer

MedKit is a user-interface library. It is not a medical device and makes no clinical
decisions; reference ranges and labels are presentation defaults that you must validate for your
setting. All demo data is fictional.

## License

[MIT](LICENSE)
