# Implementation Plan: Component variants (patient table first)

**Branch**: `004-table-variants` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

## Summary

Give `patient-table` a `variant` prop backed by an exported `cva` map
(`patientTableVariants`) with `default`, `plain`, `striped` and `grid`, plus a `dense` boolean,
and write the pattern into the `ui-design` skill as the house rule for every item that needs
more than one look.

## Technical Context

**Primary Dependencies**: `class-variance-authority` (already a dependency of the shadcn
`button` primitive and of `@joemark0008/medkit`), shadcn `table`, `toggle`, `toggle-group`
(demo only)
**Testing**: Vitest + React Testing Library
**Constraints**: default look unchanged; tokens only; variants cosmetic only

## Constitution Check

- **I. You own the code**: all looks in one map at the top of the file; a consumer edits or
  deletes keys in place. ✔
- **II. Build on shadcn**: `cva` + `VariantProps`, the same mechanism as `buttonVariants`;
  row-level classes use Tailwind `even:` so shadcn's `hover:` and `data-[state=selected]`
  keep precedence. ✔
- **III. Accessible**: no change to roles or keyboard handling; one test runs every variant
  through the same accessible queries. ✔
- **IV. Clinical honesty**: dense mode hides avatar, sex and date of birth only; MRN, name,
  age, allergies and status always stay. ✔
- **V. Simplicity**: no shared "table variants" lib until a second table item exists; the
  convention is a rule in the skill, not an abstraction. ✔

## Project Structure

```text
specs/004-table-variants/{spec,plan,tasks}.md
apps/www/registry.json                                   # dependencies: cva; description
apps/www/registry/medkit/patient-table/patient-table.tsx # patientTableVariants, variant, dense
apps/www/registry/medkit/patient-table/patient-table.test.tsx
apps/www/src/demos/patient-table.tsx                     # look switch + dense toggle
apps/www/src/docs/registry.tsx                           # props, usage, description
.claude/skills/ui-design/SKILL.md                        # rule 10 + checklist line
.changeset/patient-table-variants.md
README.md
```

## Design

- `patientTableVariants = cva('relative w-full', { variants: { variant: {...}, dense: {...} } })`.
  Root classes per variant; `grid` adds `[&_thead_tr]:bg-muted/40` and `border-r` on all but
  the last cell of each row.
- `rowVariant: Record<PatientTableVariant, string>` holds per-row classes (`striped`:
  `even:bg-muted/40`). Kept on the row rather than as a root descendant selector so its
  specificity equals shadcn's `hover:` and `data-[state=selected]:` classes, which come later
  in the stylesheet and therefore win.
- `dense`: root gets `text-xs [&_td]:py-1 [&_th]:h-8`; the avatar, sex line and date-of-birth
  line are not rendered.
- Root: `data-variant`, `data-dense`, `aria-busy` as before; `className` merged last.
- Demo: `ToggleGroup` for the look, `Toggle` for dense, above the existing interactive table.

## Complexity Tracking

None.
