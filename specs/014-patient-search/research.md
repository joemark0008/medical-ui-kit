# Research: Patient Search

## cmdk with `shouldFilter={false}`

- **Decision**: the `Command` root gets `shouldFilter={false}` and the item renders exactly the
  rows the consumer passes; `CommandEmpty` is rendered only when a long-enough query has no
  results, so cmdk's own "no items" logic never fights the hint or loading states.
- **Rationale**: the request fixes that the consumer owns matching (server search with MRN and
  phonetic rules). cmdk's filter would re-rank and hide rows the server returned.
- **Alternatives**: cmdk filtering with a pass-through `filter` (rejected: still sorts).

## Item identity

- **Decision**: `CommandItem value={patient.id ?? patient.mrn}`, `onSelect` closes over the
  patient object rather than mapping the value back.
- **Rationale**: cmdk infers values from text when none is given, so two "Juan Dela Cruz" rows
  would collide; closing over the patient avoids any value normalisation by cmdk.

## jsdom stubs for cmdk

- **Decision**: the item's test file stubs `ResizeObserver` and `Element.prototype.scrollIntoView`
  before rendering.
- **Rationale**: cmdk's list measures itself with `ResizeObserver` and scrolls the active row
  into view; jsdom implements neither. Keeping the stubs next to the only test that needs them
  avoids a global setup change.

## Inline variant and behaviour parity

- **Decision**: `inline` hides the list container until the trimmed query is non-empty or
  `loading` is set; it never shows the "Recent" group. Everything inside the list (rows, states,
  keyboard handling) is identical to the other variants, and the shared tests run every state
  through each variant with a query present.
- **Rationale**: the request defines `inline` as "input only visible until there is a query"
  for page headers; a permanently dropped "Recent" list under a header input would cover page
  content. This is the only behavioural difference and it is documented in the props table.
- **Alternatives**: a separate `patient-search-inline` design (rejected: same structure and
  rows, only visibility differs); a `showRecent` prop (rejected: one more prop for the same
  effect).

## Highlighting

- **Decision**: literal, case-insensitive `indexOf` of the trimmed query on the name and the
  MRN; the first occurrence is wrapped in `<mark>`.
- **Rationale**: user input must never become a regular expression; `<mark>` is the semantic
  element for a search hit and does not change the accessible name.

## `matchPatients` ordering

- **Decision**: MRN prefix matches first, then name or MRN substring matches, each bucket in
  input order; the default `minLength` is 2 like the item.
- **Rationale**: typing a record number should put the exact record on top; the rest stays
  stable so a sorted directory stays sorted.
