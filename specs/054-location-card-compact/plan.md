# Implementation Plan: Location Card (compact)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `location-card-compact` (badge, button, skeleton, location-card, opening-hours,
  medkit-utils, medkit-theme): `section` root with `@container/location`; inner flex row that wraps
  below `@2xl`: name block (`h3`, optional link-style `Button` for `onSelect`, "Main location"
  badge, one-line `address`), hours block (`OpeningHoursStatus` + "Today: …"), Call and
  Directions as `Button asChild` links with site-specific names, then `actions`.
- `LocationListCompact`: `ul` of rows, main first (`sortLocations`), empty message.
- Docs: `design: 'Card'` on the base, `designOf` + `design: 'Compact'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/location-card-compact/location-card-compact.tsx
- [x] T002 [US1] tests next to it
- [x] T003 [US2] onSelect via the name button, LocationListCompact, variants + dense
- [x] T004 demo, integration snippets (registry.json, docs manifest), changeset
- [x] T005 checks
