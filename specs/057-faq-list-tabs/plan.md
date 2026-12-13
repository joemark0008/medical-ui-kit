# Implementation Plan: FAQ List (tabs)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `faq-list-tabs` (tabs, accordion, input, faq-list, medkit-utils): `section` root with
  `@container/faq`; heading, optional search (base `filterFaq`), status line; shadcn `Tabs`
  controlled by the chosen topic (falls back to the first topic with matches), `TabsList` with
  a count per topic (sr text "N questions"), one controlled `Accordion` per panel. The open
  entry starts from `#hash`, else `defaultOpenId`; a `hashchange` listener selects the topic,
  opens the entry and scrolls it into view.
- Vertical: the stock shadcn `Tabs` does not pass `orientation` to Radix, so the list sets
  `aria-orientation` itself and maps Up/Down to focus (focus selects, as in Radix).
- Docs: `design: 'Accordion'` on the base, `designOf` + `design: 'Tabs'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/faq-list-tabs/faq-list-tabs.tsx
- [x] T002 [US1] [US2] tests next to it (tabs, accordion, keyboard, hash, controlled, search)
- [x] T003 [US3] orientation, variants + dense, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs manifest), changeset
- [x] T005 checks
