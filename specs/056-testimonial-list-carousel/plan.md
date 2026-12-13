# Implementation Plan: Testimonial List (carousel)

**Spec**: [spec.md](./spec.md) · **Date**: 2026-12-13

- New item `testimonial-list-carousel` (carousel, button, testimonial-list, medkit-utils):
  `section` root with `@container/testimonials`; heading; shadcn `Carousel` (focusable region,
  `align: start`, no loop, trimmed snaps) whose items take `basis-full`, `@xl:basis-1/2`,
  `@4xl:basis-1/3` by `columns`; under it a control row: Previous, a group of dot `Button`s
  from `api.scrollSnapList()` with `aria-current`, Next; an sr-only polite status line from
  `slidesInView()`. Each slide renders the base's `TestimonialFigure` (now exported).
- Docs: `design: 'Grid'` on the base, `designOf` + `design: 'Carousel'` on the new item.

**Constitution check**: I–V pass; designs rule pass (own item, own variant/dense, shared record).

## Tasks

- [x] T001 [US1] apps/www/registry/medkit/testimonial-list-carousel/testimonial-list-carousel.tsx
- [x] T002 [US1] [US2] tests next to it (fake embla for positions, buttons, dots, keys, timers)
- [x] T003 [US3] variants + dense, shared variant tests
- [x] T004 demo, integration snippets (registry.json, docs manifest), changeset
- [x] T005 checks
