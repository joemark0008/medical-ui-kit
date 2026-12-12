# Research: Theme presets

## Single source for preset values

- **Decision**: `registry.json` `cssVars` of each `theme-*` item. Everything else is generated
  by `scripts/build-presets.mjs` at build time (docs `presets.css`, npm `dist/themes/*.css`),
  never hand-copied; generated files are git-ignored like `public/r`.
- **Rationale**: the registry item is what consumers install, so it must be the truth; the
  constitution already requires the site mirror to change with it, and generation makes the
  mirror unable to drift. The generator is ~40 lines with no dependencies.
- **Alternatives**: hand-written CSS in both places with a comparison test (drift caught, not
  prevented); runtime `<style>` injection from JSON (flashes the default palette before the
  bundle loads).

## Warm preset accent

- **Decision**: warm neutrals (sand canvas, cream cards, brown-grey ink) with a plum primary.
- **Rationale**: red, amber and green are the status vocabulary; a terracotta or clay primary
  sits within 15° of the abnormal amber and would read as a status. The distinctness test
  encodes this with a 25° floor: the house teal is 26° from the normal green (told apart by
  lightness and saturation), so 25° is the floor new presets must respect; terracotta would
  be ~15° from amber.

## Preset preference

- **Decision**: second localStorage key `medkit-preset`, same store, applied as
  `data-preset` on `<html>`; the inline script sets it before first paint; iframes follow via
  the existing `storage` listener.
- **Alternatives**: one JSON key for both (breaks the plain inline script and existing stored
  values); URL param (not persistent).

## Node type stripping for the build script

- **Decision**: the script imports `apps/www/src/lib/preset-css.ts` directly; Node 22.24
  (host, container, CI `node-version: 22`) strips types without a flag. The file has no
  imports and no TS-only runtime syntax (no enums, no parameter properties).
- **Alternatives**: duplicate the generator in JS (drift); build it with tsdown first (extra
  step for a 40-line function).
