import type { ComponentProps } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { defaultTriageScaleName, type TriageScale } from '@/components/triage-badge'
import { triageLevelLabel, triageLevels, triageLevelStatus, type TriageLevel } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Triage Badge, scale design: the same `level` and `scale` as `triage-badge`, drawn as the
 * whole five-level scale. The current level's segment is filled in its tone and carries the
 * number; the other levels stay muted; the word follows the scale. Assistive technology hears
 * one image named "Triage level 3 of 5, Urgent"; the scale name is in the tooltip.
 */

/**
 * Looks of the scale. A variant changes the surfaces only: segments, number, word and name are
 * the same in every one. The root carries `data-variant` and `data-dense`. To add a look, add a
 * key here and its three rows in `triageBadgeScaleSegmentVariants`.
 */
export const triageBadgeScaleVariants = cva(
  'inline-flex max-w-full items-center font-semibold tabular-nums align-middle',
  {
    variants: {
      variant: {
        /** Joined segments, the current one filled in its tone: the house look. */
        default: '',
        /** The current segment tinted with a coloured rule, for calm screens. */
        soft: '',
        /** Separate outlined steps, for print and high-contrast boards. */
        outline: '',
      },
      /** Smaller segments for table cells and dense boards. */
      dense: { true: 'gap-1.5 text-[0.625rem]', false: 'gap-2 text-xs' },
    },
    defaultVariants: { variant: 'default', dense: false },
  },
)

/** One segment of the scale: muted unless it is the current level. */
export const triageBadgeScaleSegmentVariants = cva(
  'flex items-center justify-center border leading-none',
  {
    variants: {
      variant: {
        default: 'first:rounded-l-sm last:rounded-r-sm',
        soft: 'first:rounded-l-sm last:rounded-r-sm',
        outline: 'rounded-sm',
      },
      current: {
        true: '',
        false: 'border-border bg-muted text-muted-foreground font-medium',
      },
      status: { critical: '', abnormal: '', normal: '' },
      dense: { true: 'h-4 min-w-4 px-0.5', false: 'h-5 min-w-6 px-1' },
    },
    compoundVariants: [
      {
        variant: 'outline',
        current: false,
        class: 'bg-transparent',
      },
      {
        variant: 'default',
        current: true,
        status: 'critical',
        class: 'border-medkit-critical bg-medkit-critical text-background',
      },
      {
        variant: 'default',
        current: true,
        status: 'abnormal',
        class: 'border-medkit-abnormal bg-medkit-abnormal text-background',
      },
      {
        variant: 'default',
        current: true,
        status: 'normal',
        class: 'border-medkit-normal bg-medkit-normal text-background',
      },
      {
        variant: 'soft',
        current: true,
        status: 'critical',
        class: 'border-medkit-critical/50 bg-medkit-critical-soft text-medkit-critical',
      },
      {
        variant: 'soft',
        current: true,
        status: 'abnormal',
        class: 'border-medkit-abnormal/50 bg-medkit-abnormal-soft text-medkit-abnormal',
      },
      {
        variant: 'soft',
        current: true,
        status: 'normal',
        class: 'border-medkit-normal/50 bg-medkit-normal-soft text-medkit-normal',
      },
      {
        variant: 'outline',
        current: true,
        status: 'critical',
        class: 'border-medkit-critical text-medkit-critical border-2',
      },
      {
        variant: 'outline',
        current: true,
        status: 'abnormal',
        class: 'border-medkit-abnormal text-medkit-abnormal border-2',
      },
      {
        variant: 'outline',
        current: true,
        status: 'normal',
        class: 'border-medkit-normal text-medkit-normal border-2',
      },
    ],
    defaultVariants: { variant: 'default', current: false, dense: false },
  },
)

const wordTone = {
  critical: 'text-medkit-critical',
  abnormal: 'text-medkit-abnormal',
  normal: 'text-medkit-normal',
} as const

export type TriageBadgeScaleVariant = NonNullable<
  VariantProps<typeof triageBadgeScaleVariants>['variant']
>

export interface TriageBadgeScaleProps
  extends Omit<ComponentProps<'span'>, 'children'>, VariantProps<typeof triageBadgeScaleVariants> {
  level: TriageLevel
  /** Local words and scale name; defaults to ESI. */
  scale?: TriageScale
  /** Hide the word visually (a column header already names it); the name still states it. */
  showLabel?: boolean
}

/** "Triage level 3 of 5, Urgent": the accessible name of the scale. */
export function triageBadgeScaleName(level: TriageLevel, scale?: TriageScale): string {
  const word = scale?.labels?.[level] || triageLevelLabel[level]
  return `Triage level ${level} of ${triageLevels.length}, ${word}`
}

export function TriageBadgeScale({
  level,
  scale,
  showLabel = true,
  variant,
  dense,
  className,
  ...props
}: TriageBadgeScaleProps) {
  const look: TriageBadgeScaleVariant = variant ?? 'default'
  const isDense = dense ?? false
  const status = triageLevelStatus[level]
  const word = scale?.labels?.[level] || triageLevelLabel[level]
  const name = scale?.name || defaultTriageScaleName

  return (
    <span
      role="img"
      aria-label={triageBadgeScaleName(level, scale)}
      title={`${name} level ${level}, ${word}`}
      data-slot="triage-badge-scale"
      data-variant={look}
      data-dense={isDense || undefined}
      data-level={level}
      data-status={status}
      className={cn(triageBadgeScaleVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <span
        data-slot="triage-badge-scale-segments"
        className={cn('flex shrink-0', look === 'outline' ? 'gap-0.5' : '[&>*+*]:-ml-px')}
      >
        {triageLevels.map((step) => (
          <span
            key={step}
            data-slot="triage-badge-scale-segment"
            data-level={step}
            data-current={step === level || undefined}
            className={cn(
              triageBadgeScaleSegmentVariants({
                variant: look,
                current: step === level,
                status: triageLevelStatus[step],
                dense: isDense,
              }),
              step === level && 'relative z-10',
            )}
          >
            {step}
          </span>
        ))}
      </span>
      {showLabel ? (
        <span data-slot="triage-badge-scale-word" className={cn('min-w-0', wordTone[status])}>
          {word}
        </span>
      ) : null}
    </span>
  )
}
