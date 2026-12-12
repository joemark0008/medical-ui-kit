---
'@joemark0008/medkit': minor
---

`VitalsCard` redesigned as a ruled observation chart: each reading shows a reference-range bar
with the normal band and a marker in status colour, the reference text, a signed change from
`previous`, and a sparkline from `history`. Critical readings get a tinted cell; the header
summarises what is out of range. Exports `RangeBar`, `Sparkline`, `rangeDomain`,
`rangePosition`, `formatRange`, `formatDelta` and `summarizeVitals`.
