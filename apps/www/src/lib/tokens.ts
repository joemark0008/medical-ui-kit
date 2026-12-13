import tokensCss from '@/styles/tokens.css?raw'

/** One colour token of the design system with both of its defaults. */
export interface TokenRow {
  /** Without the leading dashes, e.g. `primary`, `medkit-critical`. */
  name: string
  light: string
  dark: string
  /** `status` for the clinical status tokens the medkit-theme item ships; `base` otherwise. */
  layer: 'base' | 'status'
  /** What the token is for, in plain words; empty when the role map below lacks it. */
  role: string
}

/** Plain-words role of every token in tokens.css; a test fails when one is missing here. */
export const tokenRoles: Record<string, string> = {
  background: 'Page canvas behind everything',
  foreground: 'Primary text',
  card: 'Cards, tables, panels',
  'card-foreground': 'Text on cards',
  popover: 'Menus, popovers, tooltips',
  'popover-foreground': 'Text in popovers',
  primary: 'The one accent: buttons, links, active navigation, selection',
  'primary-foreground': 'Text on primary',
  'primary-active': 'Primary when hovered or pressed',
  secondary: 'Secondary buttons and chips',
  'secondary-foreground': 'Text on secondary',
  muted: 'Quiet fills: table headers, skeletons, code',
  'muted-foreground': 'Labels, units, secondary text',
  accent: 'Hover and selected rows, active nav',
  'accent-foreground': 'Text on accent',
  destructive: 'Destructive actions and errors (not clinical status)',
  border: 'Hairlines',
  input: 'Input borders',
  ring: 'Focus ring',
  'chart-1': 'First chart series (vitals line)',
  'chart-2': 'Second chart series',
  'chart-3': 'Third chart series',
  'chart-4': 'Fourth chart series',
  'chart-5': 'Fifth chart series',
  sidebar: 'App sidebar canvas',
  'sidebar-foreground': 'Sidebar text',
  'sidebar-primary': 'Sidebar accent (brand, active item marker)',
  'sidebar-primary-foreground': 'Text on sidebar primary',
  'sidebar-accent': 'Sidebar hover and active item fill',
  'sidebar-accent-foreground': 'Text on sidebar accent',
  'sidebar-border': 'Sidebar hairlines',
  'sidebar-ring': 'Sidebar focus ring',
  'medkit-normal': 'Within range; always with the word "Normal"',
  'medkit-abnormal': 'Outside the reference range; with "High", "Low" or "Abnormal"',
  'medkit-critical': 'Beyond the critical bound; with "Critical"',
  'medkit-normal-soft': 'Tint behind a normal status',
  'medkit-abnormal-soft': 'Tint behind an abnormal status',
  'medkit-critical-soft': 'Tint behind a critical status',
}

/** `--name: value;` pairs inside the first `selector { ... }` block of the stylesheet. */
export function parseBlock(css: string, selector: string): Map<string, string> {
  const values = new Map<string, string>()
  const start = css.indexOf(`${selector} {`)
  if (start === -1) return values
  const end = css.indexOf('}', start)
  const block = css.slice(start, end === -1 ? undefined : end)
  for (const match of block.matchAll(/--([\w-]+)\s*:\s*([^;]+);/g)) {
    values.set(match[1], match[2].trim())
  }
  return values
}

export function parseTokens(css: string): TokenRow[] {
  const light = parseBlock(css, ':root')
  const dark = parseBlock(css, '.dark')
  return [...light.entries()].map(([name, value]) => ({
    name,
    light: value,
    dark: dark.get(name) ?? '',
    layer: name.startsWith('medkit-') ? 'status' : 'base',
    role: tokenRoles[name] ?? '',
  }))
}

/** The site's own defaults, read from `src/styles/tokens.css` so the docs cannot drift. */
export const colorTokens: TokenRow[] = parseTokens(tokensCss)
