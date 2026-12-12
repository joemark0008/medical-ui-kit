# @joemark0008/medkit

## 0.1.0

### Minor Changes

- [`2c61ae9`](https://github.com/joemark0008/medical-ui-kit/commit/2c61ae9e4a09bbf49e875d9d5baa3f898ba022b7) Thanks [@joemark0008](https://github.com/joemark0008)! - First release: `PatientBanner`, `PatientTable`, `VitalsCard`, the `medkit` helpers, and the
  compiled `styles.css` and `theme.css`.

- [`77dad25`](https://github.com/joemark0008/medical-ui-kit/commit/77dad256e2b6d1a59d241d083fe43f11e7d1973b) Thanks [@joemark0008](https://github.com/joemark0008)! - `VitalsCard` redesigned as a ruled observation chart: each reading shows a reference-range bar
  with the normal band and a marker in status colour, the reference text, a signed change from
  `previous`, and a sparkline from `history`. Critical readings get a tinted cell; the header
  summarises what is out of range. Exports `RangeBar`, `Sparkline`, `rangeDomain`,
  `rangePosition`, `formatRange`, `formatDelta` and `summarizeVitals`.
