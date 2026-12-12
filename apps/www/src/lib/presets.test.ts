import { describe, expect, it } from 'vitest'
import { DEFAULT_PRESET, findPreset, isPresetName, presetNames, presets } from './presets'
import { colorTokens } from './tokens'

/** WCAG 2 relative luminance of a #rrggbb colour. */
function luminance(hex: string): number {
  const channel = (i: number) => {
    const c = parseInt(hex.slice(i, i + 2), 16) / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }
  return 0.2126 * channel(1) + 0.7152 * channel(3) + 0.0722 * channel(5)
}

function contrast(a: string, b: string): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x)
  return (hi + 0.05) / (lo + 0.05)
}

function hue(hex: string): number {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
  const max = Math.max(r, g, b)
  const min = Math.min(r, g, b)
  const d = max - min
  if (d === 0) return 0
  let h = max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4
  h *= 60
  return h < 0 ? h + 360 : h
}

function hueDistance(a: string, b: string): number {
  const d = Math.abs(hue(a) - hue(b)) % 360
  return Math.min(d, 360 - d)
}

const baseTokens = colorTokens.filter((token) => token.layer === 'base')
const statusTokens = colorTokens.filter((token) => token.layer === 'status')
const statusMain = statusTokens.filter((token) => !token.name.endsWith('-soft'))

/**
 * Floor for the hue distance between a preset's primary and each status colour. The house
 * teal sits 26° from the normal green and is told apart by lightness and saturation, so 25°
 * is the lowest a preset may go; nothing new should sit closer to a status hue than that.
 */
const MIN_HUE_DISTANCE = 25

/** Text/background pairs that must read at AA (4.5:1). */
const pairs = [
  ['foreground', 'background'],
  ['card-foreground', 'card'],
  ['primary-foreground', 'primary'],
  ['muted-foreground', 'background'],
  ['accent-foreground', 'accent'],
] as const

describe('presets', () => {
  it('lists teal, navy, warm and slate with the default first', () => {
    expect(presetNames).toEqual(['teal', 'navy', 'warm', 'slate'])
    expect(presetNames[0]).toBe(DEFAULT_PRESET)
    expect(isPresetName('navy')).toBe(true)
    expect(isPresetName('neon')).toBe(false)
    expect(() => findPreset('navy')).not.toThrow()
  })

  it('has a title and a purpose for each', () => {
    for (const preset of presets) {
      expect(preset.title).toMatch(/theme$/i)
      expect(preset.description.length).toBeGreaterThan(20)
    }
  })

  it.each(presets.map((preset) => [preset.name, preset] as const))(
    '%s defines every base token for light and dark and no status token',
    (_name, preset) => {
      const names = baseTokens.map((token) => token.name).sort()
      expect(Object.keys(preset.light).sort()).toEqual(names)
      expect(Object.keys(preset.dark).sort()).toEqual(names)
      for (const value of [...Object.values(preset.light), ...Object.values(preset.dark)]) {
        expect(value).toMatch(/^#[0-9a-f]{6}$/)
      }
    },
  )

  it('teal is exactly the house palette in tokens.css', () => {
    const teal = findPreset('teal')
    for (const token of baseTokens) {
      expect(teal.light[token.name]).toBe(token.light)
      expect(teal.dark[token.name]).toBe(token.dark)
    }
  })

  it.each(
    presets.flatMap((preset) => [
      [preset.name, 'light', preset.light] as const,
      [preset.name, 'dark', preset.dark] as const,
    ]),
  )('%s %s meets AA contrast on text pairs', (_name, _mode, vars) => {
    for (const [text, background] of pairs) {
      expect(
        contrast(vars[text], vars[background]),
        `${text} on ${background}`,
      ).toBeGreaterThanOrEqual(4.5)
    }
  })

  it.each(
    presets.flatMap((preset) => [
      [preset.name, 'light', preset.light] as const,
      [preset.name, 'dark', preset.dark] as const,
    ]),
  )('%s %s primary keeps its hue distance from every status colour', (_name, mode, vars) => {
    for (const status of statusMain) {
      const statusValue = mode === 'light' ? status.light : status.dark
      expect(
        hueDistance(vars.primary, statusValue),
        `primary vs ${status.name}`,
      ).toBeGreaterThanOrEqual(MIN_HUE_DISTANCE)
    }
  })
})
