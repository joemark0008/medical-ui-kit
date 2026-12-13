# Feature Specification: Site Header (centred)

**Feature**: `047-site-header-centered` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - A clinic site with a centred masthead (P1)

A visitor lands on a clinic site whose brand sits centred at the top, the main phone on one side
and the emergency line and "Book an appointment" on the other, with the navigation centred on a
row below. Dropdown sections open the same way as in the base header.

**Acceptance**: the header is the `banner` landmark; the brand link comes first, on its own row;
the `Main` navigation follows with the current page marked `aria-current`; "For patients" opens
its sub-items from the keyboard; the phone reads "Call +63 …" and the emergency line carries the
word "Emergency".

### User Story 2 - The same mobile menu (P1)

Below `md` the navigation row, phone and call to action collapse into the same drawer as the base,
behind an "Open menu" button, with sub-items listed under their section names.

### User Story 3 - Swap designs without reshaping data (P2)

A developer replaces `SiteHeader` with `SiteHeaderCentered` and passes the same props.

### Edge Cases

- No items, phone, call to action or emergency: no navigation row and no menu button.
- A logo image replaces the icon and name. A long clinic name wraps to two lines, centred.

## Requirements

- **FR-001** Same props as `site-header` (`brand`, `items`, `phone`, `emergency`, `cta`,
  `currentId`, `sticky`, `actions`, `onNavigate`); the types are re-declared with the same shape
  because `@/components/site-*` is fenced off from registry items in this repo.
- **FR-002** Emergency line in words with the critical tone as an extra cue.
- **FR-003** `variant` (default/muted/plain) from exported `siteHeaderCenteredVariants`, `dense`,
  `data-variant` on the root; plain also drops the rule between the rows.
- **FR-004** Docs: on the Site Header page (`designOf: 'site-header'`, design "Centered"; base "Bar").

## Success Criteria

- **SC-001** At 1100 px the brand is centred over a centred navigation row.
- **SC-002** Every look passes the same content tests.
