# Implementation Plan: Emergency Contact Card (list)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `emergency-contact-card-list` (button, skeleton, emergency-contact-card, medkit-utils,
  medkit-theme): `section` root with an `h3` heading, count from `summarizeEmergencyContacts`,
  actions; `ul` of wrapping rows (name or link-button, relationship, "Call first", alternate phone
  and language; a `Button asChild` `tel:` link with the number, filled for the primary). Words
  come from `emergencyContactCardLabel`.
- Docs: `design: 'Card'` on the base, `designOf` + `design: 'List'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/emergency-contact-card-list/emergency-contact-card-list.tsx
- [x] T002 [US1] tests next to it
- [x] T003 [US2] variants + dense, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs manifest), changeset
- [x] T005 lint, typecheck, tests
