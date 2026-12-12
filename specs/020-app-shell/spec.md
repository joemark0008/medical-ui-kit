# Feature Specification: App shell (sidebars, dashboard shells, stat card)

**Feature Branch**: `020-app-shell`

**Created**: 2026-12-12

**Status**: Implemented

**Input**: User description: "add component different styles of sidebars and dashboards styles" → agreed scope: an `app-sidebar` on the shadcn sidebar primitive with looks (sidebar / floating / inset) and designs (sections, icon rail, patient-context), a `dashboard-shell` (sidebar + header + content) with layout designs (sidebar, top nav, split) and a `stat-card` for KPI tiles.

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Navigate a clinical application from a sidebar (Priority: P1)

A clinician or clerk opens a MedKit-based application and needs the primary navigation in
the place every application puts it: a sidebar with the product name, grouped links with
icons (Patients, Schedule, Results, Orders, Reports, Settings), counts on links that have
work waiting, nested links under a section, the signed-in user at the bottom with a menu,
and a way to collapse the sidebar to icons on a desktop and open it as a drawer on a phone.
The same sidebar comes in three looks (flush, floating, inset) and a dense mode.

**Why this priority**: every application built on the kit needs this first; without it the
clinical components have nowhere to live.

**Independent Test**: render the sidebar with two groups, one nested section, one badge and a
user; check every link is a link or button with its label, the active one is marked, the
badge text is present, the nested section opens and closes, the user menu opens with the
keyboard, and the look switch changes only data attributes and classes.

**Acceptance Scenarios**:

1. **Given** groups of navigation items, **When** the sidebar renders, **Then** each group has
   its label and each item is a link (when it has an `href`) or a button, named by its label,
   with its icon hidden from assistive technology.
2. **Given** an `activeId`, **When** the sidebar renders, **Then** that item is marked current
   (`aria-current="page"`) and visually highlighted.
3. **Given** an item with sub-items, **When** it renders, **Then** it is a collapsible section
   that is open when it contains the active item, and toggles with click and keyboard.
4. **Given** a `badge` on an item, **When** it renders, **Then** the count is shown next to the
   label and read with it.
5. **Given** a `user`, **When** the footer renders, **Then** it shows avatar, name and role and
   opens a menu of `userMenu` items on activation.
6. **Given** `onNavigate`, **When** an item is activated, **Then** the handler receives the
   item; links keep their `href` so a router or full navigation still works.
7. **Given** each look (`default`, `floating`, `inset`), **When** the sidebar renders, **Then**
   the items, groups, user and behaviour are identical and only surfaces and spacing change;
   the root reports `data-variant` and `data-dense`.

---

### User Story 2 - Pick a sidebar design for the screen (Priority: P2)

Some screens want a narrow icon rail that never expands (a monitor wall, a kiosk, a tablet in
landscape); the patient chart wants a sidebar that is about the patient: identity at the top,
then the chart's sections with counts, and a way back to the list. These are different
designs on the same navigation records.

**Why this priority**: the clinical screens the kit targets (chart, board, worklist) differ in
how much room navigation may take.

**Independent Test**: render the rail with five items and check each is an icon control with
an accessible name and a tooltip, the active one marked; render the patient sidebar with a
fictional patient and six sections and check identity (name, MRN, age, sex), the allergy
line, the section counts and the back control.

**Acceptance Scenarios**:

1. **Given** the rail design and items, **When** it renders, **Then** each item is an
   icon-only link or button whose accessible name is the label, with the label in a tooltip
   on hover and focus, and the active item marked current.
2. **Given** the rail with a brand and a user, **When** it renders, **Then** the brand icon is
   at the top and the user's avatar at the bottom, both with accessible names.
3. **Given** the patient design with a patient, **When** it renders, **Then** the header shows
   avatar, name, MRN, age and sex, and an allergy line that reads "No known allergies", "N
   allergies" (with the abnormal treatment and the names on hover) or nothing when
   allergies are not recorded.
4. **Given** sections with counts, **When** they render, **Then** each is a link or button
   named by its label with the count read with it; the active section is current.
5. **Given** `onBack`, **When** the back control is activated, **Then** the handler runs; the
   control's label defaults to "Back to patients" and can be changed.

---

### User Story 3 - Lay out a dashboard page (Priority: P1)

