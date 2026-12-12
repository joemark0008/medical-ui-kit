import { cn } from '@/lib/utils'

/** MedKit mark: a teal tile with a pulse line. */
export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      aria-hidden="true"
      className={cn('size-7 shrink-0', className)}
      fill="none"
    >
      <rect width="32" height="32" rx="7" className="fill-primary" />
      <path
        d="M6 17h5l2.5-6 4 11 3-8 1.5 3H26"
        className="stroke-primary-foreground"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}
