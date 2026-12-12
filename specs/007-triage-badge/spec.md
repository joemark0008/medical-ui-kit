# Feature Specification: Triage Badge

**Feature Branch**: `007-triage-badge`

**Created**: 2026-12-12

**Status**: Implemented

**Input**: User description: "triage-badge: an acuity badge for emergency-department boards, triage queues and worklists in the @medkit registry. Shows a triage level 1-5 as the level number plus its word (defaults follow the five-level Emergency Severity Index wording: 1 Resuscitation, 2 Emergent, 3 Urgent, 4 Less urgent, 5 Non-urgent) and never colour alone. Levels 1-2 use the medkit-critical tone, 3 medkit-abnormal, 4-5 medkit-normal, via theme tokens only. Props: `level` (1 | 2 | 3 | 4 | 5, required), `scale` (optional override of the five labels, so a site can use the Manchester Triage System or local words; also an optional `name` for the scale used in the accessible label, default "ESI"), `showLabel` (default true; when false the word stays as visually-hidden text), `variant` from an exported `triageBadgeVariants` cva map: `default` (soft tint, coloured text and border), `solid` (filled with the status colour, contrasting text), `outline` (border and text only); `dense` boolean (smaller, for table cells); `className` merged, rest forwarded to the root. Built on the shadcn `badge` primitive. Accessible name reads "Triage level 3, Urgent" (plus the scale name via title/aria-label). Add to `medkit-utils`: `TriageLevel` type (1-5), `triageLevelLabel` default table, and `triageLevelStatus` mapping level to 'critical' | 'abnormal' | 'normal', with tests. Demo: all five levels in each variant, dense toggle, an example row in a small worklist table using the badge, and a custom-scale example. Fictional data only. Ships with tests, registry.json entry, docs manifest + demo, packages/react export, changeset, README row, ROADMAP status flipped to live."

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Read acuity at a glance (Priority: P1)

A charge nurse or physician scanning an emergency-department board, a triage queue or a
worklist needs to see each patient's acuity instantly and without ambiguity. The badge shows the
triage level as its number and its word ("3 Urgent") so the level is readable on a monochrome
screen, from a distance, and by assistive technology, with colour as reinforcement only.

**Why this priority**: Acuity decides who is seen next. A badge that relies on colour, or that
shows a number without its meaning, is the failure mode this item exists to prevent.

**Independent Test**: Render the badge for each level 1 to 5 and check that each shows the
number and the default ESI word, that levels 1 and 2 carry the critical treatment, level 3 the
abnormal treatment, and levels 4 and 5 the normal treatment, and that the accessible name reads
"Triage level N, Word".

**Acceptance Scenarios**:

1. **Given** level 3, **When** the badge renders, **Then** it shows "3" and "Urgent" as text
   and is announced as "Triage level 3, Urgent".
2. **Given** each of the five levels, **When** the badges render, **Then** levels 1-2 use the
   critical treatment, 3 the abnormal treatment and 4-5 the normal treatment, and each exposes
   its level and status for styling and tests.
3. **Given** a monochrome rendering, **When** a reader looks at any badge, **Then** the level
   is still identifiable from the number and the word alone.
