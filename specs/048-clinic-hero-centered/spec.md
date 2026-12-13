# Feature Specification: Clinic Hero (centred)

**Feature**: `048-clinic-hero-centered` · **Created**: 2026-12-13 · **Status**: Implemented

The brief asked for a split design; the base `clinic-hero` already puts copy and media in two
columns, so this is the centred, full-bleed design instead.

## User Scenarios & Testing

### User Story 1 - A full-bleed landing hero (P1)

A visitor sees the clinic's photo across the whole width of the page, and over it, centred, the
eyebrow, the headline, the copy, the calls to action, the facts and the trust line.

**Acceptance**: the section is labelled by its `h1`; the image fills the section behind a scrim in
the surface colour and keeps its description; the actions are links; the facts are a description
list; accreditations show as logos or names.

### User Story 2 - Media other than a photo (P2)

With `media` (a map, a video) the hero keeps a plain surface and places the media full width under
the copy, as wide as the page allows.

### User Story 3 - Swap designs without reshaping data (P2)

The same props as `clinic-hero`; `align` defaults to `center` and `start` aligns the column left.

### Edge Cases

- A headline alone renders no empty lists or links. `media` wins over `image`, as in the base.

## Requirements

- **FR-001** Props are `ClinicHeroProps` from `clinic-hero` (variant/dense replaced by its own).
- **FR-002** Contrast: the scrim follows the look (page, muted, lighter for plain).
- **FR-003** `variant` (default/muted/plain) from exported `clinicHeroCenteredVariants`, `dense`,
  `data-variant` and `data-backdrop` on the root.
- **FR-004** Docs: on the Clinic Hero page (`designOf: 'clinic-hero'`, design "Centered"; base "Split").

## Success Criteria

- **SC-001** At 1100 px the copy column is centred over the full-width image.
- **SC-002** Every look passes the same content tests.
