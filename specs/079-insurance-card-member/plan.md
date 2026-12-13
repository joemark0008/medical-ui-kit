# Implementation Plan: Insurance Card (member card)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `insurance-card-member` (badge, button, card, skeleton, insurance-card, medkit-utils,
  medkit-theme): `section` root with `@container/insurance`, header (`h2`, summary, actions),
  `ul` grid (two columns from `@xl`) of `InsuranceMemberCard` `li`s, each a shadcn `Card`: band
  `CardHeader` (payer `h3`, plan, priority in `CardAction`), `CardContent` (member name, `dl` of
  member ID and group in mono, holder, period; note), `CardFooter` (copay, `tel:` link, status
  `Badge`). Reuses `coverageStatusCue`, `insuranceCardLabel`, `summarizeCoverage` from the base.
- Docs: `design: 'List'` on the base, `designOf` + `design: 'Member card'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/insurance-card-member/insurance-card-member.tsx
- [x] T002 [US1] tests next to it
- [x] T003 [US2] variants + dense, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs entry), changeset
- [x] T005 checks (vitest, eslint, tsc)
