# Feature Specification: Theming docs page and dark mode toggle

**Feature Branch**: `023-theming-docs-dark-mode`

**Created**: 2026-12-12

**Status**: Draft

**Input**: User description: "Theming docs page and dark mode toggle for the docs site. Add a "Theming" page under /docs that explains how a consumer re-themes MedKit components: the two token layers (standard shadcn tokens and the medkit-theme clinical status tokens), overriding colours in CSS, changing fonts via --font-sans/--font-mono, the radius scale, dark mode via the .dark class, and how the npm theme.css relates to the registry. The page includes copyable CSS snippets and a token reference table (name, role, light and dark default). Add a light/dark/system toggle to the site header that applies the .dark class, persists the choice in localStorage, follows the OS preference by default without a flash of the wrong theme, and also applies to the preview and fullscreen iframe pages so component demos can be seen in dark mode. Link the Theming page from the components sidebar "Getting started" group and the header Docs nav."

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Learn how to re-theme MedKit (Priority: P1)

A developer who has installed one or more MedKit items wants their app to use their own brand
colour, fonts and corner radius, and to work in dark mode. They open the Theming page in the
docs, read how the two token layers fit together, copy the snippet that matches what they
want to change, paste it into their own stylesheet and see every MedKit component follow.

**Why this priority**: Theming is the first question every adopter asks after installation,
and today the docs do not answer it. Without this page, the only way to learn the token names
is to read component source.

**Independent Test**: Open `/docs/theming`, follow the "change the primary colour" snippet in
a fresh consumer project, and confirm that a MedKit component picks up the new colour with no
component code touched.

**Acceptance Scenarios**:

1. **Given** a reader on the docs site, **When** they open the Theming page, **Then** they see
   sections, in order, for: the two token layers, overriding colours, changing fonts, the radius
   scale, dark mode, and how the npm stylesheet relates to the registry.
2. **Given** the Theming page, **When** the reader looks at any snippet, **Then** a single
   control copies the whole snippet to the clipboard and confirms it did.
3. **Given** the Theming page, **When** the reader scrolls to the token reference, **Then**
   every token the components use is listed with its name, its role in plain words, and its
   light and dark default values, with a swatch of each.
4. **Given** the Theming page, **When** the reader looks for a token used in a status colour,
   **Then** the reference tells them which registry item provides it and that status colours
   must be paired with a non-colour cue.

---

### User Story 2 - Switch the docs site between light, dark and system (Priority: P1)

A reader wants to check how MedKit looks in dark mode. They choose Dark from a control in the
site header; the whole site, including every component preview, switches immediately. Their
choice is remembered on later visits. If they choose System, the site follows the operating
system setting and changes live when that setting changes.

**Why this priority**: Dark tokens already exist but cannot be seen anywhere, so neither
maintainers nor adopters can review them. The toggle is also what makes the Theming page's
dark-mode section demonstrable.

**Independent Test**: Choose Dark in the header, reload, confirm the page loads dark with no
light flash, open a component page and confirm its preview and its fullscreen view are dark.

**Acceptance Scenarios**:

1. **Given** a first visit with no stored choice, **When** the OS prefers dark, **Then** the
   site renders dark from the first paint and the control shows System as selected.
2. **Given** the control, **When** the reader chooses Light, Dark or System, **Then** the
   whole page switches at once, and the choice persists across reloads and across pages on
   the same site.
3. **Given** the reader chose Dark, **When** they reload any page, **Then** no light frame is
   visible before the dark one.
4. **Given** the reader chose System, **When** the OS preference changes while the page is
   open, **Then** the page follows without a reload.
5. **Given** a component docs page, **When** the site is dark, **Then** the embedded preview
   and the fullscreen preview are dark too, and they switch together with the site.
6. **Given** a keyboard or screen-reader user, **When** they reach the control, **Then** it is
   labelled, reachable with Tab, operable with the keyboard and announces the current choice.

---

### User Story 3 - Find the Theming page from where readers already are (Priority: P2)

A reader on any component page, or on the installation page, can reach Theming from the
sidebar's Getting started group, and from the header's Docs navigation.

**Why this priority**: A page that cannot be found is not read. This story is small and
depends on the page existing.

**Independent Test**: From a component page, click Theming in the sidebar; from the home page,
reach it through the header navigation.

**Acceptance Scenarios**:

