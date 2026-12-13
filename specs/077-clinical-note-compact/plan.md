# Implementation Plan: Clinical Note (compact)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `clinical-note-compact` (badge, button, skeleton, clinical-note, medkit-utils,
  medkit-theme): `article` root with `@container/note`; wrapping header line (`h3`, kind word,
  byline with `time`, status `Badge`, actions); sections as a `dl` (heading `dt`, first line or
  full paragraphs in `dd`, two columns from `@md`); link `Button` toggle; `footer` with signing,
  cosigning and tags.
- Base: `clinical-note` exports its tone classes as `noteStatusToneClass` (no behaviour change).
- Docs: `design: 'Document'` on the base, `designOf` + `design: 'Compact'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/clinical-note-compact/clinical-note-compact.tsx
- [x] T002 [US1] tests next to it
- [x] T003 [US2] variants + dense, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs entry), changeset
- [x] T005 checks (vitest, eslint, tsc)
