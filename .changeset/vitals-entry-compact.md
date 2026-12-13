---
'@joemark0008/medkit': minor
---

vitals-entry-compact: compact one-row design of the vitals entry form for a bedside or a flowsheet. The same props, values, definitions, validation and onSubmit as vitals-entry: every vital as a small labelled input in one wrapping row with its unit as a suffix and its usual range on hover (and as the input's description), values outside the usual range flagged inline in words ("High", "Critical low") without blocking, one Save button, the same saving, recorded and failed states. Default/plain/muted looks and dense. vitals-entry now also exports `initialValues`, `parseNumber` and `vitalsEntryBloodPressureKeys`.
