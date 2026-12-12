# medkit (folder `medical-ui-kit`)

Open-source medical UI components for React, built on shadcn/ui and distributed as a **shadcn
registry** under the `@medkit` namespace. Read `.specify/memory/constitution.md` before writing
code: it fixes the stack, the registry rules and the review gates. The root `../CLAUDE.md` fixes
deployment on this server (Coolify, subdomain `medical-ui-kit.joemarkgimeno.com`).

- One workspace, `apps/www`: the Vite docs site **and** the registry source.
  - `apps/www/registry/medkit/<item>/` holds the shipped files; `apps/www/registry.json` lists the
    items; `npm run registry:build` (pinned `shadcn build`) writes `apps/www/public/r/*.json`
    (git-ignored, rebuilt by `predev`/`prebuild`).
  - `apps/www/src/` is the docs site only. Demos live in `src/demos/`, the component manifest in
    `src/docs/registry.tsx`. Nothing under `src/` may be imported by a registry item (ESLint fence).
  - Stock shadcn primitives the registry depends on live in `src/components/ui/`; add them with
    the `shadcn` MCP server (`.mcp.json`) or `npx shadcn@4.23.0 add <name>` in `apps/www`. Never
    hand-write imitations. Keep the MCP and CLI versions identical.
- Every registry item ships with tests next to it (`*.test.ts[x]`, Vitest + Testing Library),
  a `registry.json` entry, and a docs page (manifest entry + demo).
- Demo data is fictional. No real patient data, ever, anywhere in the repo.
- Node is **not** installed on the host: run npm inside `node:22-alpine`
  (`docker run --rm -v "$PWD":/app -w /app node:22-alpine npm <cmd>`), or in the live dev
  container once deployed.
- New components and features go through Spec Kit (`/speckit-specify` → `/speckit-plan` →
  `/speckit-tasks` → `/speckit-implement`); artifacts live in `specs/`.
