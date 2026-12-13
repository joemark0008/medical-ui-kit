# Quickstart: verify theme presets

1. `cd apps/www && npx vitest run src/lib src/components/preset-card.test.tsx src/components/theme-toggle.test.tsx src/routes/docs` → green. The presets test is the gate: teal = tokens.css, all tokens both modes, no status tokens, AA contrast, hue distance.
2. `node scripts/build-presets.mjs --site apps/www/src/styles/presets.css --npm /tmp/themes` from the root → four files in `/tmp/themes`, `presets.css` has eight blocks.
3. `npm run registry:build -w apps/www` → `public/r/theme-navy.json` exists with `cssVars`.
4. `npm run build -w packages/react` (Node 22) → `dist/themes/navy.css` present.
5. Live site: `/docs/theming#presets` shows four cards; "Preview on this site" on Navy turns the site navy, the component preview and `/fullscreen/vitals-card` too; reload stays navy from first paint; header menu → Palette → Default restores teal. `/components/theme-navy` shows the card and the CSS source. Brand page swatches stay teal while Navy is previewed.
