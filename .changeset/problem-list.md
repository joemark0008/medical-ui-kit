---
'@joemark0008/medkit': minor
---

New `ProblemList`: a patient's conditions and diagnoses grouped by status (active, chronic,
inactive, resolved) with a count per group; each row shows the name, the code verbatim with its
system ("ICD-10 E11.9"), the onset (date with "N ago", or free text) and the severity in words
("Severe" in the abnormal tone), then recorded-by and note. Explicit "No active problems" (with
recorded line) and "Problems not assessed" states. `variant` (`default`, `plain`, `striped`)
via `problemListVariants`, `dense`, `groupBy`, `max` with "Show N more", `onSelect`, `loading`,
`now`; `ProblemItem`, `problemCode` and `formatProblemOnset` exported. `medkit-utils` gains the
`Problem` record, `ProblemStatus`, `ProblemSeverity`, `problemStatusLabel`,
`problemStatusOrder`, `problemSeverityLabel`, `problemOnsetDate` and `sortProblems`.
