# Contributing to MedKit

Thanks for helping. Issues and pull requests are welcome.

## Branches

- **`staging`** is where all work lands. Branch from `staging` and open your pull request
  **against `staging`**. CI runs on every pull request and every push to `staging`.
- **`main`** is the release branch. Don't open pull requests against it: the maintainer merges
  `staging` into `main`, and every push to `main` runs the `Release` workflow (npm).

## Ground rules

- **Fictional data only.** Never commit anything that looks like real patient data.
- **shadcn first.** Build on the primitives in `apps/www/src/components/ui/`. Add missing ones
  with `npx shadcn@4.24.1 add <name>` in `apps/www`; don't hand-write copies.
- **Ship what you add.** A new item needs: the source under `apps/www/registry/medkit/<item>/`,
  tests next to it (`*.test.tsx`, Vitest + Testing Library), an entry in
  `apps/www/registry.json`, a docs page (manifest entry in `apps/www/src/docs/registry.tsx` plus
  a demo in `apps/www/src/demos/`), an npm export and a changeset (see below).
- **Looks and designs.** Every item takes a `variant` prop from an exported `cva` map named
  `<item>Variants` (`default` is the house look, `data-variant` on the root) and a `dense`
  boolean. Variants never change structure or behaviour. A different arrangement of the same
  data is its own item named `<component>-<design>` (e.g. `patient-table-cards`), built on the
  shared record type from `medkit-utils`, with `designOf` set in `src/docs/registry.tsx`.
- **Registry items stand alone.** Nothing under `apps/www/src/` may be imported by a registry
  item (ESLint enforces it).
- **Accessible by default.** Landmarks, labels, keyboard support and visible focus; colour is
  never the only signal for clinical status.
- **Theme tokens only.** No palette classes, hex or `oklch()` inside components; status colours
  come from the `medkit-theme` tokens.

## Workflow

1. Open an issue describing the component or change: purpose, props, states.
2. New components and features go through Spec Kit (`/speckit-specify` → `/speckit-plan` →
   `/speckit-tasks` → `/speckit-implement`); the artifacts live in `specs/NNN-<feature>/`. Small
   fixes don't need a spec.
3. Branch from `staging` and implement with tests.
4. If you changed a registry item that a starter uses, run `npm run templates:sync` and commit
   the updated copies under `templates/` in the same change. CI's first step,
   `npm run templates:check`, fails when they drift.
5. Run `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm test`,
   `npm run build`. Node 22 is required.
6. Open a pull request against `staging`; CI must be green.

## Changes to the npm package

`packages/react` (`@joemark0008/medkit`) bundles the registry sources, so adding an item means
adding one export line to `packages/react/src/index.ts` and running `npx changeset` to describe
the release note. Build it with `npm run build -w packages/react`. Never publish by hand:
releases are published from `main` by the `Release` workflow through npm trusted publishing.

## Code style

Prettier and ESLint are configured at the root (`npm run format`, `npm run lint`). TypeScript is
strict; `any` needs an inline justification.
