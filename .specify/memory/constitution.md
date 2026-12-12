# medkit Constitution

## Core Principles

### I. You own the code

Components are distributed as a shadcn registry: `shadcn add @medkit/<item>` copies the source
into the consumer's project. Every shipped file MUST be readable, self-contained and editable by
someone who did not write it: small, explicit props, no hidden runtime, no dependency on this
repository after install. Breaking changes are acceptable because consumers pin by copy, but
MUST be noted in the changelog.

### II. Build on shadcn, never beside it

Every item composes shadcn/ui primitives (`registryDependencies`) and Tailwind CSS 4 theme
tokens. Re-implementing a primitive shadcn already provides is prohibited. Styling uses theme
tokens only (`bg-card`, `text-muted-foreground`, `text-medkit-critical`); palette classes, hex and
`oklch()` inside components are prohibited. Clinical status colours come from the
`medkit-theme` item and MUST be paired with a non-colour cue (text, icon, pattern).

### III. Accessible by default

Each component ships with correct landmarks and roles, labelled controls, keyboard support and
visible focus. Tests assert through accessible queries (`getByRole`, `getByLabelText`); a
component whose tests need `container.querySelector` to find its parts is not finished.

### IV. Clinical honesty

MedKit is presentation only. Reference ranges, flags and labels are defaults the consumer must
validate; no item makes or implies a clinical decision. Demo and test data MUST be fictional.
Real or realistic-looking patient data in the repository is a release blocker.

### V. Simplicity over speculation

One folder per item, tests next to it, a docs page, nothing else. No abstraction with a single
implementation; no shared base component until a third item needs the same thing. YAGNI governs.

## Technology Stack

- **Registry**: shadcn CLI pinned to the version in `.mcp.json` (`shadcn build` writes
  `apps/www/public/r/*.json`). Namespace `@medkit`, served from
  `https://medical-ui-kit.joemarkgimeno.com/r/{name}.json`.
- **Components**: React 19, TypeScript strict, Tailwind CSS 4, shadcn/ui (new-york style, lucide
  icons, `radix-ui`). `cn` from `@/lib/utils`.
- **Docs site** (`apps/www/src`): Vite 8, TanStack Router (file-based routes under
  `src/routes/`, generated tree, never hand-written), Tailwind 4. It consumes the registry
  sources directly through the `@registry` alias and `src/lib/medkit.ts` re-exports.
- **Tests**: Vitest with React Testing Library and jsdom, colocated `*.test.ts[x]`.
- **Lint/format**: ESLint 10 flat config and Prettier at the root.
- **Node 22**; on the deployment host npm runs inside `node:22-alpine`.

## Registry rules

- `apps/www/registry.json` is the single manifest. Each item declares `name`, `type`, `title`,
  `description`, `files`, `registryDependencies` (shadcn primitives by bare name, MedKit items as
  `@medkit/<name>`) and `categories`.
- File placement follows the CLI's defaults: `registry:component` files land in the consumer's
  `components/`, `registry:lib` files in `lib/`. Imports inside items therefore use
  `@/components/ui/*`, `@/lib/utils`, `@/lib/medkit` and `@/components/<other-item>` only.
  Importing anything from `apps/www/src/` is prohibited and fenced by ESLint.
- Shared helpers go in the `medkit-utils` lib item (`registry/medkit/lib/medkit.ts`), which
  items depend on rather than duplicating code.
- Every item that needs more than one look exposes it as a `variant` prop backed by a `cva`
  map exported as `<item>Variants` (shadcn's `buttonVariants` pattern), with `default` as the
  house look and `data-variant` on the root. A variant changes surfaces, rules and spacing
  only: structure, copy, semantics and behaviour are identical across variants and share the
  same tests. Density is a separate boolean `dense`, never a variant. Reference:
  `patient-table`; details in the `ui-design` skill.
- A second **design** of a component (a different arrangement, sub-parts or interactions for
  the same data) is its own item named `<component>-<design>` (e.g. `patient-table-cards`),
  never a variant value and never a second file inside the base item. Designs share their
  record types through the `medkit-utils` lib item (`Patient`, ...), declare `designOf` in
  the docs manifest so the docs group them, and each carries its own `variant`/`dense`.
  Use a `layout` prop inside one item only while the two arrangements still share most of
  the code.
- Theme tokens are declared once in `medkit-theme` (registry.json `cssVars`) and mirrored in
  `src/styles/app.css` for the docs site; both MUST change together.
- Every item ships with: source, tests, a `registry.json` entry, a manifest entry in
  `src/docs/registry.tsx` (description, dependencies, usage, props), a demo in `src/demos/`,
  an export in `packages/react/src/index.ts` and a changeset.

## Code Quality Constraints

- Tests are mandatory for every item and every behaviour change.
- `tsc --noEmit`, ESLint and Prettier MUST pass in CI; `any` needs an inline justification.
- `npm run build` MUST succeed and produce `public/r/<item>.json` for every manifest item.
- The production image (`apps/www/Dockerfile`) MUST build; deployment is host-agnostic. When the
  project deploys to the infrastructure in the repository root's parent `CLAUDE.md` (Coolify,
  subdomain routing), those rules apply unchanged.

## Development Workflow & Review Gates

- New items and cross-cutting changes go through Spec Kit (`/speckit-specify` →
  `/speckit-plan` → `/speckit-tasks` → `/speckit-implement`); artifacts live in
  `specs/<NNN-feature>/`. Bug fixes, dependency bumps and docs-only changes MAY skip it.
- The plan for a new item names: its purpose and the clinical screen it serves, props and
  states, the shadcn primitives it builds on, accessibility behaviour, and the demo.
- Review checklist, every PR:
  1. Source is readable standalone after `shadcn add` (I).
  2. Only shadcn primitives and theme tokens; status has a non-colour cue (II).
  3. Accessible queries in tests; keyboard and focus verified (III).
  4. Fictional data; no clinical claims in copy (IV).
  5. No speculative abstraction (V).
  6. Manifest, docs entry, demo and tests all present; registry builds.

## Governance

This constitution supersedes other conventions in this repository. Amendments are made by PR
that updates this file, states the rationale and bumps the version below. Reviews verify
compliance; deviations are recorded in the plan's Complexity Tracking table.

**Version**: 1.2.0 | **Ratified**: 2026-12-12 | **Last Amended**: 2026-12-12
