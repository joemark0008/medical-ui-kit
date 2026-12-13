---
name: ui-design
description: >-
  House rules for building MedKit registry items and their docs pages (shadcn/ui on Tailwind 4).
  Use before adding or changing any component under apps/www/registry, its demo, or the docs
  site's look. Covers item anatomy, theming tokens, states, accessibility and the review
  checklist.
---

# UI design for MedKit items

The constitution (`.specify/memory/constitution.md`) wins on any conflict. This skill answers
"how should it look and behave" for MedKit specifically. The official `shadcn` skill
(`.claude/skills/shadcn/`) holds the general shadcn/ui rules (composition, styling, forms, icons,
CLI, registry authoring): follow both; where its commands say `npx shadcn@latest`, use the pinned
`npx shadcn@4.24.1`.

## Workflow for a new item

1. **Spec it** (purpose, the clinical screen it belongs to, props, states) via Spec Kit.
2. **Collect primitives.** Check `apps/www/src/components/ui/`. Add missing shadcn components with
   the `shadcn` MCP server (`.mcp.json`) or `npx shadcn@4.24.1 add <name>` run in `apps/www`.
   Never hand-write an imitation of a catalog component.
3. **Create the item** at `apps/www/registry/medkit/<item>/<item>.tsx` with a colocated
   `<item>.test.tsx`. Imports allowed: `@/components/ui/*`, `@/lib/utils`, `@/lib/medkit`,
   `@/components/<other-medkit-item>`, npm packages.
4. **Register it** in `apps/www/registry.json` (`registryDependencies`: primitives by bare name,
   MedKit items as `@medkit/<name>`).
5. **Document it**: demo in `apps/www/src/demos/<item>.tsx`, entry in
   `apps/www/src/docs/registry.tsx` (description, dependsOn, usage, props).
6. Run the checklist below; then `npm run lint`, `typecheck`, `test`, `build`.

## Rules

1. **Props mirror the clinical object.** Take a typed object (`patient`, `vital`, `medication`)
   plus a few presentational props; avoid dozens of flat props. Export the prop types.
2. **Forward the rest.** Root element spreads `...props` and merges `className` with `cn`.
   Add `data-slot="<item>"` on the root.
3. **Tokens only.** Surfaces `bg-card`/`bg-muted`, text `text-foreground`/`text-muted-foreground`,
   status `text-medkit-normal|abnormal|critical` (and `bg-…/10` tints). No hex, no palette
   classes, no `oklch()` in components.
4. **Status needs words.** Every colour-coded state also carries text or an icon with an
   accessible name ("High", "Critical"), never colour alone.
5. **Semantics first.** Identity headers are `section` with `aria-label`; lists are `ul`/`li`;
   key–value facts are `dl`; tabular data is `table`. Interactive parts come from shadcn
   (`Button`, `Tabs`, `DropdownMenu`), never raw `<button>`/`<div onClick>`.
6. **States.** Items that display fetched data accept `loading`/`error`/empty props or render
   sensibly with empty arrays ("No known allergies"), never a blank box.
7. **Dates and ages** go through `@/lib/medkit` (`formatDate`, `formatAge`), computed in UTC, and
   accept a `now` prop so tests and snapshots are stable.
8. **Fictional data** in demos and tests: Filipino and generic names are fine, but never
   anything copied from a real record.
9. **shadcn conventions** from the `shadcn` skill apply: `gap-*` not `space-*`, `size-*` for
   equal dimensions, `data-icon` on icons inside `Button`, `Skeleton` for loading, `Badge` for
   status, full `Card` composition (`CardHeader`/`CardTitle`/`CardAction`/`CardContent`).
10. **Variants, the shadcn way.** When an item needs more than one look (a patient table as a
    framed card, a plain embed, zebra rows, a grid), express it as a `variant` prop backed by a
    `cva` map exported as `<item>Variants` (like `buttonVariants`), typed with `VariantProps`,
    with `default` = the house look. Put `data-variant` on the root. A variant changes surfaces,
    rules and spacing only: columns, copy, semantics and behaviour stay identical, and every
    variant passes the same tests. Density is a separate boolean `dense` (as in `allergy-list`),
    never a variant. Add a variant by adding a key to the map; the docs demo offers a switch so
    each look is visible. Reference: `patient-table`.
11. **Designs, three levels.** Same structure, different skin: a `variant` (rule 10). Same
    data, different arrangement, mostly shared code: a `layout` prop in the same file. A
    genuinely different design (other structure, sub-parts or interactions): a **separate
    item** named `<component>-<design>` (`patient-table-cards`), the way shadcn ships
    `sidebar-01…16`. The designs share their record type from `@/lib/medkit` (`Patient`), so a
    consumer swaps designs without reshaping data; each design has its own folder, tests,
    demo, `registry.json` entry, npm export and changeset, plus its own `variant`/`dense`.
    In `src/docs/registry.tsx` set `designOf: '<base>'` and `design: '<Label>'` (and `design`
    on the base): the base page then shows a Designs switcher (`/components/<base>?design=<name>`); designs get no page or sidebar entry of their own.
    Reference: `patient-table` + `patient-table-cards`.

## Review checklist

- [ ] Renders from a minimal typed object; extra props forwarded; `className` merged.
- [ ] Only shadcn primitives and theme tokens; status states have a text/icon cue.
- [ ] Tests use `getByRole`/`getByLabelText`; keyboard path covered for interactive items.
- [ ] Empty/loading/error handled.
- [ ] Looks are `variant` keys in an exported `cva` map; density is `dense`; all variants share
      the same tests.
- [ ] A different design is a separate `<component>-<design>` item on the shared record type,
      with `designOf` in the docs manifest.
- [ ] `registry.json`, docs manifest, demo and tests present; `npm run build` emits
      `public/r/<item>.json`.
- [ ] Demo data fictional; copy makes no clinical claim.
