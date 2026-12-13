# Implementation Plan: Site Footer (compact)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `site-footer-compact` (medkit-utils, medkit-theme): `footer` root; line 1 is a
  wrapping flex row of brand, one inline `nav` "Footer" (group items flattened, ids deduped) and
  the social list pushed to the end; line 2, above a rule, holds the contact `section` (call,
  emergency, mail links, inline address), the hours (`hoursSummary`, or the weekly hours as runs
  of equal days via the exported `siteFooterCompactHours`), copyright, `nav` "Legal" and the note.
- Self-contained: `@/components/site-*` is restricted by the ESLint registry fence, so the
  prop types and words are re-declared, same shape and same words as `site-footer`.
- Docs: `design: 'Columns'` on the base, `designOf` + `design: 'Compact'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, same props).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/site-footer-compact/site-footer-compact.tsx
- [x] T002 [US1] tests next to it (11)
- [x] T003 [US2] variants + dense, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs manifest), changeset
- [x] T005 checks (vitest, eslint, tsc, prettier)
