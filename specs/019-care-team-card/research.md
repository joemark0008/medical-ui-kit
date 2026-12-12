# Research: Care Team Card

## Contact links

- **Decision**: phone → `tel:` (spaces stripped), email → `mailto:`, pager → text.
- **Rationale**: pagers have no URL scheme that works across devices; phone and email do and the
  link makes the card useful on a phone.

## Primary first

- **Decision**: `sortCareTeam` is a stable sort on the `primary` flag only.
- **Rationale**: role precedence differs by hospital; the record's order is the next best rule.
