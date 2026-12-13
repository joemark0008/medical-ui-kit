import type { ComponentProps, ReactNode } from 'react'
import { cn } from '@/lib/utils'

/** A page band: consistent width and vertical rhythm for every block on the site. */
export function Section({ className, children, ...props }: ComponentProps<'div'>) {
  return (
    <div
      className={cn('mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-14', className)}
      {...props}
    >
      {children}
    </div>
  )
}

/** Title block at the top of an inner page. */
export function PageHeading({
  eyebrow,
  title,
  intro,
  children,
}: {
  eyebrow?: string
  title: string
  intro?: ReactNode
  children?: ReactNode
}) {
  return (
    <header className="flex flex-col gap-2">
      {eyebrow ? (
        <p className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
      {intro ? <p className="text-muted-foreground max-w-2xl text-base">{intro}</p> : null}
      {children}
    </header>
  )
}
