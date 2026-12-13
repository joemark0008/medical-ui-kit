# Data layer

Every page imports from `@/api` and nothing else touches `src/data/`. The functions return the
MedKit record types (`Patient`, `Appointment`, `Task`, `LabResult`, ...) from `@/lib/medkit`.

To connect a real backend, keep the function names and signatures in `src/api/index.ts`,
replace the bodies with `fetch()` calls (or your client of choice) that return the same
record shapes, then delete `src/data/`. The pages and components do not change.
