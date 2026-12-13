import type { ComponentProps } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { Badge } from '@/components/ui/badge'
import { triageLevelLabel, triageLevelStatus, type TriageLevel } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/** Words of a local triage scale. Levels without a word fall back to the ESI defaults. */
export interface TriageScale {
  /** Scale name in the tooltip ("MTS level 2, Very urgent"). Defaults to "ESI". */
  name?: string
  labels?: Partial<Record<TriageLevel, string>>
}

export const defaultTriageScaleName = 'ESI'

/**
 * Looks of the badge. `status` comes from the level (`triageLevelStatus` in `@/lib/medkit`) and
 * sets the text and border colour; a variant changes the surface only. `outline` is the status
 * axis alone; `default` adds the soft tint; `solid` fills and inverts the text (its classes win
 * through `cn`). To add a look, add a key and its three status rows.
 */
export const triageBadgeVariants = cva('gap-1 font-semibold tabular-nums', {
  variants: {
    variant: { default: '', solid: '', outline: '' },
    status: {
      critical: 'border-medkit-critical/40 text-medkit-critical',
      abnormal: 'border-medkit-abnormal/40 text-medkit-abnormal',
      normal: 'border-medkit-normal/40 text-medkit-normal',
    },
    /** Smaller, for table cells. */
    dense: { true: 'h-4 px-1.5 text-[0.625rem]', false: '' },
  },
  compoundVariants: [
    { variant: 'default', status: 'critical', class: 'bg-medkit-critical-soft' },
    { variant: 'default', status: 'abnormal', class: 'bg-medkit-abnormal-soft' },
    { variant: 'default', status: 'normal', class: 'bg-medkit-normal-soft' },
    {
      variant: 'solid',
      status: 'critical',
      class: 'border-medkit-critical bg-medkit-critical text-background',
    },
    {
      variant: 'solid',
      status: 'abnormal',
      class: 'border-medkit-abnormal bg-medkit-abnormal text-background',
    },
    {
      variant: 'solid',
      status: 'normal',
      class: 'border-medkit-normal bg-medkit-normal text-background',
    },
  ],
  defaultVariants: { variant: 'default', dense: false },
})

export type TriageBadgeVariant = NonNullable<VariantProps<typeof triageBadgeVariants>['variant']>

export interface TriageBadgeProps
  extends
    Omit<ComponentProps<'span'>, 'children'>,
    Omit<VariantProps<typeof triageBadgeVariants>, 'status'> {
  level: TriageLevel
  /** Local words and scale name; defaults to ESI. */
  scale?: TriageScale
  /** Hide the word visually (a column header already names it); it stays for screen readers. */
  showLabel?: boolean
}

/**
 * Acuity badge: the level number and its word, never colour alone. Reads "Triage level 3,
 * Urgent" to assistive technology; the scale name is in the tooltip.
 */
export function TriageBadge({
  level,
  scale,
  showLabel = true,
  variant,
  dense,
  className,
  ...props
}: TriageBadgeProps) {
  const look: TriageBadgeVariant = variant ?? 'default'
  const isDense = dense ?? false
  const status = triageLevelStatus[level]
  const word = scale?.labels?.[level] || triageLevelLabel[level]
  const name = scale?.name || defaultTriageScaleName

  return (
    <Badge
      variant="outline"
      data-slot="triage-badge"
      data-variant={look}
      data-dense={isDense || undefined}
      data-level={level}
      data-status={status}
      title={`${name} level ${level}, ${word}`}
      className={cn(triageBadgeVariants({ variant: look, status, dense: isDense }), className)}
      {...props}
    >
      <span className="sr-only">Triage level </span>
      <span>{level}</span>
      <span className="sr-only">, </span>
      <span className={showLabel ? undefined : 'sr-only'}>{word}</span>
    </Badge>
  )
}
