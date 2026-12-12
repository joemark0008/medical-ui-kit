# Contributing to MedKit

Thanks for helping. Issues and pull requests are welcome.

## Ground rules

- **Fictional data only.** Never commit anything that looks like real patient data.
- **shadcn first.** Build on the primitives in `apps/www/src/components/ui/`. Add missing ones
  with `npx shadcn@4.24.1 add <name>`; don't hand-write copies.
- **Ship what you add.** A new item needs: the source under `apps/www/registry/medkit/<item>/`,
  tests next to it, an entry in `apps/www/registry.json`, and a docs page (manifest entry in
  `apps/www/src/docs/registry.tsx` plus a demo in `apps/www/src/demos/`).
- **Accessible by default.** Landmarks, labels, keyboard support and visible focus; colour is
  never the only signal for clinical status.
- **Theme tokens only.** No palette classes, hex or `oklch()` inside components; status colours
  come from the `medkit-theme` tokens.

## Workflow

1. Open an issue describing the component or change (a short spec: purpose, props, states).
2. Fork, branch, implement with tests.
3. Run `npm run lint`, `npm run format:check`, `npm run typecheck`, `npm test`,
   `npm run build`.
4. Open a PR; CI must be green.

## Changes to the npm package

`packages/react` bundles the registry sources, so adding an item means adding one export line
to `packages/react/src/index.ts` and running `npx changeset` to describe the release note.

## Code style

Prettier and ESLint are configured at the root (`npm run format`, `npm run lint`). TypeScript is
strict; `any` needs an inline justification.