A product team assembles a page: the sidebar on the left, a header with the sidebar toggle,
breadcrumbs, a page title and page actions, and the content below. The same page can be laid
out with a top navigation bar instead of a sidebar (for a small application or a public
portal), or as a split view with a list pane and a detail pane (worklist on the left, chart on
the right). Content is whatever the team puts in: stat tiles, tables, cards from the kit.

**Why this priority**: the shell is what turns components into a product; every demo of the
kit's components needs a page to sit on.

**Independent Test**: render the sidebar shell with a sidebar, breadcrumbs, a title, actions
and content and check the landmarks (navigation, banner header, main), the breadcrumb trail,
the toggle button, and that content is inside `main`; render the top-nav and split designs and
check their landmarks and panes.

**Acceptance Scenarios**:

1. **Given** the sidebar shell with breadcrumbs, title, actions and children, **When** it
   renders, **Then** there is one `main` landmark containing the children, a header with a
   "Toggle sidebar" button, a breadcrumb navigation whose last crumb is the current page, the
   title as the page heading and the actions at the end of the header.
2. **Given** no breadcrumbs or title, **When** it renders, **Then** the header still shows the
   toggle and actions and no empty breadcrumb navigation.
3. **Given** the top-nav design with a brand, items, a user and children, **When** it renders,
   **Then** the header holds the brand, a navigation landmark with the items (active one
   current), a user menu, and on narrow screens a "Open menu" button that opens the items in a
   drawer; the children are in `main`.
4. **Given** the split design with a list pane and children, **When** it renders, **Then**
   there is a complementary pane labelled by the list title holding the list, and the detail
   in `main`; with no detail an "Select an item" placeholder is shown.
5. **Given** each shell look (`default`, `inset`, `contained`), **When** it renders, **Then**
   the landmarks and content are identical and only surfaces, radii and widths change.

---

### User Story 4 - Show a number that matters (Priority: P2)

A dashboard tile shows one figure: patients on the ward, beds free, results pending, mean
wait time; with its unit, how it changed since a reference ("+4 since yesterday") and, when
the figure deserves attention, a tone in words (Attention, Critical). A tile can be a link
to the detail.

**Why this priority**: every dashboard starts with a row of these; the kit should not leave
teams to hand-roll them.

**Independent Test**: render four tiles (neutral, normal, abnormal, critical) and check label,
value, unit, delta text, trend word and tone word; render one with `onSelect` and check it is
a button; render loading and check placeholders.

**Acceptance Scenarios**:

1. **Given** a stat with label, value and unit, **When** the tile renders, **Then** the label is
   the tile's heading, the value is prominent with its unit, and the tile is labelled by the
   label for assistive technology.
2. **Given** a delta and a delta label, **When** it renders, **Then** the delta shows with its
   sign ("+4", "−2.5"), a trend icon, and the trend in words ("up", "down", "no change") for
   assistive technology, followed by the delta label.
3. **Given** a tone other than neutral, **When** it renders, **Then** a badge with the tone's
   word and colour appears; neutral shows no badge.
4. **Given** `onSelect`, **When** the tile is clicked or activated with the keyboard, **Then**
   the handler receives the stat; without it the tile is static.
5. **Given** `loading`, **When** it renders, **Then** placeholders replace the value and delta
   and the tile is marked busy.

---

### Edge Cases

- An item with sub-items and an `href` is a link that also toggles its section only through
  the chevron control, so navigation and expansion are separate controls.
- Items marked `disabled` are rendered disabled (not focusable targets of navigation).
- A badge of `0` is not shown.
- Nested items are supported one level deep; deeper levels are flattened under the nearest
  section.
- The rail has no groups: separators mark group boundaries when `groups` are passed.
- The patient sidebar with no `sections` shows only identity and the back control.
- A breadcrumb with no `href` is plain text; the last crumb is always the current page.
- The split design on narrow screens stacks the list above the detail.
- A stat value that is a string ("12 min") is shown verbatim; a number is formatted with
  thousands separators; `delta` of `0` reads "no change".

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The shared lib MUST define `NavItem` (id, label, href?, icon?, badge?, items?,
  disabled?), `NavGroup` (id?, label?, items), `AppBrand` (name, tagline?, icon?), `AppUser`
  (name, role?, email?, avatarUrl?), `Crumb` (label, href?), `Stat` (id?, label, value, unit?,
  delta?, deltaLabel?, trend?, tone?, hint?), with helpers `flattenNav`, `findNavItem`,
  `trendOf`, `formatDelta`, `formatStatValue` and the `statToneLabel` vocabulary.
