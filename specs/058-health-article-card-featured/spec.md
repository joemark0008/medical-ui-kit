# Feature Specification: Health Article Card (featured)

**Feature**: `058-health-article-card-featured` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Lead with one article (P1)

A health-information page opens with a large picture; the topic, the linked title, the summary
and the meta line (author, "Medically reviewed by … on …", updated date, reading time) sit over
the bottom of it, readable over any photo.

**Acceptance**: given an article with an image, the card is an `article` named by its title; the
text sits on a scrim of the card's surface token (a fade, then 95 % opaque); the whole card
follows the title link. Without an image the card is a solid surface with the same content.

### User Story 2 - A featured list (P2)

`HealthArticleListFeatured` shows the first article as a wide lead across the row and the rest
as featured cards in a grid, with a cap, placeholders and "No articles yet".

### User Story 3 - Fit the card to its page (P2)

Card (default), inverse and plain looks and dense keep the content; `layout` gives a tall card
(vertical) or a wide banner (horizontal); `onSelect` makes the card the control.

### Edge Cases

- Image without alt text is decorative. Missing meta is left out; unformattable dates show raw.
- Long titles grow the card rather than being cut. Loading shows placeholders and `aria-busy`.

## Requirements

- **FR-001** Same `HealthArticle` record and props as `health-article-card` (list: same as
  `HealthArticleList`).
- **FR-002** Text contrast comes from theme tokens: each look pairs a surface with its text
  token and the scrim uses that surface; no palette colours.
- **FR-003** `variant` (default/inverse/plain) from exported
  `healthArticleCardFeaturedVariants`, `dense`, `data-variant`/`data-dense` on the root.
- **FR-004** Docs: lives on the Health Article Card page (`designOf: 'health-article-card'`,
  design "Featured").

## Success Criteria

- **SC-001** Text on the scrim keeps the theme's foreground/surface contrast in light and dark.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base keeps its teaser look; it is labelled "Teaser".
