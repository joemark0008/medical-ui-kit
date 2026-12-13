# Implementation Plan: Patient Banner (bar)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `patient-banner-bar` (avatar, skeleton, medkit-utils, medkit-theme): `section` root
  with `@container/bar`, inner flex row that wraps below `@2xl`: avatar + `h2` name, `dl` of
  facts (sex/age, DOB, MRN mono, status), allergy chip (`dd` with tone + icon + words), actions.
- Docs: `design: 'Header'` on the base, `designOf` + `design: 'Bar'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/patient-banner-bar/patient-banner-bar.tsx
- [x] T002 [US1] tests next to it
- [x] T003 [US2] variants + dense, shared variant tests
- [x] T004 demo, docs manifest, registry.json, packages/react export, changeset
- [x] T005 checks + screenshots
