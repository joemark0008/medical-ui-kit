# Feature Specification: Testimonial List (carousel)

**Feature**: `056-testimonial-list-carousel` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - Browse reviews a few at a time (P1)

A visitor to a clinic site sees one to three patient reviews side by side (one on a phone), with
previous/next buttons and a dot per position under them. Nothing moves until they act.

**Acceptance**: given five reviews, each slide is named "Review N of 5" and shows the quote, the
author as cite, the rating in words ("5 out of 5 stars") and the source line; Next moves the
view, a dot jumps to its position and is marked current, and a polite status line reads
"Showing reviews 1 to 3 of 5".

### User Story 2 - Keyboard and assistive tech (P1)

The carousel is a focusable region named "Reviews"; the arrow keys move it, the buttons and
dots are real buttons with names. It never auto-advances.

### User Story 3 - Fit the block to its page (P2)

A developer picks the card, muted band or plain look and dense, and `columns` for reviews per
view on wide containers, without the content changing.

### Edge Cases

- No reviews: "No reviews yet", no carousel. One review: no controls.
- `max` caps the reviews; `showRating`/`showSource` off hide those lines.

## Requirements

- **FR-001** Same `Testimonial` records and props as `testimonial-list` (minus `layout`).
- **FR-002** Built on the shadcn `carousel`; never auto-advances; arrow keys, buttons and dots.
- **FR-003** Rating always in words; stars are decoration.
- **FR-004** `variant` (default/muted/plain) from exported `testimonialListCarouselVariants`,
  `dense`, `data-variant`/`data-dense` on the root; variants change surfaces only.
- **FR-005** Docs: lives on the Testimonial List page (`designOf: 'testimonial-list'`, design
  "Carousel").

## Success Criteria

- **SC-001** At 1100 px three reviews show per view; at 360 px one.
- **SC-002** Every look passes the same content tests.

## Assumptions

- The base keeps its grid and its own one-at-a-time carousel layout; it is labelled "Grid".
