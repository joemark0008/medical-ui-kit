# Implementation Plan: Bed Board

**Branch**: `017-bed-board` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

## Summary

A `bed-board` registry item (category workflow): a unit's beds as a grid of tiles grouped by
bay, on the shadcn `Card`. Status as icon and word, patient identity, a dense `TriageBadge`,
length of stay and flags; counts in the header. The `Bed` record and helpers go into
`medkit-utils` for later unit lists.

## Technical Context

TypeScript strict, React 19; shadcn `badge`, `card`, `skeleton`; `@medkit/triage-badge`;
`class-variance-authority`; `@medkit/medkit-utils`; Vitest + Testing Library. Tokens only;
status in words; fictional data; one file.

## Constitution Check

- I: one file, vocabulary tables at the top and in `medkit-utils`. ✔
- II: `Card` composition, `Badge`, `Skeleton`, `TriageBadge`; cva looks; tokens only. ✔
- III: region named by the title, lists named by bay headings, tiles as `li`, selectable tiles
  as `button`s; tests through `getByRole`. ✔
- IV: the status is the record's; LOS is presentation. ✔
- V: grouping and counting are small helpers; no drag and drop, no filters. ✔

## Project Structure

```text
specs/017-bed-board/
apps/www/registry/medkit/lib/medkit.ts(.test.ts)        # + Bed, BedStatus, helpers
apps/www/registry/medkit/bed-board/bed-board(.test).tsx
apps/www/src/demos/bed-board.tsx
apps/www/src/docs/registry.tsx, apps/www/registry.json, packages/react/src/index.ts
.changeset/bed-board.md, README.md, ROADMAP.md
```

## Design

- `bedBoardVariants = cva('gap-3', { variant: { default, plain, outline }, dense: { true:
smaller card spacing and `--bed-min: 8.5rem`, false: `--bed-min: 11rem` } })`; the grid is
  `grid-cols-[repeat(auto-fill,minmax(var(--bed-min),1fr))]`.
- `BedTile` (`li`): label row with the status icon + word; patient block (name; sex letter +
  age; MRN unless dense); triage badge + LOS row; flags; note. `onSelect` wraps the body in a
  `button`. Empty beds get a dashed border; cleaning and blocked a muted surface.
- `BedBoard`: `Card role="region"` labelled by the title, summary line from
  `summarizeBedsLine`, one `section` + `h4` + `ul` per bay from `groupBeds(beds, bays)`.

## Complexity Tracking

None.
