# Implementation Plan: Multiple designs of a component

**Branch**: `005-component-designs` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

## Summary

Move the patient record into `medkit-utils`, ship `patient-table-cards` as the first second
design of a component, teach the docs about design families, and write the three-level rule
(variant → layout → separate item) into the governing documents.

## Technical Context

**Primary Dependencies**: shadcn `avatar`, `badge`, `skeleton`; `class-variance-authority`;
`@medkit/medkit-utils` (`Patient`, `formatAge`, `formatDate`, `initials`, `patientStatusLabel`)
**Testing**: Vitest + React Testing Library
**Constraints**: tokens only; status in words; fictional data; no sorting in cards

## Constitution Check

- **I. You own the code**: one file per design; shared type is a plain interface. ✔
- **II. Build on shadcn**: primitives only; looks through `cva`. ✔
- **III. Accessible**: `ul`/`li`, name button stretched over the card with a focus ring drawn
  by its `::after`, `aria-current` on the selected card, `aria-busy` while loading, list
  labelled "Patients". ✔
- **IV. Clinical honesty**: presentation only; allergies keep the unknown/none/known split. ✔
- **V. Simplicity**: the shared type is justified by three users (banner, table, cards). No
  shared "list" base component. ✔

## Project Structure

```text
specs/005-component-designs/{spec,plan,tasks}.md
apps/www/registry/medkit/lib/medkit.ts                       # Patient, PatientSex, PatientStatus, patientStatusLabel
apps/www/registry/medkit/patient-banner/patient-banner.tsx   # PatientBannerPatient = Patient
apps/www/registry/medkit/patient-table/patient-table.tsx     # PatientTablePatient extends Patient
apps/www/registry/medkit/patient-table-cards/patient-table-cards.tsx (+ .test.tsx)
apps/www/registry.json                                       # + patient-table-cards
apps/www/src/demos/patient-table-cards.tsx
apps/www/src/docs/registry.tsx                               # designOf/design, designFamily, designsOf
apps/www/src/routes/components/$name.tsx                     # Designs switcher
apps/www/src/components/components-sidebar.tsx               # nested designs
apps/www/src/routes/components/index.tsx                     # design badge
packages/react/src/index.ts, .changeset/patient-table-cards.md, README.md
.specify/memory/constitution.md (1.2.0), .claude/skills/ui-design/SKILL.md (rule 11), CLAUDE.md
```

## Design

- `patientTableCardsVariants = cva('grid gap-3 sm:grid-cols-2 lg:grid-cols-3', ...)` on the
  `ul`; card surfaces as `[&>li]:` classes so the card's own `hover:` and
  `data-[state=selected]:` classes keep precedence.
- Card: avatar, name (button when `onSelect`), status badge, "sex · age · MRN" line, then a
  `dl` with DOB, last visit and allergies; dense drops avatar and `dl`, keeps allergies inline.
- Actions sit in a `relative z-10` footer above the stretched button.

## Complexity Tracking

None.
