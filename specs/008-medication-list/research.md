# Research: Medication List

## PRN as a status

- **Decision**: `MedicationStatus = 'active' | 'prn' | 'held' | 'discontinued'`, with PRN
  orders grouped after scheduled active orders.
- **Rationale**: the roadmap names the four statuses; a MAR-style screen separates scheduled
  from as-needed orders anyway, so a status is the simplest model that gives that grouping.
- **Alternatives**: a `prn: boolean` flag on an active order (rejected: a held PRN order would
  then need two fields to describe, and the group order would need a second rule).

## Variants on the shadcn Card

- **Decision**: the cva map is applied on the `Card` root through `cn`; `plain` and `outline`
  override the primitive's surface and ring with `bg-transparent`, `ring-0`, `shadow-none`.
- **Rationale**: tailwind-merge resolves the conflicts so the primitive keeps its spacing
  variables and the item keeps `Card` composition (constitution II); `patient-card` uses the
  same three names (`default`, `plain`, `outline`) so consumers learn one vocabulary.
- **Alternatives**: a bare `section` with the card classes (what `patient-card` does; rejected
  here because the list needs `CardHeader`/`CardAction` layout).

## Discontinued rows

- **Decision**: muted text and the word "Discontinued"; no line-through.
- **Rationale**: a struck drug name can be misread as a different name at a glance;
  `allergy-list` strikes refuted allergens because "not this allergen" is the message, which is
  not the case for a stopped order.

## Row cap across groups

- **Decision**: `max` caps the total number of rows, filling groups in display order.
- **Rationale**: a chart summary wants "the first five orders", not five per group; the
  "Show N more" count then matches what is hidden.
