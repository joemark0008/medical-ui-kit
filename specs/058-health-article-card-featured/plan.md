# Implementation Plan: Health Article Card (featured)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `health-article-card-featured` (badge, skeleton, health-article-card, medkit-utils):
  `article` root, `relative isolate flex-col justify-end`, aspect 4/5 (4/3 or 21/9 from `sm`)
  with an image, `min-h` without; the image `absolute inset-0 -z-10 object-cover`; a fade
  (`from-(--featured-surface)/95`) and a scrim block (`bg-(--featured-surface)/95`) holding the
  badge, heading link (stretched with `after:inset-0` unless `onSelect`), summary and the base's
  `healthArticleMetaLines` (now exported). Each variant sets `--featured-surface` to the token
  of its own surface and the matching text token.
- `HealthArticleListFeatured`: grid like the base list, the first item `col-span-full` and
  horizontal when there is more than one column.
- Docs: `design: 'Teaser'` on the base, `designOf` + `design: 'Featured'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/health-article-card-featured/health-article-card-featured.tsx
- [x] T002 [US1] tests next to it
- [x] T003 [US2] HealthArticleListFeatured + tests
- [x] T004 [US3] variants + dense, shared variant tests
- [x] T005 demo, integration snippets (registry.json, docs manifest), changeset, checks
