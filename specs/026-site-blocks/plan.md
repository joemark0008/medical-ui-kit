# Implementation Plan: Medical website blocks

**Branch**: `026-site-blocks` | **Date**: 2026-12-13 | **Spec**: [spec.md](spec.md)

## Summary

Thirteen `registry:component` items under `apps/www/registry/medkit/<item>/`, category
`site`, on the website records added to `medkit-utils` (see data-model.md). Primitives added
2026-12-13 with `npx shadcn@4.24.1 add`: accordion, label, select, radio-group,
navigation-menu, switch, carousel, field.

## Technical Context

Same stack. New npm dependency `embla-carousel-react` (carousel) for `testimonial-list`;
`packages/react/package.json` gains it. No form library.

## Constitution Check

- II: only primitives above plus button/badge/card/sheet/avatar/input/textarea/checkbox/
  table/skeleton/separator; tokens only. ✔
- III: landmarks (`header`, `nav`, `contentinfo`, `section` with `aria-labelledby`),
  labelled controls, `table` for hours, `blockquote`/`cite` for reviews. ✔
- IV: no patient data; copy is informational. ✔
- V: one folder per item; shared helpers in medkit-utils only. ✔

## Conventions for every block (agents follow these exactly)

- File `apps/www/registry/medkit/<item>/<item>.tsx` exporting `<Pascal>`, `<pascal>Variants`
  (cva), `<Pascal>Props`, `<Pascal>Variant`; root has `data-slot="<item>"`,
  `data-variant`, `data-dense`, spreads `...props`, merges `className`.
- Variants: `default` (house: `bg-background`, or `bg-card rounded-xl border` for cards),
  `muted` (section band `bg-muted/40`) or `plain` (no surface) for section blocks;
  `default`/`plain`/`outline` for cards. `dense` tightens spacing and type.
- Vocabulary tables (`const … Label`) exported at the top of the file.
- Imports only from `@/components/ui/*`, `@/lib/utils`, `@/lib/medkit`,
  `@/components/<other-item>`, `react`, `lucide-react`, `class-variance-authority`.
- Tests `<item>.test.tsx` with Testing Library, accessible queries, `userEvent` for
  interaction, fixed `now` for anything time-based.
- Demo `apps/www/src/demos/<item>.tsx` exporting `<Pascal>Demo` with a variant switch
  (ToggleGroup) and a Dense toggle, like `src/demos/patient-card.tsx`. Fictional data.
- Changeset `.changeset/<item>.md` (`'@joemark0008/medkit': minor`).
- Docs entry and registry.json entry are written by the integrating session from each
  agent's `specs/026-site-blocks/contracts/<item>.md`, which holds: the registry.json entry
  (JSON), the `DocsItem` object (TSX, with the four import lines) and the export line.

## Project Structure

```text
apps/www/registry/medkit/{site-header,clinic-hero,service-grid,doctor-card,doctor-directory,
  opening-hours,location-card,appointment-request,insurance-list,testimonial-list,faq-list,
  health-article-card,site-footer}/
apps/www/src/demos/<item>.tsx
specs/026-site-blocks/contracts/<item>.md
.changeset/<item>.md
```
