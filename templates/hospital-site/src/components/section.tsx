import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** A home-page band: optional heading, then the block it introduces. */
export function Section({
  id,
  title,
  intro,
  children,
  className,
  muted = false,
}: {
  id?: string
  title?: string
  intro?: ReactNode
  children: ReactNode
  className?: string
  muted?: boolean
}) {
  return (
    <section
      id={id}
      aria-labelledby={title ? `${id ?? 'section'}-title` : undefined}
      className={cn(muted && 'bg-muted/40', className)}
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
        {title ? (
          <div className="mb-8 max-w-2xl">
            <h2 id={`${id ?? 'section'}-title`} className="text-2xl font-semibold tracking-tight">
              {title}
            </h2>
            {intro ? <p className="text-muted-foreground mt-2">{intro}</p> : null}
          </div>
        ) : null}
        {children}
      </div>
    </section>
  )
}
