# Feature Specification: Theme presets

**Feature Branch**: `024-theme-presets`

**Created**: 2026-12-12

**Status**: Draft

**Input**: User description: "Theme presets for MedKit. Ship full-palette themes as registry theme items so one `npx shadcn add @medkit/theme-<name>` re-skins a whole app ... The npm package gets the generated preset stylesheets and a changeset." (full text in the conversation that created this spec)

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Re-skin an app with one command (Priority: P1)

A developer building on MedKit wants their app to look like a hospital's blue, a wellness
clinic's warm sand, or a neutral data tool, without designing a palette. They run one
install command for a preset and every component, shadcn's and MedKit's, follows in light
and dark mode. The clinical status colours stay exactly as they were.

**Why this priority**: it is the whole point of the feature and the value every other story
hangs off. The default palette as a preset also lets a plain shadcn project adopt the house
look in one step.

**Independent Test**: in a fresh shadcn project with one MedKit component, install
`theme-navy`; the component's primary actions, surfaces and focus ring turn navy, the status
colours are unchanged, and dark mode is navy too.

**Acceptance Scenarios**:

1. **Given** a project with the standard shadcn tokens, **When** the developer installs a
   preset, **Then** the base tokens for light and dark are replaced by the preset's values
   and no component file changes.
2. **Given** any preset installed, **When** a component shows a Normal, Abnormal or Critical
   status, **Then** the status colours are the clinical ones from the status token item, not
   a preset colour.
3. **Given** the four presets, **When** a developer reads their names and descriptions in the
   registry, **Then** each says what it is for (default house look, hospital blue, warm
   clinic, neutral data tool).
4. **Given** a developer who uses the npm package instead, **When** they import a preset's
   stylesheet, **Then** they get the same values the registry item ships.

---

### User Story 2 - Try a preset on the docs site before installing (Priority: P1)

A reader on the docs site wants to see what a preset looks like on real components before
choosing. On the Theming page they see each preset as a card with swatches, and a control
applies it to the whole docs site, component previews and fullscreen views included. The
choice sticks across pages and reloads, like the light/dark choice, with no flash of the
old palette, and a Default choice returns to the house palette. The header's theme menu
offers the same presets from any page.

**Why this priority**: a palette nobody can see is not chosen. Live preview turns the
registry list into a decision aid and uses what the dark mode work already built.

**Independent Test**: choose Navy on the Theming page, open a component page: the page and
the embedded preview are navy; reload: still navy with no teal frame first; open the header
menu and choose Default: teal again.

**Acceptance Scenarios**:

1. **Given** the Theming page, **When** the reader scrolls to Presets, **Then** every preset
   is a card showing its name, purpose, swatches of canvas, surface, primary and accent in
   the appearance currently in force, and its install command with a copy control.
2. **Given** a preset card, **When** the reader chooses to preview it, **Then** the whole site
   switches to that palette at once, including the embedded previews and the fullscreen
   view, and the card shows it is the one in force.
3. **Given** a preset in force, **When** the reader reloads or opens another page, **Then**
   the preset is still in force from the first paint.
4. **Given** a preset in force, **When** the reader switches light, dark or system, **Then**
   the preset's matching light or dark values apply.
5. **Given** the header theme menu, **When** opened, **Then** it lists Light, Dark and
   System and, separately, Default plus the presets, with the one in force marked.
6. **Given** a stored preset name that no longer exists, **When** the site loads, **Then** it
   uses the default palette and does not error.

---

### User Story 3 - Find presets where components are listed (Priority: P2)

A reader browsing the components sidebar or the all-components list sees a Theme group with
the presets, opens one, and lands on its documentation with the preset's card as the demo.

**Why this priority**: presets are registry items like any other and should be discoverable
the same way; small once the first two stories exist.

**Independent Test**: from the sidebar's Theme group open Navy; the page shows its card,
install command and description, and the sidebar search finds it by "navy" or "hospital".

**Acceptance Scenarios**:

1. **Given** the components sidebar, **When** the reader looks for presets, **Then** a Theme
   group lists the four presets in a fixed order with the default first.
