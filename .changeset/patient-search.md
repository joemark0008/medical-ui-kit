---
'@joemark0008/medkit': minor
---

New `PatientSearch`: a controlled patient lookup box for the registration desk, the chart
switcher and worklists, built on the shadcn `command` primitive (cmdk). The consumer owns the
`query` (`onQueryChange`, or uncontrolled from `defaultQuery`) and the `results`; the box never
filters (`shouldFilter` off) so a server search with MRN and phonetic matching stays in charge.
Each row shows the avatar, name, sex word and age, MRN in mono, date of birth and the record's
status word, with the matched stretch of the name or MRN wrapped in a `mark` (literal,
case-insensitive; `highlight={false}` turns it off). Arrow keys move through the rows, Enter or
a click calls `onSelect(patient)`; rows are keyed by the patient id so duplicate names stay
apart. States in words: "Type at least N characters" below `minLength` (2), loading placeholders
with a busy marker, `emptyMessage` ("No patients match"), "N more, refine your search" beyond
`maxResults` (8), and `recent` patients under a "Recent" heading while the query is empty.
`label` ("Search patients"), `placeholder` ("Search by name or MRN"), `now`, `renderResult`,
`variant` (`default`, `plain`, `inline` which shows the input alone until there is a query) via
`patientSearchVariants`, and `dense` one-line rows without the avatar. `PatientSearchResult`,
`patientSearchText` and `patientSearchSexLabel` exported. `medkit-utils` gains
`matchPatients(patients, query, { minLength })` (case-insensitive substring on name and MRN,
MRN prefix matches first, stable) and `MatchPatientsOptions`. The package now depends on
`cmdk`.
