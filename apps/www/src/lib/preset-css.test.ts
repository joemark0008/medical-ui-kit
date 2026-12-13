import { describe, expect, it } from 'vitest'
import { presetCss } from './preset-css'

const vars = { light: { primary: '#111', ring: '#111' }, dark: { primary: '#eee', ring: '#eee' } }

describe('presetCss', () => {
  it('scopes the site flavour to the data-preset attribute', () => {
    expect(presetCss('navy', vars, 'site')).toBe(
      `[data-preset="navy"] {\n  --primary: #111;\n  --ring: #111;\n}\n\n.dark[data-preset="navy"] {\n  --primary: #eee;\n  --ring: #eee;\n}\n`,
    )
  })

  it('writes :root and .dark with a header for npm', () => {
    const css = presetCss('navy', vars, 'npm')
    expect(css.startsWith('/* @medkit/theme-navy')).toBe(true)
    expect(css).toContain(':root {\n  --primary: #111;')
    expect(css).toContain('.dark {\n  --primary: #eee;')
  })
})
