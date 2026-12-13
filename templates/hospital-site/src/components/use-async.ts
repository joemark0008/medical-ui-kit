import { useEffect, useState } from 'react'

/** Loads a value from the data layer once per key; pages show their skeleton while it loads. */
export function useAsync<T>(load: () => Promise<T>, key: string): T | undefined {
  const [value, setValue] = useState<{ key: string; value: T }>()
  useEffect(() => {
    let active = true
    void load().then((result) => {
      if (active) setValue({ key, value: result })
    })
    return () => {
      active = false
    }
    // The loader is identified by `key`; a new key loads again.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  return value?.key === key ? value.value : undefined
}
