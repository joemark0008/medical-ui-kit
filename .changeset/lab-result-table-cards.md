---
'@joemark0008/medkit': minor
---

New `LabResultTableCards`: the cards design of the lab result table for phones, patient
portals and side panels, on the same `LabResult` record as `LabResultTable`. A responsive grid
of cards (one column on phones, two from `sm`, three from `lg`), grouped under a `section` with
a heading per panel (panel name, "Collected <time>" via `formatDateTime` and `timeZone`,
specimen, lab) or one grid with `groupBy="none"`. Each card shows the test and code, a status
badge when not final (a cancelled card is muted and shows no flag), the value large with its
unit (`formatLabValue`) and the signed change (`formatLabDelta`), the record's flag as a word
in its tone (critical with an icon, a hidden "Critical result" description and a tinted card),
a decorative reference bar (normal band and value marker, `aria-hidden`) when the value and
both bounds are numeric, the reference text (`formatLabRange`) and the note. `selectedId` /
`onSelect` make the test name a button that covers the card; `renderActions` at the foot never
selects; `label`, `loading` / `loadingCards`, `emptyMessage`, `variant` (`default`, `plain`)
via `labResultTableCardsVariants` and `dense` (value and flag on one line, no bar or note). No
sorting: cards keep input order. Also exported: `LabResultTableCardsProps`,
`LabResultTableCardsVariant`, `ungroupedPanelCardsLabel`, `rangeBarGeometry`, `RangeBarGeometry`.
