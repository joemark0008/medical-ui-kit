# @joemark0008/medkit

## 0.3.0

### Minor Changes

- [#3](https://github.com/joemark0008/medical-ui-kit/pull/3) [`06c4d0d`](https://github.com/joemark0008/medical-ui-kit/commit/06c4d0d625276df8d6d075cc70010cce7e1b4db4) Thanks [@joemark0008](https://github.com/joemark0008)! - `PatientTable` gains a `variant` prop (`default`, `plain`, `striped`, `grid`) and a `dense`
  boolean. The classes are exported as `patientTableVariants`; the root carries `data-variant`
  and `data-dense`. Columns and behaviour are the same in every look.

## 0.2.0

### Minor Changes

- [`96a4cbe`](https://github.com/joemark0008/medical-ui-kit/commit/96a4cbe7b05d0b6892bcc224d277381510fa8f58) Thanks [@joemark0008](https://github.com/joemark0008)! - New `AllergyList`: a patient's allergies and intolerances sorted by severity, with
  life-threatening and severe entries made prominent in words and colour, explicit "no known
  allergies" and "not assessed" states, a dense banner mode, `max` with "Show N more", and
  `onSelect`. Also exports `AllergyItem`, `sortAllergies`, `summarizeAllergies` and the
  vocabulary tables.

## 0.1.0

### Minor Changes

- [`2c61ae9`](https://github.com/joemark0008/medical-ui-kit/commit/2c61ae9e4a09bbf49e875d9d5baa3f898ba022b7) Thanks [@joemark0008](https://github.com/joemark0008)! - First release: `PatientBanner`, `PatientTable`, `VitalsCard`, the `medkit` helpers, and the
  compiled `styles.css` and `theme.css`.

- [`77dad25`](https://github.com/joemark0008/medical-ui-kit/commit/77dad256e2b6d1a59d241d083fe43f11e7d1973b) Thanks [@joemark0008](https://github.com/joemark0008)! - `VitalsCard` redesigned as a ruled observation chart: each reading shows a reference-range bar
  with the normal band and a marker in status colour, the reference text, a signed change from
  `previous`, and a sparkline from `history`. Critical readings get a tinted cell; the header
  summarises what is out of range. Exports `RangeBar`, `Sparkline`, `rangeDomain`,
  `rangePosition`, `formatRange`, `formatDelta` and `summarizeVitals`.
