# Research: Triage Badge

## Solid variant text colour without a palette class

- **Decision**: `solid` uses `bg-medkit-<status>` with `text-background` and
  `border-medkit-<status>`.
- **Rationale**: the theme has no `medkit-*-foreground` tokens. `background` is white-ish in
  light mode and near-black in dark mode, and the dark-mode status colours are lighter, so
  `text-background` contrasts in both. Adding foreground tokens would change `medkit-theme`,
  `tokens.css` and `theme.css` for one variant.
- **Alternatives**: `text-white` (rejected: palette class, wrong in dark mode);
  `text-primary-foreground` (works but ties the badge to the primary colour's contrast rule).

## Announced text: hidden text, not aria-label

- **Decision**: the badge's text content is "Triage level N, Word" via `sr-only` spans;
  `title` = "<Scale> level N, Word". No `aria-label`.
- **Rationale**: `aria-label` on a generic `span` is prohibited by ARIA 1.2 and several screen
  readers skip it on non-interactive elements; visually hidden text is announced everywhere
  and is what `patient-card` already does for flag kinds.

## Scale name in the announced text or in title

- **Decision**: the announced text is "Triage level N, Word"; `title` = "<Scale> level N, Word".
- **Rationale**: the brief fixes the accessible name; the scale name is supplementary and
  rarely changes within one deployment, so it belongs in `title` where it does not lengthen
  every announcement.
- **Alternatives**: `aria-description` (jsdom/Testing Library support is uneven); scale name in
  the accessible name (rejected: verbose on a board of fifty badges).

## Where the vocabulary lives

- **Decision**: `TriageLevel`, `triageLevels`, `triageLevelLabel`, `triageLevelStatus` in
  `medkit-utils`.
- **Rationale**: the roadmap names `TriageLevel` as the shared type for this row; later
  workflow items (bed board, task list) reuse the same words and mapping.
- **Alternatives**: local tables in the badge (rejected by ROADMAP "record types for a new
  domain go into medkit-utils first").

## cva shape

- **Decision**: `status` is a cva variant axis alongside `variant`, with the tone classes in
  `compoundVariants`.
- **Rationale**: three looks × three statuses would otherwise be nine string literals in a
  hand-written map; cva's compound variants keep `variant` and `status` orthogonal and the
  exported map usable by consumers composing their own wrapper.
- **Alternatives**: a `Record<variant, Record<status, string>>` outside cva (rejected: two
  sources of truth for one look).
