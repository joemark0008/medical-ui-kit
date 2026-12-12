# Feature Specification: Theme customizer

**Feature Branch**: `025-theme-customizer`

**Created**: 2026-12-12

**Status**: Implemented 2026-12-12

**Input**: User description: "Theme customizer page for the docs site at /docs/customizer ... Linked from the Theming page's Presets section and the sidebar's Getting started group." (full text in the conversation that created this spec)

## User Scenarios & Testing _(mandatory)_

### User Story 1 - Design a theme and copy the CSS (Priority: P1)

A developer wants MedKit in their brand colour without learning the token system. On the
customizer they start from a preset, pick a primary colour, a radius scale and fonts, watch
real components update as they change things, and copy one CSS snippet to paste into their
stylesheet. The snippet carries everything the preview showed, for light and dark.

**Why this priority**: it turns the Theming page's reference into a tool and is the reason
the customizer exists.

**Independent Test**: pick Navy, set the primary to a brand colour, choose Round and the
system fonts; the preview updates at each step; copy the snippet into a fresh project and
the component looks like the preview.

**Acceptance Scenarios**:

1. **Given** the customizer, **When** it opens, **Then** it shows the Default preset with the
   house primary, Tight radius and the house fonts, and the preview matches the site.
2. **Given** any control, **When** the reader changes it, **Then** the preview updates at once
   in the appearance currently in force, and the CSS snippet changes with it.
3. **Given** a chosen primary, **Then** the dependent tokens (text on primary, pressed state,
   focus ring, accent and its text, first chart colour, sidebar primary and accent set) are
   derived for both modes, and the status colours are untouched.
4. **Given** a primary whose text contrast fails AA in either mode, **When** shown, **Then** a
   plain-words warning names the mode and the ratio, and the snippet is still produced.
5. **Given** the snippet, **When** copied, **Then** it holds the light and dark overrides, the
   radius lines and the font lines, with a note on loading non-system fonts.

---

### User Story 2 - Try the design on the whole site (Priority: P2)

The reader applies their design to the docs site to see every page and component in it,
then resets to the preset they started from. The header's palette menu shows Custom while
the design is in force. The design persists across pages and reloads with no flash.

**Why this priority**: the preset preview already does this for shipped palettes; extending
it to a custom design is the natural next step and reuses the same path.

**Independent Test**: apply a design, open a component page: it and its preview are in the
design; reload: still in it; choose Reset: the preset returns.

**Acceptance Scenarios**:

1. **Given** a design, **When** Apply to this site is chosen, **Then** every page, embedded
   preview and fullscreen view uses it until Reset or another palette is chosen.
2. **Given** a design in force, **When** the header palette menu opens, **Then** Custom is
   listed and marked, and choosing Default or a preset ends the custom design.
3. **Given** a design in force, **When** any page reloads, **Then** it renders in the design
   from the first paint.

---

### User Story 3 - Share a design by link (Priority: P2)

The reader copies the page address and sends it; the recipient opens the same design, with
the same preset, primary, radius and fonts, ready to tweak or copy.

**Why this priority**: design review happens between people; a link is the cheapest way to
hand a design over.

**Independent Test**: set controls, copy the address, open it in a private window: the same
controls and preview appear.

**Acceptance Scenarios**:

1. **Given** the customizer, **When** a control changes, **Then** the page address reflects
   the full state without adding history entries for every keystroke.
2. **Given** an address with a malformed or unknown value, **When** opened, **Then** the
   customizer falls back to the default for that value and still works.

---

### Edge Cases

- Hex field with an invalid value: the last valid colour stays, the field shows an error
  state, nothing else breaks.
- Very light or very dark primary: both text colours fail AA; the warning says so and the
  snippet still generates.
- A custom design stored from an older version with missing fields: missing fields take the
  defaults; nothing errors.
- The customizer is opened while a preset is previewed on the site: the preset becomes the
  starting point.
- Storage unavailable: Apply works for the current page load; the warning is silent.

## Requirements _(mandatory)_

### Functional Requirements

- **FR-001**: The docs site MUST provide a customizer page at `/docs/customizer` with
  controls for starting preset, primary colour (visual picker and hex field), radius scale
  (Tight, Soft, Round), text font (house or system) and mono font (house or system).
- **FR-002**: The page MUST show a live preview of real components (patient banner, vitals
  card, patient table, buttons, badges) that updates immediately, with a light/dark switch
  for the preview that does not change the site's appearance.
- **FR-003**: From the chosen primary the customizer MUST derive, for light and dark:
  primary-foreground (the better of white or ink by contrast), primary-active, ring, accent,
  accent-foreground, chart-1, sidebar-primary, sidebar-primary-foreground, sidebar-accent,
  sidebar-accent-foreground and sidebar-ring. All other tokens come from the starting preset.
  Status tokens are never emitted.
- **FR-004**: The page MUST show the contrast ratio of text on primary for both modes with a
  pass or fail word against 4.5:1 and a plain-words warning on failure.
- **FR-005**: The page MUST offer a copyable CSS snippet with the light overrides, the dark
  overrides, the radius lines and the font lines, and a comment on loading fonts that are
  not system fonts.
- **FR-006**: Apply to this site MUST store the design and apply it to every page, preview
  and fullscreen view before first paint; Reset MUST return to the chosen preset.
- **FR-007**: The header palette menu MUST show a Custom entry, marked while a design is in
  force; choosing any other entry ends the design.
- **FR-008**: The customizer's state MUST be encoded in the page address, read on load with
  defaults for missing or invalid parts, and updated without adding history entries.
- **FR-009**: The customizer MUST be linked from the Theming page's Presets section and from
  the components sidebar's Getting started group.
- **FR-010**: Preview data MUST be fictional, as everywhere in the repository.

### Key Entities

- **Design**: starting preset, primary colour, radius scale, text font, mono font.
- **Derived theme**: the token values for light and dark computed from a design.

## Success Criteria _(mandatory)_

### Measurable Outcomes

- **SC-001**: A developer produces a complete, pasteable theme for their brand colour in
  under three minutes without reading the token reference.
- **SC-002**: Preview updates within 100 ms of a control change; the snippet always matches
  the preview (same derived values).
- **SC-003**: Every derived theme keeps the six status tokens unchanged and passes the same
  structural check as presets (all base tokens present in both modes).
- **SC-004**: A shared link reproduces the design exactly on another machine.
- **SC-005**: Applying a design updates the whole site, previews and fullscreen within one
  second, and reloads show no frame in the previous palette.

## Assumptions

- Fonts offered are those that need no download on the docs site: the house fonts and the
  system families. The snippet tells the consumer how to load the house fonts.
- The radius scales map to fixed sets of values for the existing radius tokens.
- Derivation rules are simple and documented (tints and shades of the primary); the page is
  a starting point, not a colour-science tool.
- The custom design is stored like a preset choice; it is per browser, not an account.
