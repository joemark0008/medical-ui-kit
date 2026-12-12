# Research: Clinical Note

## Article, not Card

- **Decision**: the root is an `article` with the card classes in the `default` variant.
- **Rationale**: a note is a document; `plain` must print and embed with no frame, and the
  `Card` primitive's header grid is not the shape of a byline. `patient-card` follows the same
  pattern.

## Line breaks

- **Decision**: blank lines split paragraphs; single line breaks are kept with
  `whitespace-pre-line`.
- **Rationale**: clinicians write numbered plans one per line; collapsing them changes the
  meaning of the note.

## Collapse without the Collapsible primitive

- **Decision**: a `Button` with `aria-expanded` and `aria-controls` toggles the body.
- **Rationale**: the shadcn `collapsible` primitive is not in this registry's dependency set;
  a labelled button is the same accessible contract with no new dependency.
