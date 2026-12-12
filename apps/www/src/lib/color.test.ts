import { describe, expect, it } from 'vitest'
import {
  contrast,
  hexToHsl,
  hexToRgb,
  hslToHex,
  isHex,
  mix,
  normalizeHex,
  rgbToHex,
  shade,
  tint,
  withLightness,
} from './color'

describe('color', () => {
  it('validates and normalizes hex', () => {
    expect(isHex('#0F766E')).toBe(true)
    expect(isHex('0f766e')).toBe(true)
    expect(isHex('#fff')).toBe(false)
    expect(isHex('teal')).toBe(false)
    expect(normalizeHex('0F766E')).toBe('#0f766e')
  })

  it('round-trips rgb and hsl', () => {
    expect(hexToRgb('#0f766e')).toEqual({ r: 15, g: 118, b: 110 })
    expect(rgbToHex({ r: 15, g: 118, b: 110 })).toBe('#0f766e')
    const hsl = hexToHsl('#0f766e')
    expect(Math.round(hsl.h)).toBe(175)
    expect(hslToHex(hsl)).toBe('#0f766e')
    expect(hslToHex(hexToHsl('#ffffff'))).toBe('#ffffff')
    expect(hslToHex(hexToHsl('#000000'))).toBe('#000000')
  })

  it('computes WCAG contrast', () => {
    expect(contrast('#000000', '#ffffff')).toBeCloseTo(21, 5)
    expect(contrast('#ffffff', '#0f766e')).toBeGreaterThan(4.5)
  })

  it('mixes, shades and tints', () => {
    expect(mix('#000000', '#ffffff', 0.5)).toBe('#808080')
    expect(shade('#ffffff', 1)).toBe('#000000')
    expect(tint('#000000', 1)).toBe('#ffffff')
    expect(mix('#102030', '#102030', 0.3)).toBe('#102030')
  })

  it('changes lightness and keeps the hue', () => {
    const lighter = withLightness('#0f766e', 0.7)
    expect(Math.round(hexToHsl(lighter).h)).toBe(175)
    expect(hexToHsl(lighter).l).toBeCloseTo(0.7, 2)
  })
})
