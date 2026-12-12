# Research: Bed Board

## Status default

- **Decision**: `bedStatusOf` returns the record's status, else `occupied` when a patient is
  given, else `empty`.
- **Rationale**: most feeds only carry a patient per bed; cleaning, blocked and reserved are
  explicit states that must come from the record (no inference from the clock).

## Tile grid

- **Decision**: CSS auto-fill grid with a `--bed-min` variable set by the `dense` axis.
- **Rationale**: a board has anywhere from 4 to 40 beds; auto-fill keeps tiles readable at any
  width without a `columns` prop, and the variable keeps the look in the cva map.

## Beds without a bay

- **Decision**: grouped under the board title (the list is labelled by the title) and placed
  where first seen, after any `bays` given.
- **Rationale**: a heading like "Unassigned" would be a word the ward did not choose.
