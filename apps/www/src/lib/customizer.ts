import { contrast, hexToHsl, isHex, mix, normalizeHex, shade, tint, withLightness } from './color'
import { DEFAULT_PRESET, findPreset, isPresetName, type PresetName } from './presets'

export type RadiusScale = 'tight' | 'soft' | 'round'
export type FontChoice = 'plex' | 'system'

/** What the reader chooses on the customizer; everything else is derived. */
export interface Design {
  preset: PresetName
  /** `#rrggbb`, lower case. */
  primary: string
  radius: RadiusScale
  sans: FontChoice
  mono: FontChoice
}

export interface DerivedTheme {
  light: Record<string, string>
  dark: Record<string, string>
}

const RADIUS_KEYS = ['sm', 'md', 'lg', 'xl', '2xl'] as const

export const radiusScales: Record<RadiusScale, Record<(typeof RADIUS_KEYS)[number], string>> = {
  tight: { sm: '3px', md: '4px', lg: '6px', xl: '10px', '2xl': '12px' },
  soft: { sm: '4px', md: '6px', lg: '8px', xl: '14px', '2xl': '16px' },
  round: { sm: '6px', md: '8px', lg: '12px', xl: '20px', '2xl': '24px' },
}

export const radiusLabels: Record<RadiusScale, string> = {
  tight: 'Tight',
  soft: 'Soft',
  round: 'Round',
}

export const fontStacks: Record<'sans' | 'mono', Record<FontChoice, string>> = {
  sans: {
    plex: "'IBM Plex Sans Variable', 'IBM Plex Sans', system-ui, sans-serif",
    system: 'system-ui, sans-serif',
  },
  mono: {
    plex: "'IBM Plex Mono', ui-monospace, SFMono-Regular, Menlo, monospace",
    system: 'ui-monospace, SFMono-Regular, Menlo, monospace',
  },
}

export const fontLabels: Record<'sans' | 'mono', Record<FontChoice, string>> = {
  sans: { plex: 'IBM Plex Sans', system: 'System sans' },
  mono: { plex: 'IBM Plex Mono', system: 'System mono' },
}

const radiusScaleNames = Object.keys(radiusScales) as RadiusScale[]
const fontChoices: FontChoice[] = ['plex', 'system']

export function isRadiusScale(value: unknown): value is RadiusScale {
  return typeof value === 'string' && (radiusScaleNames as string[]).includes(value)
}

export function isFontChoice(value: unknown): value is FontChoice {
  return typeof value === 'string' && (fontChoices as string[]).includes(value)
}

/** The house look, or a preset's own primary when one is named. */
export function defaultDesign(preset: PresetName = DEFAULT_PRESET): Design {
  return {
    preset,
    primary: findPreset(preset).light.primary,
    radius: 'tight',
    sans: 'plex',
    mono: 'plex',
  }
}

/** A design from loose input (URL search, stored JSON): every invalid part takes its default. */
export function parseDesign(input: Record<string, unknown> | null | undefined): Design {
  const preset = isPresetName(input?.preset) ? input.preset : DEFAULT_PRESET
  const base = defaultDesign(preset)
  return {
    preset,
    primary: isHex(input?.primary) ? normalizeHex(input.primary) : base.primary,
    radius: isRadiusScale(input?.radius) ? input.radius : base.radius,
    sans: isFontChoice(input?.sans) ? input.sans : base.sans,
    mono: isFontChoice(input?.mono) ? input.mono : base.mono,
  }
}

/** The URL form of a design: only what differs from the preset's defaults; hex without `#`. */
export function designSearch(design: Design): Record<string, string> {
  const base = defaultDesign(design.preset)
  const search: Record<string, string> = {}
  if (design.preset !== DEFAULT_PRESET) search.preset = design.preset
  if (design.primary !== base.primary) search.primary = design.primary.slice(1)
  if (design.radius !== base.radius) search.radius = design.radius
  if (design.sans !== base.sans) search.sans = design.sans
  if (design.mono !== base.mono) search.mono = design.mono
  return search
}

/** Of `a` and `b`, the one that reads better on `background`. */
function pickForeground(background: string, a: string, b: string): string {
  return contrast(a, background) >= contrast(b, background) ? a : b
}

/** Tokens the customizer recomputes from the primary; all others come from the preset. */
export const derivedTokens = [
  'primary',
  'primary-foreground',
  'primary-active',
  'ring',
  'accent',
  'accent-foreground',
  'chart-1',
  'sidebar-primary',
  'sidebar-primary-foreground',
  'sidebar-accent',
  'sidebar-accent-foreground',
  'sidebar-ring',
] as const

