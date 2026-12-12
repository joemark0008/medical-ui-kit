# Implementation Plan: Lab Result Table (cards design)

**Branch**: `016-lab-result-table-cards` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

## Summary

A `lab-result-table-cards` registry item (category clinical): the cards design of
`lab-result-table` for phones, patient portals and side panels. The same `LabResult[]` from
`medkit-utils` as a responsive grid of cards, one per result, grouped under a `section` per
panel with the same heading words as the table's heading rows; each card shows the test and
code, status badge, the value large with unit and signed change, the flag word in its tone
(critical with icon, hidden "Critical result" and a tinted card), a decorative reference bar
when both bounds and the value are numeric, the range text and the note. Selection through the
name button that covers the card and an actions foot that never selects, as
`patient-table-cards`; two looks (`default`, `plain`) and `dense`; no sorting. Docs: `designOf:
'lab-result-table'`, `design: 'Cards'`, and `design: 'Table'` on the base.

## Technical Context

**Language/Version**: TypeScript strict, React 19
**Primary Dependencies**: shadcn `badge`, `skeleton` (present in `apps/www/src/components/ui/`);
`lucide-react` `TriangleAlert`; `class-variance-authority`; `@medkit/medkit-utils` (`LabResult`,
`LabPanel`, `LabFlagStatus`, `LabResultStatus`, `labFlagLabel`, `labFlagStatus`,
`labResultStatusLabel`, `formatLabValue`, `formatLabRange`, `formatLabDelta`,
`groupLabResults`, `formatDateTime`); `@medkit/medkit-theme` tokens (`text-medkit-*`,
`bg-medkit-*-soft`, `border-medkit-critical/40`, `bg-medkit-normal/30`)
**Storage**: N/A
**Testing**: Vitest + React Testing Library + jsdom, accessible queries; `timeZone="UTC"`
**Target Platform**: browsers, 375 px and up; consumed through `shadcn add` and the npm bundle
**Project Type**: registry item in the `apps/www` workspace + docs page
**Performance Goals**: a few hundred cards render without virtualisation; no measurements
**Constraints**: theme tokens only; every colour paired with a word or icon; the `LabResult`
record does not change; no sorting; one file; demos may not import each other (data copied);
nothing under `apps/www/src/` imported by the item
**Scale/Scope**: one component file, one test file, one demo, manifest/docs/README/ROADMAP edits

## Constitution Check

- **I. You own the code**: one file; `ungroupedPanelCardsLabel` and the tone class maps are small
  exported/top-level tables; the bar maths is two short functions in the same file. ✔
- **II. Build on shadcn**: `Badge` for status, `Skeleton` for loading, cva for looks; tokens
  only; status colours from `medkit-theme` always next to a word/icon. ✔
- **III. Accessible**: `ul`/`li` with `aria-label`; sections with headings (`h3`) and
  `aria-labelledby`; selection through a real `button` (name) with a visible focus ring
  around the card; `aria-current` on the selected card; critical cards described by a hidden
  sentence via `aria-describedby`; the bar `aria-hidden` because the words next to it say
  everything it draws; tests via `getByRole`/`getByLabelText`. ✔
- **IV. Clinical honesty**: shows the record's flag and status verbatim, never computes a flag;
  the bar draws the record's own bounds; demo data fictional (copied from the base demo). ✔
- **V. Simplicity**: no sorting, no filters, no layout prop; the bar is not shared with
  `vitals-card` (different range shape, no critical limits; a shared base would be the first
  abstraction with two users of different types). ✔
- **Registry rules**: `variant` cva map `labResultTableCardsVariants`, `default` = house look,
  `data-variant`, `dense` boolean; a design = its own item on the shared type with `designOf`
  in the docs manifest. ✔

Post-design re-check: unchanged. One recorded deviation (below).

## Complexity Tracking

| Deviation                                                                     | Why Needed                                                                                                                          | Simpler Alternative Rejected Because                                                                                                                                                        |
| ----------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Raw `<button>` for the card's name (ui-design rule 5 prefers shadcn `Button`) | The name is text that must stretch an invisible hit area over the whole card and draw the focus ring around the card                | shadcn `Button`'s variants add height, padding and inline-flex that fight a text-only stretched name; `patient-table-cards` set the precedent and the two cards designs should behave alike |
| The `cva` map styles each card, not the root                                  | A root-level descendant selector (`[&_[data-slot=lab-result-card]]:bg-card`) out-specifies the critical tint set on the card itself | Styling the card directly lets `cn` merge the look with the critical and selected states; the root still carries `data-variant`/`data-dense` as the constitution requires                   |

## Project Structure

### Documentation (this feature)

```text
specs/016-lab-result-table-cards/
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/lab-result-table-cards.md
├── checklists/requirements.md
└── tasks.md
```

### Source Code (repository root)

```text
apps/www/registry/medkit/lab-result-table-cards/
├── lab-result-table-cards.tsx          # the item
└── lab-result-table-cards.test.tsx     # Vitest + Testing Library
apps/www/registry.json                  # + entry
apps/www/src/demos/lab-result-table-cards.tsx
apps/www/src/docs/registry.tsx          # + entry (designOf/design); design on lab-result-table
packages/react/src/index.ts             # + export
.changeset/lab-result-table-cards.md
README.md                               # row, count, roadmap sentence
ROADMAP.md                              # status live
```

**Structure Decision**: one folder per item under `apps/www/registry/medkit/`, as every other
item; the docs site consumes it through the `@registry` alias.

## Design notes

- **Grid**: `ul` with `grid gap-3 sm:grid-cols-2 lg:grid-cols-3` (the spec says 2 on md; the
  precedent `patient-table-cards` uses `sm`, and 640 px is the first width where two 300 px
  cards fit; recorded in research.md). Grouped by panel: a wrapper `div` holds one `section`
  per panel, each with an `h3` heading and its own `ul`; `groupBy="none"` renders the `ul`
  directly. The root is the outermost element in both cases and carries the data attributes.
  Each `ul` carries the list name (`label`, with the panel name appended when grouped, e.g.
  "Lab results: Complete blood count") so screen readers can tell the grids apart.
- **Card**: `li` with `relative` so the name button's `after:absolute after:inset-0` layer
  covers it; `renderActions` in a `relative z-10` foot (the `patient-table-cards` pattern).
  Card parts top to bottom: name row (test, code, status badge), value line (value, unit,
  change), flag line (icon + word), bar, range text, note, actions. Dense: value and flag on
  one line, no bar, no note.
- **Bar**: `rangeBarGeometry(value, range)` returns band start/end and marker position in
  percent or `null`; drawn span = the band padded by half its width each side (the
  `vitals-card` rule without critical limits); marker colour by tone (`bg-medkit-normal` /
  `-abnormal` / `-critical`, `bg-muted-foreground` without a flag). `aria-hidden`,
  `data-slot="lab-range-bar"`.
- **Critical**: `aria-describedby` to a hidden "Critical result" span on the `li`;
  `border-medkit-critical/40 bg-medkit-critical-soft` on the card in both variants.
- **Cancelled**: `text-muted-foreground` on the card, flag withheld, value verbatim.
