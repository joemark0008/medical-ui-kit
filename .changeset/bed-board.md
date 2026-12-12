---
'@joemark0008/medkit': minor
---

New `BedBoard`: a unit's beds as a grid grouped by bay. Each tile shows the bed label, the
status as an icon and a word (occupied, empty, cleaning, blocked, reserved), the patient with
sex and age, a dense `TriageBadge`, the length of stay and flags; the header counts beds per
status. `variant` (`default`, `plain`, `outline`) via `bedBoardVariants`, `dense`, `bays` order,
`now`, `onSelect` tiles, `loading` and an empty state; `BedTile` and `summarizeBedsLine`
exported. `medkit-utils` gains the `Bed` record, `BedStatus`, `bedStatuses`, `bedStatusLabel`,
`bedStatusOf`, `groupBeds`, `summarizeBeds` and `formatLengthOfStay`.