4. **Given** the scale name (default "ESI"), **When** a reader hovers the badge or uses a
   screen reader, **Then** the scale is available as supplementary information ("ESI level 3,
   Urgent") without cluttering the visible badge.

---

### User Story 2 - Use a local triage scale (Priority: P2)

A site that does not use ESI (for example the Manchester Triage System: Immediate, Very urgent,
Urgent, Standard, Non-urgent; or local-language words) supplies its own five words and a scale
name. The badge keeps the same numbers, treatments and behaviour and only the words change.

**Why this priority**: Triage vocabularies differ by country and hospital; a badge that only
speaks ESI would be rewritten at every site.

**Independent Test**: Render the badge with a custom five-word scale and a scale name and check
that the custom word is shown and announced, the scale name appears in the supplementary label,
and the treatment for the level is unchanged.

**Acceptance Scenarios**:

1. **Given** a custom scale, **When** level 2 renders, **Then** the badge shows "2" and the
   custom word for 2, and is announced with that word.
2. **Given** a custom scale with a name, **When** the badge renders, **Then** the supplementary
   label names that scale instead of "ESI".
3. **Given** a custom scale, **When** any level renders, **Then** the critical/abnormal/normal
   treatment is the same as for the default scale.

---

### User Story 3 - Fit the badge into boards and tables (Priority: P2)

The same badge sits in a large wall board, in a row of a worklist table, and in a compact
queue. A consumer chooses the house look (soft tint), a solid fill for high-contrast boards, or
an outline for quiet lists; a dense size for table cells; and can hide the word visually where
the column header already names it, while keeping it for assistive technology.

**Why this priority**: One badge must fit three surfaces or each surface grows its own copy.

**Independent Test**: Render each variant and the dense mode and check the number, word and
accessible name are identical in all; render with the label hidden and check the word is still
in the accessible name but not visible; forward a class and an extra attribute and check they
land on the root.

**Acceptance Scenarios**:

1. **Given** each variant (`default`, `solid`, `outline`), **When** the badge renders,
   **Then** the number, word, accessible name and status are identical and only the surface,
   border and text treatment differ; the root reports the active variant.
2. **Given** dense mode, **When** the badge renders, **Then** it is smaller and the root reports
   dense; content and accessible name are unchanged.
3. **Given** `showLabel` false, **When** the badge renders, **Then** the number is visible, the
   word is not visible, and the accessible name still reads "Triage level N, Word".
4. **Given** a `className` and an extra attribute, **When** the badge renders, **Then** both
   are applied to the root.

---

### Edge Cases

- A custom scale that is missing a level's word falls back to the default word for that level
  so a badge is never a bare number.
- A custom scale name that is empty falls back to the default scale name.
- The badge is static: it is never focusable or clickable on its own. A consumer who needs an
  interactive badge wraps it in a button or link.
- The badge renders inline so it can sit in a table cell, a heading or a sentence.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The item MUST accept a required `level` of 1, 2, 3, 4 or 5 and show the number
  and the word for that level as text.
- **FR-002**: The default words MUST follow the five-level Emergency Severity Index:
  1 Resuscitation, 2 Emergent, 3 Urgent, 4 Less urgent, 5 Non-urgent, and MUST live in a shared,
  exported, editable table (`triageLevelLabel`) in the shared utilities so later items reuse
  them.
- **FR-003**: Levels 1-2 MUST use the critical status treatment, level 3 the abnormal
  treatment and levels 4-5 the normal treatment, through the shared `triageLevelStatus` mapping
  and theme tokens only; the root MUST expose `data-level` and `data-status`.
- **FR-004**: Colour MUST never be the only cue: the number and the word are always present in
  the accessible name, and the number is always visible.
- **FR-005**: The item MUST accept an optional `scale` with up to five words (by level) and an
  optional `name`; missing words fall back to the defaults; the default name is "ESI".
- **FR-006**: The badge's text as read by assistive technology MUST be "Triage level N, Word"
  (the words "Triage level" and the comma are visually hidden text, so no attribute labelling
  is needed on a non-interactive element); the scale name MUST be available as supplementary
  text ("ESI level 3, Urgent") via the title attribute.
- **FR-007**: `showLabel` (default true) MUST, when false, keep the word as visually hidden text
  so the accessible name is unchanged.
- **FR-008**: The item MUST take a `variant` prop (`default` = soft tint, coloured text and
  border; `solid` = filled with the status colour and contrasting text; `outline` = border and
  text only) from an exported `triageBadgeVariants` map and a `dense` boolean; the root MUST
  carry `data-variant` and `data-dense`. Variants MUST NOT change content or behaviour, and
  every variant MUST pass the same tests.
- **FR-009**: `className` MUST be merged and other props forwarded to the root; the root MUST
  carry `data-slot="triage-badge"`.
- **FR-010**: The shared utilities MUST export `TriageLevel`, `triageLevelLabel`,
  `triageLevelStatus` and a `triageLevels` list, with tests.
- **FR-011**: Demo data MUST be fictional.
- **FR-012**: The item MUST ship with tests, a registry entry, a docs page with a demo (every
  level in every variant, a dense toggle, a worklist table row and a custom-scale example), an
  npm package export, a changeset, a README row and a roadmap status update.

### Key Entities

- **TriageLevel**: 1 | 2 | 3 | 4 | 5.
- **TriageScale**: optional words per level and an optional name.
- **Status**: critical | abnormal | normal, derived from the level.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: In a monochrome rendering of five badges, 100% of readers name each level and its
  word correctly.
- **SC-002**: A screen-reader user hears the level number and word for every badge in every
  variant and with the label hidden.
- **SC-003**: The dense badge fits in a 24px-high table row without clipping.
- **SC-004**: Switching from ESI to a custom scale needs one prop and no edits to the item.
- **SC-005**: Installing the item from the registry into a fresh shadcn project succeeds with no
  manual edits.

## Assumptions

- The five-level ESI wording is the default because it is the most common five-level scale in
  English-language emergency departments; other scales are overrides, not separate items.
- Tone mapping (1-2 critical, 3 abnormal, 4-5 normal) is a presentation default; it is not a
  clinical rule and is editable in the shared mapping table.
- The scale name is supplementary (title attribute) and not part of the announced text, so
  screen-reader output stays short ("Triage level 3, Urgent"); the scale name is visible on
  hover and recorded in the `title`.
- The announced text is built from visually hidden text inside the badge rather than an
  `aria-label`, because `aria-label` on a non-interactive `span` is prohibited by ARIA 1.2 and
  is skipped by several screen readers; hidden text is read by all of them.
- The `solid` variant uses the status colour as background and the page background colour as
  text, which gives contrasting text in light and dark mode without a palette class.
- The badge is presentation only: no click handler, no focus. Consumers wrap it when needed.
- No loading state: a single badge has no asynchronous data of its own; a worklist shows a
  skeleton at the row level.
