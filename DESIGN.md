---
name: MedKit
tagline: Calm clinical
colors:
  canvas: '#f7f6f3'
  surface: '#ffffff'
  surface-soft: '#eef1f0'
  ink: '#16211f'
  ink-muted: '#5c6b68'
  hairline: '#dfe3e0'
  primary: '#0f766e'
  primary-active: '#0b5e58'
  on-primary: '#ffffff'
  accent-wash: '#e6f2ef'
  focus: '#0f766e'
  status-normal: '#1a7f4b'
  status-abnormal: '#b7791f'
  status-critical: '#c53030'
  status-normal-soft: '#e3f3ea'
  status-abnormal-soft: '#fbf0d9'
  status-critical-soft: '#fde8e8'
  destructive: '#c53030'
  dark-canvas: '#101615'
  dark-surface: '#17201e'
  dark-ink: '#eef2f0'
typography:
  display: 'IBM Plex Sans Variable'
  body: 'IBM Plex Sans Variable'
  mono: 'IBM Plex Mono'
rounded:
  xs: 3px
  sm: 4px
  md: 6px
  lg: 8px
  xl: 10px
  pill: 9999px
spacing:
  control-height: 32px
  control-height-sm: 28px
  card-padding: 16px
  section-gap: 48px
---

# MedKit design

## Overview

MedKit is the visual language of a calm clinical workstation: dense enough for a ward list,
quiet enough to read at 3 a.m. Everything on screen is either patient data or a way to act on
it. Decoration is limited to one accent (clinical teal), hairlines, and the three status colours.
Numbers are the heroes: tabular figures everywhere, identifiers in monospace.

## Colors

- **Canvas** `{colors.canvas}`: a warm paper off-white, never pure white, so white cards
  (`{colors.surface}`) read as sheets lying on a desk.
- **Ink** `{colors.ink}` for all primary text; `{colors.ink-muted}` for labels, units and
  secondary text. Labels are small and muted; values are large and ink.
- **Primary** `{colors.primary}` (teal): primary buttons, active navigation, links, focus. Hover
  and pressed darken to `{colors.primary-active}`. On-primary text is white.
- **Accent wash** `{colors.accent-wash}`: ghost-button hover, active sidebar item, selected
  table row. A tint of the primary, never a new hue.
- **Status** is the only other colour family, and it is reserved for clinical state:
  normal `{colors.status-normal}`, abnormal `{colors.status-abnormal}`, critical
  `{colors.status-critical}`, each with a soft tint for tile backgrounds. Status is always
  paired with text ("High", "Critical low") or an icon. Red is never used for anything but
  critical state and destructive actions.
- **Hairlines** `{colors.hairline}`, 1px solid. No shadows below the popover layer.

## Typography

- One family, IBM Plex Sans, for display and body: it has a technical, instrument-like voice
  without feeling cold, and its figures are tabular by default.
- Page titles: 28–36px, weight 600, tracking -0.02em. Section titles: 18–20px, weight 600.
  Card titles: 15px, weight 600. Body 14px/1.5. Labels 12px, weight 500, muted.
- Eyebrow labels (section markers, table group headers): 11px, weight 600, uppercase,
  tracking 0.08em, muted.
- Identifiers (MRN, codes, doses) in IBM Plex Mono, same size as body.
- Numbers use `font-variant-numeric: tabular-nums` everywhere.

## Layout

- Docs: a 224px sidebar rail on the canvas; content on a max-width 1040px column. Component
  previews sit on the canvas inside a hairline frame with a subtle dot grid so white cards stand
  out.
- Clinical screens: cards in a 12-column grid with 16px gutters; a patient banner spans full
  width at the top.
- Density: 32px controls, 28px small controls, 40px table rows, 16px card padding.

## Elevation

- Hairline-only for cards, tables and banners.
- Popovers and dialogs: `0 1px 2px rgb(22 33 31 / 0.06), 0 8px 24px rgb(22 33 31 / 0.10)`.

## Shapes

Radius scale: 3 / 4 / 6 / 8 / 10 px. Buttons and inputs 6px, cards 10px, badges pill. Vital
tiles carry a 3px status bar on the left edge.

## Components

- `button-primary`: teal fill, white text, 6px radius, 32px high, darkens on hover.
- `button-secondary`: canvas fill, hairline border, ink text.
- `button-ghost`: transparent, accent-wash on hover.
- `badge-status`: pill, soft status tint background, status colour text, 11px weight 600.
- `badge-allergy`: pill, critical-soft background, critical text.
- `card`: white, hairline, 10px radius, 16px padding, title row with actions on the right.
- `vital-tile`: white, hairline, left status bar, label 12px muted, value 24px 600 tabular,
  unit 13px muted, status badge below.
- `table`: 40px rows, hairline row dividers, header 11px uppercase eyebrow, hover wash,
  selected row accent-wash with a 2px teal bar on the left.

## Do's and Don'ts

- Do keep one accent. Don't introduce blue, purple or gradients.
- Do use status colours only for clinical state. Don't colour buttons or headings with them.
- Do pair every colour-coded state with words or an icon. Don't rely on colour alone.
- Do use tabular numerals and monospace identifiers. Don't let numbers proportionally shift.
- Do keep shadows for floating layers only. Don't put drop shadows on cards.
- Do keep display type at weight 600 or lighter. Never bold (700+) display type.
- Don't use pure white as the page canvas, and don't use pure black as ink.

## Responsive

Sidebar stacks above content below 768px. Vital tiles go 1 → 2 → 3 columns. Tables scroll
horizontally inside their frame rather than reflowing.

## Known Gaps

- Dark mode is derived from the brand's dark surfaces (`{colors.dark-canvas}`,
  `{colors.dark-surface}`, `{colors.dark-ink}`); it is not a separately designed theme.
- Charts are not yet designed; when they arrive they use the status family plus teal.
