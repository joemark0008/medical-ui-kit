# Implementation Plan: Starter templates

Foundation (done first, one commit): `scripts/sync-templates.mjs`, `templates/*` workspace, the
skeleton (package.json, tsconfig, vite.config, components.json with the @medkit registry,
index.html with the pre-paint theme script, `src/lib/theme.ts` + `theme-toggle`, root route,
smoke test, Dockerfile + nginx.conf), root lint/format/ignore rules, CI sync check.

Per template (parallel forks): `medkit.json` items → `npm run templates:sync <name>`; routes
under `src/routes/`; `src/data/` + `src/api/`; shell/layout component; README; tests.
Conventions: records only from `@/lib/medkit`; pages compose synced components only (no
registry edits from a template; if an item lacks something, note it in the report);
`@/components/<item>` imports; no new npm dependencies (lockfile is shared).
