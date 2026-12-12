# Implementation Plan: App shell

**Branch**: `020-app-shell` | **Date**: 2026-12-12 | **Spec**: [spec.md](spec.md)

## Summary

Seven registry items in a new `shell` category on shared navigation records in `medkit-utils`:
`app-sidebar` (sections design, base) with `app-sidebar-rail` and `app-sidebar-patient`;
`dashboard-shell` (sidebar design, base) with `dashboard-shell-topnav` and
`dashboard-shell-split`; and `stat-card`. The docs site gains `previewHeight` for full-height
previews and an "App shell" category.

## Technical Context

TypeScript strict, React 19; shadcn `sidebar` (+ `sheet`, `tooltip`, `separator`, `input`,
`skeleton`, `button`, `use-mobile`), `collapsible`, `dropdown-menu`, `breadcrumb`, `avatar`,
`badge`, `card`; `class-variance-authority`; `@medkit/medkit-utils`, `@medkit/medkit-theme`
(stat tones, allergy line); Vitest + Testing Library with a `matchMedia` stub in the test setup
(the sidebar's `useIsMobile` needs it).

## Constitution Check

- I: one file per item; vocabularies (`statToneLabel`, trend words) in the lib. ✔
- II: every piece is a shadcn primitive (`Sidebar*`, `Collapsible`, `DropdownMenu`,
  `Breadcrumb`, `Sheet`, `Tooltip`, `Card`, `Badge`, `Avatar`, `Skeleton`); cva maps; tokens
  only (`bg-sidebar`, `text-sidebar-foreground`, `medkit-*`). ✔
- III: landmarks (`nav`, `header`, `main`, `aside`), links/buttons from the primitives,
  `aria-current`, tooltips with accessible names, keyboard paths tested. ✔
- IV: no clinical content; the patient sidebar displays the record, states allergies
  explicitly. ✔
- V: no layout engine, no router coupling, no theme/notification widgets; the three shells
  share nothing but the lib types (no base component until a third shell needs it). ✔

## Project Structure

```text
specs/020-app-shell/{spec,plan,tasks}.md
apps/www/registry/medkit/lib/medkit.ts(.test.ts)           # NavItem, NavGroup, AppBrand, AppUser, Crumb, Stat + helpers
apps/www/registry/medkit/app-sidebar/                       # base, design "Sections"
apps/www/registry/medkit/app-sidebar-rail/                  # design "Rail"
apps/www/registry/medkit/app-sidebar-patient/               # design "Patient"
apps/www/registry/medkit/dashboard-shell/                   # base, design "Sidebar"
apps/www/registry/medkit/dashboard-shell-topnav/            # design "Top nav"
apps/www/registry/medkit/dashboard-shell-split/             # design "Split"
apps/www/registry/medkit/stat-card/
apps/www/src/demos/{app-sidebar,app-sidebar-rail,app-sidebar-patient,dashboard-shell,dashboard-shell-topnav,dashboard-shell-split,stat-card}.tsx
apps/www/src/docs/registry.tsx                              # category shell, previewHeight, 7 entries
apps/www/src/components/component-preview.tsx               # height prop → fill frame
apps/www/src/routes/components/$name.tsx, preview.$name.tsx # pass previewHeight, bare preview
apps/www/src/test/setup.ts                                  # matchMedia stub
apps/www/registry.json, packages/react/src/index.ts, .changeset/app-shell.md, README.md, ROADMAP.md
```

## Design

- **Lib**: `NavItem { id, label, href?, icon?: ComponentType<{ className?: string }>, badge?,
items?, disabled? }`, `NavGroup { id?, label?, items }`, `AppBrand`, `AppUser`, `Crumb`,
  `Stat`, `StatTone = 'neutral' | 'normal' | 'abnormal' | 'critical'`, `StatTrend`;
  `flattenNav(groups)`, `findNavItem(groups, id)`, `navGroupContains(group|item, id)`,
  `trendOf(delta)`, `formatDelta(delta, unit?)` (U+2212 minus), `formatStatValue(value)`,
  `statToneLabel`, `statTrendLabel`.
- **app-sidebar**: `Sidebar variant={sidebarVariant[look]} collapsible={collapsible}` with
  `data-slot="app-sidebar"`, `data-variant`, `data-dense`; header = brand (icon, name,
  tagline) as a `SidebarMenuButton size="lg"`; content = one `SidebarGroup` per group,
  `SidebarMenuButton asChild` → `<a href>` or `<button>`, `isActive`, `tooltip={label}`,
  `SidebarMenuBadge`; items with `items` → `Collapsible` (`defaultOpen` when containing
  `activeId`) with `SidebarMenuAction` chevron and `SidebarMenuSub`; footer = user
  `DropdownMenu` (avatar, name, role; `userMenu` items). `appSidebarVariants` cva holds the
  dense classes; the look maps onto the primitive's own variant prop.
- **app-sidebar-rail**: `Sidebar collapsible="none"` at `w-14`, `nav` of `Tooltip`-wrapped
  `SidebarMenuButton`s (`sr-only` label), `SidebarSeparator` between groups, brand icon top,
  user avatar bottom (menu). Looks: `default` (flush, border), `floating` (rounded card with
  margin), `plain` (no border or surface).
- **app-sidebar-patient**: header `Avatar` + name (`h2`) + "MRN · age · sex" `dl`-free line,
  allergy line (`ShieldAlert`/`ShieldCheck`, abnormal tone, names in `title`); content =
  sections menu with badges; footer = back `SidebarMenuButton` (`ArrowLeft`) and user menu.
  Looks: `default` | `floating` | `inset`.
- **dashboard-shell**: `SidebarProvider defaultOpen` → `{sidebar}` + `SidebarInset` (`main`)
  → `header` (`SidebarTrigger` aria-label "Toggle sidebar", `Separator`, `Breadcrumb` from
  `crumbs`, `h1` title, actions) + content `div`. `dashboardShellVariants`: `default` (flat),
  `inset` (content in a rounded, bordered `bg-background` panel on `bg-sidebar`, like shadcn's
  inset), `contained` (`max-w-6xl mx-auto`). Dense: header `h-12`, content `p-4`.
- **dashboard-shell-topnav**: `header` with brand link, `nav` (hidden below `md`), `Sheet`
  drawer trigger "Open menu" (visible below `md`), user `DropdownMenu`; optional second row
  with breadcrumbs/title/actions; `main`. Same three looks.
- **dashboard-shell-split**: as `dashboard-shell` plus a `div.flex` body: `aside`
  (`aria-label={listTitle}`, `lg:w-80`, border, scroll) and `main` (detail or placeholder).
- **stat-card**: `Card` (`role="region"` labelled by the label; `role="button"` + keyboard
  when `onSelect`), `CardHeader` → `CardDescription` label, `CardAction` tone `Badge`,
  `CardTitle` value + unit (`tabular-nums`), `CardContent` delta line (`TrendingUp`/`Down`/
  `Minus`, `sr-only` trend word, delta, label) and hint. `statCardVariants`: `default` |
  `plain` | `outline`; dense.
- **Docs**: `DocsItem.previewHeight?: number` → `ComponentPreview height` → `PreviewFrame fill`
  inside a fixed-height box; the preview route drops padding and uses `h-svh` for such items.

## Complexity Tracking

None.
