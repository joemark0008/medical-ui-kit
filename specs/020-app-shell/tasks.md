# Tasks: App shell

**Input**: `specs/020-app-shell/spec.md`, `plan.md`

## Phase 1: Setup

- [x] T001 Add shadcn `sidebar`, `collapsible`, `dropdown-menu`, `breadcrumb` (+ `sheet`,
      `tooltip`, `separator`, `use-mobile`) to `apps/www/src/components/ui/`
- [x] T002 `matchMedia` stub in `apps/www/src/test/setup.ts`; `previewHeight` in
      `apps/www/src/docs/registry.tsx`, `apps/www/src/components/component-preview.tsx`,
      `apps/www/src/routes/components/$name.tsx`, `apps/www/src/routes/preview.$name.tsx`;
      `shell` category

## Phase 2: Foundational

- [x] T003 Nav, brand, user, crumb and stat records and helpers in
      `apps/www/registry/medkit/lib/medkit.ts` + tests in `medkit.test.ts`

## Phase 3: User Story 1 - app-sidebar (P1)

- [x] T004 [US1] `AppSidebar` in `apps/www/registry/medkit/app-sidebar/app-sidebar.tsx`:
      groups, links/buttons, active, badges, collapsible sub-items, brand, user menu,
      `appSidebarVariants`, `dense`, `collapsible`
- [x] T005 [US1] Tests in `apps/www/registry/medkit/app-sidebar/app-sidebar.test.tsx`

## Phase 4: User Story 3 - dashboard shells (P1)

- [x] T006 [US3] `DashboardShell` in
      `apps/www/registry/medkit/dashboard-shell/dashboard-shell.tsx` + tests
- [x] T007 [P] [US3] `DashboardShellTopnav` in
      `apps/www/registry/medkit/dashboard-shell-topnav/dashboard-shell-topnav.tsx` + tests
- [x] T008 [P] [US3] `DashboardShellSplit` in
      `apps/www/registry/medkit/dashboard-shell-split/dashboard-shell-split.tsx` + tests

## Phase 5: User Story 2 - sidebar designs (P2)

- [x] T009 [P] [US2] `AppSidebarRail` in
      `apps/www/registry/medkit/app-sidebar-rail/app-sidebar-rail.tsx` + tests
- [x] T010 [P] [US2] `AppSidebarPatient` in
      `apps/www/registry/medkit/app-sidebar-patient/app-sidebar-patient.tsx` + tests

## Phase 6: User Story 4 - stat-card (P2)

- [x] T011 [US4] `StatCard` in `apps/www/registry/medkit/stat-card/stat-card.tsx` + tests

## Phase 7: Ship

- [x] T012 [P] Seven demos in `apps/www/src/demos/` (shells compose the sidebars, stat cards
      and existing patient items)
- [x] T013 [P] Seven entries in `apps/www/registry.json`; seven manifest entries with
      `designOf`/`design` and `previewHeight` in `apps/www/src/docs/registry.tsx`
- [x] T014 [P] Exports in `packages/react/src/index.ts`; `.changeset/app-shell.md`; README
      rows; ROADMAP section
- [x] T015 Gates: lint, format, typecheck, tests, `registry:build`, `packages/react` build;
      screenshots of the shell previews

## Dependencies

- T002, T003 → everything. T004 → T006/T008/T012 (shells' demos use the sidebar). T009, T010
  after T004 (same patterns). T012–T014 after all items; T015 last.
