# Implementation Plan: Allergy List

**Branch**: `003-allergy-list` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

## Summary

An `allergy-list` registry item: a shadcn `Card` (or, in dense mode, a bare list) of a patient's
allergies and intolerances, sorted by severity, with life-threatening and severe entries made
prominent through the `medkit-theme` critical and abnormal tokens plus the severity word. "No
known allergies" and "not assessed" are explicit, distinct states. Long lists collapse behind a
"Show N more" control; rows become buttons when `onSelect` is given.

## Technical Context

**Language/Version**: TypeScript strict, React 19
**Primary Dependencies**: shadcn `card`, `badge`, `button`, `skeleton`; `lucide-react` icons
(`ShieldCheck`, `TriangleAlert`); `@medkit/medkit-utils` (`formatDate`); `@medkit/medkit-theme`
tokens `medkit-abnormal|critical` and their soft tints
**Testing**: Vitest + React Testing Library
**Constraints**: theme tokens only, severity always in words, semantic list, fictional demo data

## Constitution Check

- **I. You own the code**: one file; severity vocabulary, labels and sort rank live in a small
  table at the top for in-place editing. ✔
- **II. Build on shadcn**: `Card*`, `Badge`, `Button`, `Skeleton`; prominence through the theme
  tokens the item depends on. ✔
- **III. Accessible**: `ul`/`li`; each row's allergen, severity word, type and reactions are
  plain text inside the row; interactive rows are real `button`s; the show-more control carries
  `aria-expanded`; `aria-busy` while loading. ✔
- **IV. Clinical honesty**: the item displays the record; it does not infer severity, and
  "unknown" is never collapsed into "none". Demo data is fictional. ✔
- **V. Simplicity**: pure `sortAllergies`; no context, no provider. ✔

## Project Structure

```text
specs/003-allergy-list/{spec,plan,tasks}.md
apps/www/registry.json                              # + allergy-list
apps/www/registry/medkit/allergy-list/
├── allergy-list.tsx
└── allergy-list.test.tsx
apps/www/src/demos/allergy-list.tsx
apps/www/src/docs/registry.tsx                      # + manifest entry
packages/react/src/index.ts                         # + export
.changeset/allergy-list.md
```

## Design

- Types: `AllergyEntry { id?, allergen, category, type?, severity?, reactions?, onset?, note?,
verification?, recordedAt?, recordedBy? }`; `AllergyStatus = 'known' | 'none' | 'unknown'`.
- `AllergyList` props: `allergies`, `status` (default: `known` when there are entries, else
  `unknown`), `sort: 'severity' | 'none'`, `dense`, `max`, `onSelect`, `title` ("Allergies"),
  `actions`, `loading`, `loadingRows`, `recordedAt`/`recordedBy` (for the `none` statement),
  `...Card` props.
- `severityRank` table drives sort and labels; refuted entries sort last and lose prominence.
- Row visuals follow the vitals chart: hairline-ruled rows; life-threatening rows get the
  critical soft tint and a 3px left rule; severe rows get the abnormal left rule; the severity
  word is coloured with the same token. Moderate and mild: text only.
- Dense mode drops the `Card` and renders one line per entry: allergen, severity word,
  reactions truncated with the full text in `title`.
- `max`: hidden count is computed after sorting; the control reads "Show N more" / "Show less".
- `AllergyItem` is exported for consumers who lay rows out themselves.

## Complexity Tracking

None.
