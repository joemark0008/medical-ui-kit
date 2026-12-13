import type { ReactNode } from 'react'

/** Title block at the top of an inner page: eyebrow, h1 and an intro line. */
export function PageHeader({
  eyebrow,
  title,
  intro,
  actions,
}: {
  eyebrow?: string
  title: string
  intro?: ReactNode
  actions?: ReactNode
}) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-4 pb-8">
      <div className="max-w-2xl">
        {eyebrow ? (
          <p className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h1>
        {intro ? <p className="text-muted-foreground mt-3 text-base">{intro}</p> : null}
      </div>
      {actions ? <div className="flex flex-wrap gap-2">{actions}</div> : null}
    </div>
  )
}