function derive(
  base: Record<string, string>,
  primary: string,
  mode: 'light' | 'dark',
): Record<string, string> {
  const foreground =
    mode === 'light'
      ? pickForeground(primary, '#ffffff', base.foreground)
      : pickForeground(primary, base.background, '#ffffff')
  const active = mode === 'light' ? shade(primary, 0.14) : tint(primary, 0.12)
  const accent = mix(primary, base.background, mode === 'light' ? 0.88 : 0.72)
  const accentCandidate = mode === 'light' ? shade(primary, 0.3) : tint(primary, 0.45)
  const accentForeground =
    contrast(accentCandidate, accent) >= 4.5 ? accentCandidate : base.foreground
  return {
    ...base,
    primary,
    'primary-foreground': foreground,
    'primary-active': active,
    ring: primary,
    accent,
    'accent-foreground': accentForeground,
    'chart-1': primary,
    'sidebar-primary': primary,
    'sidebar-primary-foreground': foreground,
    'sidebar-accent': accent,
    'sidebar-accent-foreground': accentForeground,
    'sidebar-ring': primary,
  }
}

/** The dark-mode primary: the same hue lifted to a lightness that reads on dark canvases. */
export function darkPrimary(primary: string): string {
  const { l } = hexToHsl(primary)
  return l >= 0.6 ? primary : withLightness(primary, 0.66)
}

/** Every base token for light and dark: the preset's values with the derived ones replaced. */
export function deriveTheme(design: Design): DerivedTheme {
  const preset = findPreset(design.preset)
  return {
    light: derive(preset.light, design.primary, 'light'),
    dark: derive(preset.dark, darkPrimary(design.primary), 'dark'),
  }
}

/** Contrast of text on the primary button, per mode. */
export function contrastReport(theme: DerivedTheme): { light: number; dark: number } {
  return {
    light: contrast(theme.light['primary-foreground'], theme.light.primary),
    dark: contrast(theme.dark['primary-foreground'], theme.dark.primary),
  }
}

function declarations(vars: Record<string, string>): string {
  return Object.entries(vars)
    .map(([name, value]) => `  --${name}: ${value};`)
    .join('\n')
}

/** Radius and font variables as CSS declarations (without a selector). */
function scaleDeclarations(design: Design): Record<string, string> {
  const radius = radiusScales[design.radius]
  return {
    ...Object.fromEntries(RADIUS_KEYS.map((key) => [`radius-${key}`, radius[key]])),
    'font-sans': fontStacks.sans[design.sans],
    'font-mono': fontStacks.mono[design.mono],
  }
}

/**
 * `snippet`: what a consumer pastes after their tokens (`:root`, `.dark`, `@theme inline`).
 * `site`: the same values scoped to `html[data-preset="custom"]` for previewing on the docs.
 */
export function designCss(design: Design, flavour: 'snippet' | 'site'): string {
  const theme = deriveTheme(design)
  const scale = scaleDeclarations(design)
  if (flavour === 'site') {
    // `html[...]` outranks the `:root` and `.dark` token rules whatever the stylesheet order,
    // which matters when the inline script injects this before the site's own CSS.
    return (
      `html[data-preset="custom"] {\n${declarations({ ...theme.light, ...scale })}\n}\n\n` +
      `html.dark[data-preset="custom"] {\n${declarations(theme.dark)}\n}\n`
    )
  }
  const fonts =
    design.sans === 'plex' || design.mono === 'plex'
      ? `/* The house fonts: npm i @fontsource-variable/ibm-plex-sans @fontsource/ibm-plex-mono,\n   then @import them above this block. System fonts need nothing. */\n`
      : ''
  return (
    `/* MedKit custom theme, made at medical-ui-kit.joemarkgimeno.com/docs/customizer.\n` +
    `   Paste after the tokens shadcn init wrote. Status colours come from @medkit/medkit-theme. */\n` +
    `:root {\n${declarations(theme.light)}\n}\n\n` +
    `.dark {\n${declarations(theme.dark)}\n}\n\n` +
    fonts +
    `@theme {\n${declarations(scale)}\n}\n`
  )
}

/** Inline custom properties for a preview wrapper, in one mode. */
export function previewStyle(design: Design, mode: 'light' | 'dark'): Record<string, string> {
  const theme = deriveTheme(design)
  const vars = { ...theme[mode], ...scaleDeclarations(design) }
  return Object.fromEntries(Object.entries(vars).map(([name, value]) => [`--${name}`, value]))
}
