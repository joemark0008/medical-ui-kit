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
    the `shadcn` MCP server (`.mcp.json`) or `npx shadcn@4.24.1 add <name>` in `apps/www`. Never
    hand-write imitations. Keep the MCP and CLI versions identical.
- Skills: `ui-design` (house rules for registry items) and the official `shadcn` skill
  (component rules, CLI, registry authoring), installed with `npx skills add shadcn/ui` and
  tracked in `skills-lock.json` (`npx skills install` restores, `npx skills update` upgrades;
  don't edit the copied files). Where the `shadcn` skill says `npx shadcn@latest`, run the
  pinned `npx shadcn@4.24.1` instead; its `info --json` preamble needs Node, so on this host run
  it inside the container.
- `packages/react` (`@joemark0008/medkit`) bundles the same registry sources for npm with tsdown and
  the Tailwind CLI (`npm run build -w packages/react`). A new item needs an export line in
  `packages/react/src/index.ts` and a changeset (`npx changeset`). Publishing runs in the
  `Release` GitHub workflow via npm trusted publishing; never publish from this server.
- Every registry item ships with tests next to it (`*.test.ts[x]`, Vitest + Testing Library),
  a `registry.json` entry, and a docs page (manifest entry + demo).
- Every item that can look more than one way takes a `variant` prop from an exported `cva` map
  (`<item>Variants`, `default` = house look, `data-variant` on the root) plus a `dense` boolean
  for density; variants never change structure or behaviour. See `patient-table` and the
  `ui-design` skill, rule 10.
- A different design of a component (other arrangement or interactions, same data) is its own
  item named `<component>-<design>` (e.g. `patient-table-cards`) on the shared record type from
  `medkit-utils`, with `designOf` in `src/docs/registry.tsx`. Skill rule 11.
- Demo data is fictional. No real patient data, ever, anywhere in the repo.
- Node on the host comes from nvm (`. ~/.nvm/nvm.sh && nvm use 22`); the apt `/usr/bin/node`
  is 18 and too old for tsdown. Without sourcing nvm, run npm inside `node:22-alpine`
  (`docker run --rm -v "$PWD":/app -w /app node:22-alpine npm <cmd>`) or in the live dev
  container.
- New components and features go through Spec Kit (`/speckit-specify` → `/speckit-plan` →
  `/speckit-tasks` → `/speckit-implement`); artifacts live in `specs/`.
