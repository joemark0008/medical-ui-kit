import { useEffect, useState } from 'react'

export interface AsyncState<T> {
  data?: T
  loading: boolean
  error?: Error
  reload: () => void
}

/**
 * Runs an async loader whenever its key changes. A tiny stand-in for a data library: the
 * previous data stays available while the next request runs (`loading` says so).
 */
export function useAsync<T>(load: () => Promise<T>, key: string): AsyncState<T> {
  const [tick, setTick] = useState(0)
  const request = `${key}#${tick}`
  const [settled, setSettled] = useState<{ request: string; data?: T; error?: Error }>({
    request: '',
  })
  useEffect(() => {
    let active = true
    load().then(
      (data) => active && setSettled({ request, data }),
      (error: unknown) =>
        active &&
        setSettled({ request, error: error instanceof Error ? error : new Error('Failed') }),
    )
    return () => {
      active = false
    }
    // The request string identifies the load; the loader itself is recreated on every render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [request])
  const current = settled.request === request
  return {
    data: settled.data,
    loading: !current,
    error: current ? settled.error : undefined,
    reload: () => setTick((t) => t + 1),
  }
}
