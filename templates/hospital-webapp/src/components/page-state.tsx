import type { ReactNode } from 'react'
import { Skeleton } from '@/components/ui/skeleton'

/** Loading placeholder for a page body. */
export function PageLoading({ rows = 3 }: { rows?: number }) {
  return (
    <div className="space-y-3" aria-busy="true" aria-live="polite">
      <span className="sr-only">Loading</span>
      {Array.from({ length: rows }, (_, i) => (
        <Skeleton key={i} className="h-24 w-full" />
      ))}
    </div>
  )
}

/** A short message in place of a page body ("Patient not found"). */
export function PageMessage({ children }: { children: ReactNode }) {
  return <p className="text-muted-foreground py-12 text-center text-sm">{children}</p>
}
