# Implementation Plan: Triage Badge

**Branch**: `007-triage-badge` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

## Summary

A `triage-badge` registry item (category workflow): an inline acuity badge for ED boards, triage
queues and worklists. It shows the triage level as its number and word ("3 Urgent"), never colour
alone, using the `medkit-theme` status tokens: levels 1-2 critical, 3 abnormal, 4-5 normal. The
level vocabulary (`TriageLevel`, `triageLevels`, `triageLevelLabel`, `triageLevelStatus`) goes
into `medkit-utils` so later workflow items (bed board, worklists) reuse it. `variant`
(`default`, `solid`, `outline`) from an exported `triageBadgeVariants` map, `dense`, `showLabel`,
and a `scale` override with a `name` for local vocabularies.

## Technical Context

**Language/Version**: TypeScript strict, React 19
**Primary Dependencies**: shadcn `badge`; `class-variance-authority`; `@medkit/medkit-utils`
(`triageLevelLabel`, `triageLevelStatus`); `@medkit/medkit-theme` tokens
`medkit-normal|abnormal|critical` and their `-soft` tints
**Testing**: Vitest + React Testing Library
**Constraints**: theme tokens only; number and word always in the accessible name; no interaction
of its own; one file under ~120 lines; fictional demo data

## Constitution Check

- **I. You own the code**: one small file; tone classes per variant in one map at the top;
  the words and the level-to-status mapping in `medkit-utils` tables. ✔
- **II. Build on shadcn**: `Badge` (`variant="outline"` as the base so the primitive's own
  colours do not fight the status tones), `cva` like `buttonVariants`, tokens only. The `solid`
  look uses `bg-medkit-*` with `text-background` for contrast; no palette class. ✔
- **III. Accessible**: the badge text reads "Triage level 3, Urgent" through `sr-only` spans
  ("Triage level ", ", ") around the visible number and word; `title="ESI level 3, Urgent"`
  carries the scale; `showLabel=false` moves the word into `sr-only`. No `aria-label` (see
  research). Tests use `getByTitle`/`getByText` and `toHaveTextContent`. ✔
- **IV. Clinical honesty**: the badge shows the level it is given; the status mapping is a
  presentation default documented as such. ✔
- **V. Simplicity**: no loading state (a single badge has no async data), no onSelect, no
  icon; the status mapping is a six-line table. ✔

## Project Structure

```text
specs/007-triage-badge/{spec,plan,research,data-model,quickstart,tasks}.md, contracts/
apps/www/registry.json                              # + triage-badge; medkit-utils description
apps/www/registry/medkit/lib/medkit.ts              # + TriageLevel, triageLevels, triageLevelLabel, triageLevelStatus
apps/www/registry/medkit/lib/medkit.test.ts         # + tests
apps/www/registry/medkit/triage-badge/
├── triage-badge.tsx
└── triage-badge.test.tsx
apps/www/src/demos/triage-badge.tsx                 # five levels, look switch, dense toggle, worklist, custom scale
apps/www/src/docs/registry.tsx                      # + manifest entry (category workflow)
packages/react/src/index.ts                         # + export
.changeset/triage-badge.md
README.md                                           # + row, status count
ROADMAP.md                                          # triage-badge → live
```

## Design

- `medkit-utils`:
  - `export type TriageLevel = 1 | 2 | 3 | 4 | 5`
  - `export const triageLevels: readonly TriageLevel[] = [1, 2, 3, 4, 5]`
  - `export const triageLevelLabel: Record<TriageLevel, string>` = ESI words.
  - `export type TriageStatus = 'critical' | 'abnormal' | 'normal'`
  - `export const triageLevelStatus: Record<TriageLevel, TriageStatus>` = {1: critical, 2:
    critical, 3: abnormal, 4: normal, 5: normal}.
- `triage-badge.tsx`:
  - `export interface TriageScale { name?: string; labels?: Partial<Record<TriageLevel, string>> }`
  - `triageBadgeVariants = cva('gap-1 font-semibold tabular-nums', { variants: { variant: {
default, solid, outline }, status: { critical, abnormal, normal } (text + border colour),
dense: { true: 'h-4 px-1.5 text-[0.625rem]', false: '' } }, compoundVariants: [default ×
status → soft tint; solid × status → fill, full border, text-background] })`. `outline` is
    the status axis alone. `variant` and `status` stay orthogonal, so the exported map takes
    `{ variant, status, dense }`.
  - Root: `<Badge variant="outline" data-slot="triage-badge" data-variant data-dense
data-level data-status title={`${name} level ${level}, ${word}`}
className={cn(triageBadgeVariants(...), className)} {...props}>` with children
    `<span className="sr-only">Triage level </span><span>{level}</span><span className="sr-only">, </span>`
    and `<span className={showLabel ? undefined : 'sr-only'}>{word}</span>`.
  - `TriageBadgeProps = Omit<ComponentProps<'span'>, 'children'> & { level: TriageLevel;
scale?: TriageScale; showLabel?: boolean; variant?: TriageBadgeVariant; dense?: boolean }`.
- Demo: a grid of the five levels per variant row (`ToggleGroup` for the look applies to a
  main strip; a second strip shows all three looks at once for comparison), a dense `Toggle`,
  a four-row worklist `Table` with a dense badge in an "Acuity" column, and a Manchester
  Triage System example with `scale`.

## Complexity Tracking

None.
