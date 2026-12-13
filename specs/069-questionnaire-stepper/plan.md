# Implementation Plan: Questionnaire (stepper)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `questionnaire-stepper` (button, field, progress, radio-group, questionnaire,
  medkit-utils, medkit-theme): `form` root with `@container/q-stepper`; title block, progress text
  plus `Progress`, one `fieldset` per step with an `h3` (focus target) and a `RadioGroup` of
  choice cards (`FieldLabel` > `Field`), Back and a submit-type Next (Enter advances), sent screen
  with score, maximum and band.
- Primitive added: `progress` (`npx shadcn@4.24.1 add progress`).
- Docs: `design: 'Form'` on the base, `designOf` + `design: 'Stepper'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/questionnaire-stepper/questionnaire-stepper.tsx
- [x] T002 [US1] tests next to it (keyboard path included)
- [x] T003 [US2] variants + dense, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs entry), changeset
- [x] T005 checks
