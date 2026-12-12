# Research: Patient Card

## Alerts tone without a warning token

- **Decision**: alerts use the `medkit-abnormal` (amber) tone with a `TriangleAlert` icon;
  precautions use the same tone with a `Biohazard` icon; code status other than full code uses
  `medkit-critical`.
- **Rationale**: the theme has three status tokens (normal, abnormal, critical). Adding a
  fourth "warning" token would change `medkit-theme` and `app.css` for one consumer, against
  principle V. Every flag already names its kind in text, so two flag kinds sharing a colour
  is not ambiguous.
- **Alternatives**: a new `medkit-warning` token (rejected: theme churn for one use); neutral
  `secondary` badges for alerts (rejected: alerts would not read as attention-worthy).

## Patient type: extend the shared `Patient` record

- **Decision**: `PatientCardPatient extends Patient` from `@/lib/medkit` (`medkit-utils`),
  adding only the flags and facts.
- **Rationale**: rule 11 of the `ui-design` skill moved the patient record into
  `medkit-utils` so every patient item takes the same object; the card follows it.
- **Alternatives**: a local copy of the type (rejected: the record now lives in the lib).

## Interactive root element

- **Decision**: `section` with `role="button"` and keyboard handling when `onSelect` is set,
  rather than wrapping the card in a `<button>`.
- **Rationale**: a `<button>` cannot contain the `actions` slot's buttons (invalid nesting) or
  block-level `dl` content. `patient-table` already uses the same role-on-row pattern.
- **Alternatives**: a `<button>` overlay covering the card (rejected: hides the actions from
  pointer events and complicates focus order).

## Allergy summary

- **Decision**: show up to `maxAllergies` (default 3) names and "+N", with the full list in
  `title` and hidden text; an empty list reads "No known allergies"; omitted → no flag.
- **Rationale**: matches `patient-banner`'s three-way handling of `allergies` and keeps the
  card short in lists. The full list with severities is `allergy-list`.
