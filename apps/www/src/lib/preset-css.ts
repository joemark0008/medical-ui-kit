/**
 * Turns one theme preset (its `cssVars` from registry.json) into a stylesheet. Pure and
 * import-free on purpose: `scripts/build-presets.mjs` runs it under Node for the docs site's
 * `presets.css` and the npm package's `themes/<name>.css`, and the docs show its output.
 */
export interface PresetVars {
  light: Record<string, string>
  dark: Record<string, string>
}

export type PresetFlavour = 'site' | 'npm'

function declarations(vars: Record<string, string>): string {
  return Object.entries(vars)
    .map(([name, value]) => `  --${name}: ${value};`)
    .join('\n')
}

/**
 * `site`: scoped to `html[data-preset="<name>"]`, so the docs can switch palettes at runtime.
 * `npm`: `:root` and `.dark`, a drop-in replacement for the default `theme.css`.
 */
export function presetCss(name: string, vars: PresetVars, flavour: PresetFlavour): string {
  const [light, dark] =
    flavour === 'site'
      ? [`[data-preset="${name}"]`, `.dark[data-preset="${name}"]`]
      : [':root', '.dark']
  const header =
    flavour === 'npm'
      ? `/* @medkit/theme-${name}: base tokens for light (:root) and dark (.dark). Generated from registry.json; the clinical status tokens come from medkit-theme. */\n`
      : ''
  return `${header}${light} {\n${declarations(vars.light)}\n}\n\n${dark} {\n${declarations(vars.dark)}\n}\n`
}
