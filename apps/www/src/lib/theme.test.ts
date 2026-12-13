import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import {
  CUSTOM_STORAGE_KEY,
  PRESET_STORAGE_KEY,
  THEME_STORAGE_KEY,
  applyTheme,
  getResolvedTheme,
  readPreference,
  readPreset,
  resolveTheme,
  setCustom,
  setPreference,
  setPreset,
  subscribe,
} from './theme'

/** A controllable stand-in for the OS preference. */
function stubSystemDark(initial: boolean) {
  let matches = initial
  const handlers = new Set<() => void>()
  vi.spyOn(window, 'matchMedia').mockImplementation(
    (media: string) =>
      ({
        matches,
        media,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: (_type: string, handler: () => void) => handlers.add(handler),
        removeEventListener: (_type: string, handler: () => void) => handlers.delete(handler),
        dispatchEvent: () => false,
      }) as unknown as MediaQueryList,
  )
  return {
    set(next: boolean) {
      matches = next
      for (const handler of handlers) handler()
    },
  }
}

beforeEach(() => {
  window.localStorage.clear()
  document.documentElement.classList.remove('dark')
  delete document.documentElement.dataset.preset
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('readPreference', () => {
  it('defaults to system', () => {
    expect(readPreference()).toBe('system')
  })

  it('ignores an unknown stored value', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'sepia')
    expect(readPreference()).toBe('system')
  })

  it('returns system when storage is unavailable', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('blocked')
    })
    expect(readPreference()).toBe('system')
  })
})

describe('resolveTheme', () => {
  it.each([
    ['light', false, 'light'],
    ['light', true, 'light'],
    ['dark', false, 'dark'],
    ['dark', true, 'dark'],
    ['system', false, 'light'],
    ['system', true, 'dark'],
  ] as const)('%s with system dark %s → %s', (preference, systemDark, expected) => {
    expect(resolveTheme(preference, systemDark)).toBe(expected)
  })
})

describe('setPreference', () => {
  it('stores, applies the dark class and notifies subscribers', () => {
    stubSystemDark(false)
    const listener = vi.fn()
    const stop = subscribe(listener)
    setPreference('dark')
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
    expect(document.documentElement).toHaveClass('dark')
    expect(document.documentElement.style.colorScheme).toBe('dark')
    expect(listener).toHaveBeenCalledTimes(1)
    stop()
  })

  it('still applies when storage refuses the write', () => {
    stubSystemDark(false)
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('quota')
    })
    expect(() => setPreference('dark')).not.toThrow()
    expect(document.documentElement).toHaveClass('dark')
  })
})

describe('subscribe', () => {
  it('re-applies when another document changes the stored preference', () => {
    stubSystemDark(false)
    const listener = vi.fn()
    const stop = subscribe(listener)
    window.localStorage.setItem(THEME_STORAGE_KEY, 'dark')
    window.dispatchEvent(new StorageEvent('storage', { key: THEME_STORAGE_KEY, newValue: 'dark' }))
    expect(document.documentElement).toHaveClass('dark')
    expect(listener).toHaveBeenCalledTimes(1)
    stop()
  })

  it('ignores storage events for other keys', () => {
    stubSystemDark(false)
    const listener = vi.fn()
    const stop = subscribe(listener)
    window.dispatchEvent(new StorageEvent('storage', { key: 'other', newValue: 'x' }))
    expect(listener).not.toHaveBeenCalled()
    stop()
  })

  it('follows the OS only while the preference is system', () => {
    const system = stubSystemDark(false)
    const listener = vi.fn()
    const stop = subscribe(listener)
    applyTheme()
    expect(getResolvedTheme()).toBe('light')

    system.set(true)
    expect(document.documentElement).toHaveClass('dark')
    expect(listener).toHaveBeenCalledTimes(1)

    setPreference('light')
    system.set(false)
    system.set(true)
    expect(document.documentElement).not.toHaveClass('dark')
    stop()
  })

  it('stops listening after unsubscribe', () => {
    const system = stubSystemDark(false)
    const listener = vi.fn()
    subscribe(listener)()
    system.set(true)
    window.dispatchEvent(new StorageEvent('storage', { key: THEME_STORAGE_KEY, newValue: 'dark' }))
    expect(listener).not.toHaveBeenCalled()
  })
})

describe('presets', () => {
  it('defaults to teal and ignores unknown values', () => {
    expect(readPreset()).toBe('teal')
    window.localStorage.setItem(PRESET_STORAGE_KEY, 'neon')
    expect(readPreset()).toBe('teal')
    applyTheme()
    expect(document.documentElement.dataset.preset).toBeUndefined()
  })

  it('setPreset stores, marks the document and notifies', () => {
    stubSystemDark(false)
    const listener = vi.fn()
    const stop = subscribe(listener)
    setPreset('navy')
    expect(window.localStorage.getItem(PRESET_STORAGE_KEY)).toBe('navy')
    expect(document.documentElement.dataset.preset).toBe('navy')
    expect(listener).toHaveBeenCalledTimes(1)
    setPreset('teal')
    expect(document.documentElement.dataset.preset).toBeUndefined()
    stop()
  })

  it('follows a preset change from another document', () => {
    stubSystemDark(false)
    const stop = subscribe(() => {})
    window.localStorage.setItem(PRESET_STORAGE_KEY, 'slate')
    window.dispatchEvent(
      new StorageEvent('storage', { key: PRESET_STORAGE_KEY, newValue: 'slate' }),
    )
    expect(document.documentElement.dataset.preset).toBe('slate')
    stop()
  })
})

describe('custom design', () => {
  const css = '[data-preset="custom"] {\n  --primary: #7e22ce;\n}\n'

  it('setCustom stores the design, marks the document and injects its stylesheet', () => {
    stubSystemDark(false)
    setCustom({ primary: '#7e22ce' }, css)
    expect(readPreset()).toBe('custom')
    expect(document.documentElement.dataset.preset).toBe('custom')
    expect(document.getElementById('medkit-custom-theme')?.textContent).toBe(css)
    expect(JSON.parse(window.localStorage.getItem(CUSTOM_STORAGE_KEY)!)).toEqual({
      design: { primary: '#7e22ce' },
      css,
    })
    setPreset('navy')
    expect(document.getElementById('medkit-custom-theme')).toBeNull()
    expect(document.documentElement.dataset.preset).toBe('navy')
  })

  it('custom without a stored design falls back to the default palette', () => {
    window.localStorage.setItem(PRESET_STORAGE_KEY, 'custom')
    expect(readPreset()).toBe('teal')
    window.localStorage.setItem(CUSTOM_STORAGE_KEY, '{not json')
    expect(readPreset()).toBe('teal')
  })
})
