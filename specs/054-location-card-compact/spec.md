# Feature Specification: Location Card (compact)

**Feature**: `054-location-card-compact` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Scan many sites in a list (P1)

A visitor on a "Locations" page of a clinic group with many sites sees one row per site: the name
with "Main location" when it is the main one, the address on one line, the open state in words
with today's hours, and Call and Directions buttons.

**Acceptance**: on Monday 09:30 in Manila the main site's row reads "Rizal Avenue Clinic",
"Main location", "12 Rizal Ave, Quezon City, Metro Manila 1100", "Open now · closes 17:00",
"Today: 08:00–17:00"; the call link dials the number and the directions link opens the map in a
new tab, both named for the site.

### User Story 2 - Pick a site (P2)

With `onSelect`, the site name is a button (click, Enter, Space); the call and directions links
never select. `LocationListCompact` lists every site with the main one first.

### Edge Cases

- No phone or map link: that button is left out. No hours: no hours block.
- Narrow container: hours and buttons wrap under the name; the address truncates with the full
  text in its title.
- Loading shows placeholders and `aria-busy`; an empty list says "No locations listed".

## Requirements

- **FR-001** Same `Location` record and props as `location-card`; `showMap` and `layout` are
  accepted and ignored (no map in a row). Vocabulary reused from `locationCardLabel`.
- **FR-002** Open state in words via `OpeningHoursStatus`, in the site's time zone.
- **FR-003** `variant` (default/outline/flush) from exported `locationCardCompactVariants`, `dense`,
  `data-variant` on the root; variants change the surface only.
- **FR-004** Docs: lives on the Location Card page (`designOf: 'location-card'`, design "Compact").

## Success Criteria

- **SC-001** At 900 px each site is one row of about 56 px.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base card keeps its look; it is labelled design "Card".
