import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { describe, expect, it } from 'vitest'
import { colorTokens, parseBlock, parseTokens } from './tokens'

describe('parseTokens', () => {
  it('reads light and dark values for every token', () => {
    const rows = parseTokens(`
      :root {
        --background: #fff;
        --primary: #0f766e;
      }
      .dark {
        --background: #000;
        --primary: #2bb5a8;
      }
    `)
    expect(rows).toEqual([
      { name: 'background', light: '#fff', dark: '#000', layer: 'base', role: expect.any(String) },
      {
        name: 'primary',
        light: '#0f766e',
        dark: '#2bb5a8',
        layer: 'base',
        role: expect.any(String),
      },
    ])
  })

  it('returns nothing for a missing block', () => {
    expect(parseBlock('.other { --a: 1; }', ':root').size).toBe(0)
  })
})

describe('colorTokens (the shipped defaults)', () => {
  it('has a dark value for every light token', () => {
    const missing = colorTokens.filter((row) => !row.dark).map((row) => row.name)
    expect(missing).toEqual([])
  })

  it('has a role for every token', () => {
    const unnamed = colorTokens.filter((row) => !row.role).map((row) => row.name)
    expect(unnamed).toEqual([])
  })

  it('lists the base tokens the components use', () => {
    const names = colorTokens.map((row) => row.name)
    for (const name of ['background', 'card', 'primary', 'muted-foreground', 'border', 'ring']) {
      expect(names).toContain(name)
    }
    expect(colorTokens.find((row) => row.name === 'primary')?.light).toBe('#0f766e')
  })

  it('matches the medkit-theme registry item', () => {
    const registry = JSON.parse(readFileSync(resolve(__dirname, '../../registry.json'), 'utf8'))
    const theme = registry.items.find((item: { name: string }) => item.name === 'medkit-theme')
    const status = colorTokens.filter((row) => row.layer === 'status')
    expect(status.map((row) => row.name).sort()).toEqual(Object.keys(theme.cssVars.light).sort())
    for (const row of status) {
      expect(row.light).toBe(theme.cssVars.light[row.name])
      expect(row.dark).toBe(theme.cssVars.dark[row.name])
    }
  })
})
