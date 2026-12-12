---
'@joemark0008/medkit': minor
---

New `PatientTableCards`: the cards design of the patient table, a responsive grid of patient
cards with selection, actions, `variant` (`default`, `plain`) and `dense`. The patient record is
now shared: `Patient`, `PatientSex`, `PatientStatus` and `patientStatusLabel` live in
`medkit-utils` (`@/lib/medkit`); `PatientBannerPatient` and `PatientTablePatient` are built on
it. Breaking: `PatientSex` is no longer exported from `patient-banner`; import it from
`@/lib/medkit` (or from the package root, unchanged).
