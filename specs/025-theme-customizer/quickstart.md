# Quickstart: verify the customizer

1. `cd apps/www && npx vitest run src/lib/color.test.ts src/lib/customizer.test.ts src/lib/theme.test.ts src/components/theme-toggle.test.tsx src/routes/docs` → green.
2. Live: `/docs/customizer?preset=navy&primary=1e40af&radius=round&sans=system` opens with those controls; change the hex to `7e22ce`: preview buttons turn plum and the snippet shows `--primary: #7e22ce`. Apply to this site → header shows Custom; `/components/vitals-card` and its preview are plum; reload stays plum; Reset returns to navy.
3. `npm run typecheck && npx eslint src && npx prettier --check src`.
