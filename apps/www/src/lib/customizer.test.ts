import { describe, expect, it } from 'vitest'
import { contrast } from './color'
import {
  contrastReport,
  darkPrimary,
  defaultDesign,
  deriveTheme,
  derivedTokens,
  designCss,
  designSearch,
  parseDesign,
  previewStyle,
} from './customizer'
import { findPreset } from './presets'
import { colorTokens } from './tokens'

const baseTokenNames = colorTokens
  .filter((token) => token.layer === 'base')
  .map((token) => token.name)
  .sort()

describe('design codec', () => {
  it('defaults to the house look', () => {
    expect(defaultDesign()).toEqual({
      preset: 'teal',
      primary: '#0f766e',
      radius: 'tight',
      sans: 'plex',
      mono: 'plex',
    })
    expect(designSearch(defaultDesign())).toEqual({})
  })

  it('parses a URL with defaults for invalid parts', () => {
    expect(
      parseDesign({
        preset: 'navy',
        primary: '7E22CE',
        radius: 'round',
        sans: 'nope',
        mono: 'system',
      }),
    ).toEqual({ preset: 'navy', primary: '#7e22ce', radius: 'round', sans: 'plex', mono: 'system' })
    expect(parseDesign({ preset: 'neon', primary: 'red' })).toEqual(defaultDesign())
    expect(parseDesign(null)).toEqual(defaultDesign())
  })

  it('round-trips through the search form, omitting defaults', () => {
    const design = parseDesign({ preset: 'warm', primary: '1e40af', radius: 'soft' })
    expect(designSearch(design)).toEqual({ preset: 'warm', primary: '1e40af', radius: 'soft' })
    expect(parseDesign(designSearch(design))).toEqual(design)
  })
})

describe('deriveTheme', () => {
  it('keeps every base token and never emits a status token', () => {
    const theme = deriveTheme(parseDesign({ primary: '7e22ce' }))
    expect(Object.keys(theme.light).sort()).toEqual(baseTokenNames)
    expect(Object.keys(theme.dark).sort()).toEqual(baseTokenNames)
    expect(Object.keys(theme.light).some((key) => key.startsWith('medkit-'))).toBe(false)
  })

  it('reproduces the preset when the primary is the preset primary', () => {
    const theme = deriveTheme(defaultDesign('navy'))
    const navy = findPreset('navy')
    for (const token of baseTokenNames) {
      if ((derivedTokens as readonly string[]).includes(token)) continue
      expect(theme.light[token]).toBe(navy.light[token])
      expect(theme.dark[token]).toBe(navy.dark[token])
    }
    expect(theme.light.primary).toBe(navy.light.primary)
  })

  it('picks readable text on the primary in both modes', () => {
    for (const primary of ['#7e22ce', '#1e40af', '#0f766e', '#334155', '#facc15', '#111111']) {
      const theme = deriveTheme(parseDesign({ primary: primary.slice(1) }))
      const report = contrastReport(theme)
      expect(report.light).toBeGreaterThanOrEqual(3)
      expect(report.dark).toBeGreaterThanOrEqual(3)
      expect(contrast(theme.light['accent-foreground'], theme.light.accent)).toBeGreaterThanOrEqual(
        4.5,
      )
      expect(contrast(theme.dark['accent-foreground'], theme.dark.accent)).toBeGreaterThanOrEqual(
        4.5,
      )
    }
  })

  it('lifts a dark primary for dark mode and keeps a light one', () => {
    expect(darkPrimary('#1e40af')).not.toBe('#1e40af')
    expect(darkPrimary('#7ea2ff')).toBe('#7ea2ff')
  })
})

describe('designCss', () => {
  const design = parseDesign({
    preset: 'slate',
    primary: '1e40af',
    radius: 'round',
    sans: 'system',
  })

  it('writes a pasteable snippet with tokens, radius and fonts', () => {
    const css = designCss(design, 'snippet')
    expect(css).toContain(':root {\n')
    expect(css).toContain('.dark {\n')
    expect(css).toContain('--primary: #1e40af;')
    expect(css).toContain('--radius-xl: 20px;')
    expect(css).toContain('--font-sans: system-ui, sans-serif;')
    expect(css).toContain("--font-mono: 'IBM Plex Mono'")
    expect(css).toContain('@fontsource')
    expect(css).not.toContain('--medkit-')
  })

  it('scopes the site flavour to the custom preset attribute', () => {
    const css = designCss(design, 'site')
    expect(css.startsWith('html[data-preset="custom"] {')).toBe(true)
    expect(css).toContain('html.dark[data-preset="custom"] {')
    expect(css).toContain('--radius-lg: 12px;')
  })

  it('previewStyle sets custom properties for one mode', () => {
    const style = previewStyle(design, 'dark')
    expect(style['--primary']).toBe(deriveTheme(design).dark.primary)
    expect(style['--radius-md']).toBe('8px')
    expect(style['--font-sans']).toBe('system-ui, sans-serif')
  })
})
