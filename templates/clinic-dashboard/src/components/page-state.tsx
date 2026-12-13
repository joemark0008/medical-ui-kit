import type { ReactNode } from 'react'

/** A loading or empty message that reads as status for screen readers. */
export function PageState({ children }: { children: ReactNode }) {
  return (
    <p role="status" className="text-muted-foreground py-10 text-center text-sm">
      {children}
    </p>
  )
}
