# Research: Lab Result Table (cards design)

## Range bar without critical limits

- **Decision**: draw the bar only when the value is a number and the range has numeric
  `low` and `high` with `low < high`; the drawn span is the normal band padded by half its
  width on each side; the marker is clamped to the ends. Decorative (`aria-hidden`).
- **Rationale**: `vitals-card` pads single-bounded ranges using critical limits or a
  percentage guess; `LabRange` carries no critical limits and lab scales vary by orders of
  magnitude, so a one-sided guess would place the marker arbitrarily. Both bounds give a
  defensible span. The value, flag word and range text sit next to the bar, so a labelled
  image would repeat them.
- **Alternatives**: `role="img"` with a label (rejected: duplicate speech); reuse
  `vitals-card`'s `RangeBar` (rejected: a registry item may not import another item's
  internals unless it depends on it, and `VitalRange` is a different shape).

## Grid breakpoints

- **Decision**: `sm:grid-cols-2 lg:grid-cols-3`, matching `patient-table-cards`.
- **Rationale**: the spec says "2 on md"; `sm` (640 px) already fits two cards and keeps the
  two cards designs consistent. The docs preview's Mobile viewport (375 px) shows one column.
- **Alternatives**: `md:grid-cols-2` (rejected for consistency with the precedent).

## Sections per panel

- **Decision**: with `groupBy="panel"` the root is a `div` holding one `section` per panel
  (`aria-labelledby` its `h3`), each with its own `ul`; with `groupBy="none"` the root is the
  single `ul`. Each `ul` is named `label` (plus ": <panel>" when grouped).
- **Rationale**: a heading per panel is the cards equivalent of the table's `th
scope="colgroup"` row; nested lists in one `ul` would make "one card per listitem" false.
- **Alternatives**: one `ul` with heading `li`s (rejected: headings are not list items).

## Dense mode

- **Decision**: smaller padding and type, value and flag on one line, no bar, no note; range
  text, change, status badge and critical cues stay.
- **Rationale**: the spec names exactly this; the range text is one short line.

## Narrow preview in the demo

- **Decision**: none in the demo; the docs preview frame offers Mobile/Tablet/Desktop.
- **Rationale**: the grid uses media queries, so a narrow box at desktop width would not
  collapse to one column; no other demo embeds a narrow block.

## Selection

- **Decision**: the test name is a `button` whose `after:` layer covers the card; the
  actions foot sits above it (`relative z-10`); `aria-current="true"` on the selected `li`.
- **Rationale**: the `patient-table-cards` precedent; one accessible name per card, nothing
  nested inside a button.