2. **Given** a preset's docs page, **When** opened, **Then** it shows the preset card, its
   purpose, its install command and a note that status colours are unchanged.

---

### Edge Cases

- A stored preset that is unknown, empty or unreadable resolves to the default palette.
- Storage unavailable: the preview still works for the current page load.
- A preset previewed on the docs site must never leak into the Brand page's fixed swatches
  or screenshots that document the house palette; those show the default by design.
- Chart series colours: each preset supplies its own five, with the first equal to its
  primary.
- The preset's destructive colour must remain distinguishable from the critical status
  colour when both appear on one screen.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The registry MUST offer four theme presets, `theme-teal` (house default),
  `theme-navy`, `theme-warm` and `theme-slate`, each installable with one command, each
  depending on the clinical status token item.
- **FR-002**: A preset MUST define every base colour token for light and dark: background,
  foreground, card, popover, primary (with active and foreground), secondary, muted, accent,
  destructive, border, input, ring, five chart colours and the sidebar set.
- **FR-003**: A preset MUST NOT define or alter the six clinical status tokens, and MUST NOT
  change any component file.
- **FR-004**: Each preset's values MUST exist in exactly one source; the docs site's preset
  styling and the npm package's per-preset stylesheets MUST be generated from it, and an
  automated check MUST fail when any derived copy differs.
- **FR-005**: `theme-teal` MUST equal the docs site's current default tokens, so installing
  it reproduces the house look exactly.
- **FR-006**: In both modes, each preset MUST meet WCAG AA contrast (4.5:1) for foreground on
  background, card-foreground on card, primary-foreground on primary and muted-foreground on
  background; an automated check MUST enforce it.
- **FR-007**: Each preset's primary MUST be visibly distinct from the three status colours
  (a hue-distance floor enforced by an automated check, set so the house palette passes), so an action never reads as a status.
- **FR-008**: The npm package MUST ship one stylesheet per preset at a documented path, built
  from the same source, and the change MUST be recorded in a changeset.
- **FR-009**: The Theming page MUST have a Presets section with one card per preset: name,
  purpose, four swatches in the current appearance, install command with copy control, and a
  control that applies the preset to the site.
- **FR-010**: The site MUST remember the chosen preset like the light/dark choice, apply it
  from the first paint on every page including previews and fullscreen, and fall back to the
  default for a missing or unknown value.
- **FR-011**: The header theme menu MUST list Default and the presets as a second group with
  the current one marked, keyboard operable with accessible names.
- **FR-012**: Each preset MUST have a docs manifest entry in a Theme category so it appears
  in the sidebar, the all-components list and sidebar search, with the preset card as demo.
- **FR-013**: The Brand page MUST keep showing the house palette regardless of the previewed
  preset.

### Key Entities

- **Theme preset**: name, title, purpose, and a full set of base token values for light and
  dark. One of them is the default. Never includes status tokens.
- **Preset choice**: the reader's stored selection, default or a preset name; resolves to a
  palette together with the appearance (light/dark).

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: A developer re-skins an app in one command and under one minute, with zero
  component edits.
- **SC-002**: 100% of base tokens are defined for both modes in every preset; 0 differences
  between the source and any derived stylesheet.
- **SC-003**: Every preset passes the contrast and primary-distinctness checks in both modes.
- **SC-004**: On the docs site, applying a preset updates the page, embedded previews and
  fullscreen views within one second, and reloads show no frame in the previous palette.
- **SC-005**: Presets are reachable from the sidebar, the all-components list, the header
  menu and the Theming page; sidebar search finds each by name and purpose.

## Assumptions

- Four presets are enough for this release; more can follow the same path.
- Warm hues (red through yellow) belong to the status colours, so the warm preset is warm in
  its canvas and text (sand, cream, brown-grey) and takes a plum accent, not terracotta.
- Presets change the base palette only; fonts and radius stay as documented on the Theming
  page.
- The dark values of each preset are designed alongside its light values, not derived
  automatically.
- The preset preview on the docs site is a reading aid; it does not generate code beyond the
  install command.
- The npm package's existing default stylesheet remains and equals the teal preset.
