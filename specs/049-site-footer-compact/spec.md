# Feature Specification: Site Footer (compact)

**Feature**: `049-site-footer-compact` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - A short footer for app-like pages (P1)

A visitor reaches the bottom of a booking page and finds two lines: the brand, the site's links
in one row and the social links; then the phone, the emergency line, email, address, hours,
copyright, the legal links and the note.

**Acceptance**: the footer is the `contentinfo` landmark; every link group joins one navigation
named "Footer" (each link once); the legal links are a navigation named "Legal"; the phone is a
call link named "Call +63 …", the emergency line carries the word "Emergency", email is a mail
link; weekly hours read "Mon–Fri 08:00–17:00 · Sat 09:00–12:00 · Sun Closed".

### User Story 2 - Swap designs without reshaping data (P2)

The same props as `site-footer`; `description` and the brand tagline are accepted but not shown.

### Edge Cases

- Brand only: no navigation, no contact region, no rule.
- `hoursSummary` wins over `hours`; `hours.emergency` is shown in words.

## Requirements

- **FR-001** Same props as `site-footer`, types re-declared with the same shape because
  `@/components/site-*` is fenced off from registry items in this repo.
- **FR-002** Contact as call and mail links with accessible names; emergency in words.
- **FR-003** `variant` (default/plain/inverted) from exported `siteFooterCompactVariants`,
  `dense`, `data-variant` on the root.
- **FR-004** Docs: on the Site Footer page (`designOf: 'site-footer'`, design "Compact"; base
  "Columns").

## Success Criteria

- **SC-001** At 1100 px the footer is two lines for the demo content.
- **SC-002** Every look passes the same content tests.
