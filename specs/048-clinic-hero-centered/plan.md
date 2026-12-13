# Implementation Plan: Clinic Hero (centred)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `clinic-hero-centered` (button, clinic-hero, medkit-utils): `section` root,
  `relative isolate overflow-hidden`; an `image` becomes an absolutely positioned backdrop
  (`-z-20`) under a scrim div (`-z-10`, per-look surface at 70–90 %); one centred column
  (`max-w-3xl`) of copy, actions, a framed facts `dl` and the trust line; `media` full width below.
- Reuses `ClinicHeroProps`, `ClinicHeroAction` and `clinicHeroLabel` from `@/components/clinic-hero`
  (new 3-line re-export in `src/components/clinic-hero.ts`); no change to the base file.
- Docs: `design: 'Split'` on the base, `designOf` + `design: 'Centered'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared props).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/clinic-hero-centered/clinic-hero-centered.tsx
- [x] T002 [US1] [US2] tests next to it (13)
- [x] T003 [US3] variants + dense, align, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs manifest), changeset
- [x] T005 checks (vitest, eslint, tsc, prettier)
