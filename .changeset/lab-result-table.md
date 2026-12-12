---
'@joemark0008/medkit': minor
---

New `LabResultTable`: laboratory results in a table grouped by panel, each panel headed by its
name, collected time, specimen and lab; each row shows the test and code, the value with unit
(numbers right aligned in tabular numerals, strings verbatim), the reference text, the record's
flag as a word ("Low"/"High"/"Abnormal" in the abnormal tone, "Critical low"/"Critical high" in
the critical tone with an icon and a spoken "Critical result"), the status word when not final,
the note and the signed change from the previous result. Sorting on Test, Value and Collected
inside each panel, selectable rows (click, Enter, Space), `variant` (`default`, `plain`,
`striped`, `grid`) via `labResultTableVariants`, `dense`, `groupBy`, `caption`, `loading`,
`emptyMessage`, `timeZone`; `sortLabResults` and `ungroupedPanelLabel` exported. The table
never computes a flag. `medkit-utils` gains the `LabResult` record, `LabRange`, `LabPanel`,
`LabFlag`, `LabFlagStatus`, `labFlagLabel`, `labFlagStatus`, `LabResultStatus`,
`labResultStatusLabel`, `formatLabRange`, `formatLabValue`, `formatLabDelta`,
`groupLabResults` and the opt-in `flagLabResult(value, range)` helper.
