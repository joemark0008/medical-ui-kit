---
'@joemark0008/medkit': minor
---

New `VitalsChart`: the trend of one vital over time on the shadcn `chart` primitive
(recharts). A 2px line with a point per reading, the reference range as a band, the critical
bounds as dashed lines, and flagged readings drawn in the status colour with the word (Low, High,
Critical high) in the tooltip, the header and a readings table that is always present for screen
readers (`showTable` makes it visible). Labels, units, ranges and digits come from
`vitalDefinitions` in `vitals-card` or your own props; a point can carry a `status` override.
`variant` (`default`, `plain`, `outline`) via `vitalsChartVariants`, `dense`, `timeZone`,
`actions`, `loading`; `assessPoints`, `valueDomain`, `describePoint` and `vitalStatusColor`
exported. The package now depends on `recharts`.