1. **Given** the components sidebar, **When** the reader opens the Getting started group,
   **Then** Theming is listed after Installation and before Brand, and is marked as current
   when open.
2. **Given** the header, **When** the reader uses the Docs navigation, **Then** Theming is
   reachable from it.

---

### Edge Cases

- Stored choice is missing, corrupted or an unknown value: the site falls back to System.
- Storage is unavailable (private mode, blocked): the control still works for the current
  page load and nothing errors.
- The preview is opened directly in a tab (not embedded): it still honours the stored choice
  and the OS preference like any other page.
- The OS preference changes while the reader has chosen Light or Dark explicitly: nothing
  changes, the explicit choice wins.
- The reader's browser has no clipboard access: the copy control reports failure and the
  snippet remains selectable.
- Printing the Theming page: snippets and the token table are readable in print.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The docs site MUST provide a Theming page at `/docs/theming` covering, in this
  order: the two token layers, overriding colours, changing fonts, the radius scale, dark
  mode, and the relationship between the npm stylesheet and the registry theme item.
- **FR-002**: Every code snippet on the Theming page MUST have a copy control that copies the
  whole snippet and confirms success or reports failure.
- **FR-003**: The Theming page MUST include a token reference table listing every colour token
  the registry items use, with name, role, light default, dark default and a colour swatch for
  each default.
- **FR-004**: The token reference MUST state which tokens come from the base design-system
  layer and which from the MedKit clinical status layer, and MUST repeat the rule that status
  colours are paired with a non-colour cue.
- **FR-005**: The token table's values MUST be derived from the same source the site itself is
  styled with, so the docs cannot drift from the shipped defaults.
- **FR-006**: The site header MUST offer a theme control with exactly three choices: Light,
  Dark and System, showing the current choice.
- **FR-007**: Choosing Light or Dark MUST apply that appearance to the whole site immediately;
  choosing System MUST follow the OS preference and track live changes to it.
- **FR-008**: The choice MUST persist across reloads and pages on the same site, and MUST
  default to System when nothing valid is stored.
- **FR-009**: A page load MUST render in the resolved appearance from the first paint, with no
  visible flash of the other appearance.
- **FR-010**: Embedded component previews and fullscreen previews MUST follow the same
  resolved appearance as the site and switch together with it without a reload.
- **FR-011**: The theme control MUST be keyboard operable, labelled, and expose the current
  choice to assistive technology.
- **FR-012**: The components sidebar's Getting started group MUST link to Theming between
  Installation and Brand; the header's Docs navigation MUST make Theming reachable.
- **FR-013**: The Theming page MUST be reachable from the Installation page by a link in its
  text, where theming is first mentioned or at its end.
- **FR-014**: The Theming page MUST contain no real patient data in its examples (fictional
  only, as everywhere in the repository).

### Key Entities

- **Theme token**: a named design value (colour, font family, radius) with a role, a layer
  (base or clinical status), a light default and a dark default.
- **Theme preference**: the reader's stored choice, one of Light, Dark or System; resolves to
  an appearance (light or dark) using the OS preference when System.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: A developer new to the kit can change the primary colour and the body font of a
  MedKit component in their own project using only the Theming page, in under 10 minutes and
  without editing component code.
- **SC-002**: 100% of colour tokens referenced by registry items appear in the token table
  with both a light and a dark value.
- **SC-003**: Reloading any docs page with Dark chosen shows no light frame; verified by
  capturing the first painted frame in an automated check.
- **SC-004**: Switching the theme control updates the page, the embedded preview and the
  fullscreen preview within one second, without a reload.
- **SC-005**: Theming is reachable in at most two clicks from every page of the docs site.
- **SC-006**: The theme control and the copy controls pass keyboard-only operation and have
  accessible names in automated accessibility checks.

## Assumptions

- The dark defaults already defined for the site are the values the page documents; this
  feature does not redesign the dark palette.
- The Theming page documents the existing status token item; it does not add new registry
  items or theme presets (those are a later feature).
- "Docs navigation" in the header means the existing Docs entry: Theming is reachable from it
  either directly or through the docs pages it leads to. A dropdown is not required.
- The copy control reuses the behaviour the component pages already have for their install
  and usage snippets.
- The theme control lives in the header on every page except the bare preview and fullscreen
  pages, which have no header and follow the site's choice instead.
- Consumers of the npm package and of the registry are both addressed; the page does not
  prescribe one over the other.