- **FR-002**: `app-sidebar` MUST render groups of items as the shadcn sidebar, with links for
  items that have `href` and buttons otherwise, icons hidden from assistive technology,
  `aria-current="page"` on the active item, counts as badges, one level of collapsible
  sub-items (open when containing the active item), a brand header and a user footer with a
  menu; it MUST accept `onNavigate`, `activeId`, `collapsible` (`icon` | `offcanvas` | `none`),
  `variant` (`default` | `floating` | `inset`) from an exported `appSidebarVariants` map and
  `dense`, and MUST carry `data-variant` and `data-dense` on the root.
- **FR-003**: `app-sidebar-rail` MUST render a fixed narrow rail of icon-only items with
  accessible names and tooltips, the active item current, separators between groups, a brand
  icon and a user avatar; same `variant`/`dense`/`onNavigate`/`activeId` contract.
- **FR-004**: `app-sidebar-patient` MUST render the shared `Patient` identity (avatar, name,
  MRN, age, sex), an allergy line with explicit "No known allergies", "N allergies" (abnormal
  treatment, names on hover) or nothing when not recorded, a list of sections with counts, a
  back control (`onBack`, `backLabel`) and the user footer; same contract.
- **FR-005**: `dashboard-shell` MUST render the sidebar provider, the given sidebar, a header
  (toggle button named "Toggle sidebar", breadcrumb navigation, page heading, actions) and a
  `main` landmark with the children; `variant` (`default` | `inset` | `contained`) from
  `dashboardShellVariants`, `dense`, `defaultOpen`.
- **FR-006**: `dashboard-shell-topnav` MUST render a header with brand, a navigation landmark
  of items (active current), a user menu, a drawer for the items below the `md` breakpoint
  named "Open menu", an optional breadcrumb/title/actions row and a `main` landmark.
- **FR-007**: `dashboard-shell-split` MUST render the provider, optional sidebar, header, a
  complementary pane labelled by `listTitle` with the list and a `main` with the detail or a
  placeholder; the pane stacks above the detail below `lg`.
- **FR-008**: `stat-card` MUST render label (heading), value with unit, delta with sign, trend
  icon and trend word, delta label, hint, tone badge in words for non-neutral tones,
  `onSelect` (button role, keyboard), `loading`; `variant` (`default` | `plain` | `outline`)
  from `statCardVariants` and `dense`.
- **FR-009**: Every item MUST use theme tokens only; tones use the `medkit-theme` colours with
  words; no status by colour alone.
- **FR-010**: The docs site MUST show full-height shell previews: a `previewHeight` on a
  manifest entry fixes the frame height and removes the preview padding.
- **FR-011**: Demo data MUST be fictional; the dashboard demos compose existing kit items
  (patient table, patient cards, stat cards).
- **FR-012**: Each item ships with tests, a registry entry, a docs page with a look switch,
  an npm export and a changeset; the three sidebar items and the three shell items are
  design families (`designOf`) in the docs manifest, in a new "App shell" category.

### Key Entities

- **NavItem / NavGroup**: navigation records shared by the sidebars and the top nav.
- **AppBrand / AppUser**: the product and the signed-in person.
- **Crumb**: a breadcrumb step.
- **Stat**: one KPI with tone and delta.
- **Patient**: existing shared record, used by the patient sidebar.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: A team assembles a page with sidebar, header, breadcrumbs and content from the
  docs usage snippet in under five minutes with no custom CSS.
- **SC-002**: Every navigation control in every sidebar design is reachable and operable by
  keyboard alone, with a visible focus ring.
- **SC-003**: The rail fits five items, brand and user in a 3.5rem column; the patient
  sidebar fits identity, allergy line and six sections in 560px of height at the dense setting.
- **SC-004**: Tones on stat tiles are correctly named by 100% of readers in a monochrome
  rendering.
- **SC-005**: Every item installs from the registry into a fresh shadcn project with no manual
  edits and passes the automated accessibility assertions.

## Assumptions

- Items link with plain `href`; a router integration is the consumer's by wrapping or by
  `onNavigate` with `preventDefault`.
- The sidebar items need the shadcn `SidebarProvider`; `dashboard-shell` and
  `dashboard-shell-split` provide it, `dashboard-shell-topnav` does not need it.
- Tooltips in the rail use the shadcn tooltip primitive, which provides its own provider.
- The split pane width is fixed at 20rem on `lg` and up; resizing is out of scope.
- No theme toggle, notifications or search are built into the shells; the `actions` slot
  takes them.
