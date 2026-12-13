# Feature Specification: Triage Badge (scale)

**Feature**: `042-triage-badge-scale` · **Created**: 2026-12-13 · **Status**: Implemented

## User Scenarios & Testing

### User Story 1 - See the level in the context of the whole scale (P1)

A triage nurse or a patient-facing board shows all five levels as a segmented scale: the current
level's segment is filled in its tone and numbered, the others are muted, and the word follows
("3 Urgent"). Assistive technology hears "Triage level 3 of 5, Urgent".

**Acceptance**: given level 2, five segments 1-5 render in order, only segment 2 is filled
(critical tone), the word "Emergent" follows, and the scale is one image with that name; the
tooltip reads "ESI level 2, Emergent".

### User Story 2 - Fit the scale to its place (P2)

A developer picks filled, soft or outlined segments, dense for table cells, a local scale
(`scale` override) and `showLabel={false}` under an "Acuity" header, without the content changing.

### Edge Cases

- A partial `scale.labels` falls back to ESI words per level; no `scale.name` means "ESI".
- With the word hidden, the accessible name still states it.

## Requirements

- **FR-001** Same props as `triage-badge`: `level`, `scale`, `showLabel`, `variant`, `dense`.
- **FR-002** The level is stated by number and word, never colour alone.
- **FR-003** `variant` (default/soft/outline) from exported `triageBadgeScaleVariants` (segments:
  `triageBadgeScaleSegmentVariants`), `dense`, `data-variant` on the root.
- **FR-004** Docs: lives on the Triage Badge page (`designOf: 'triage-badge'`, design "Scale").

## Success Criteria

- **SC-001** Every look passes the same content tests.
- **SC-002** The dense scale fits a worklist cell next to a patient name in a `max-w-sm` table.

## Assumptions

- The base badge keeps its look; it is labelled design "Badge".
