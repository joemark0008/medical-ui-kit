import { Siren } from 'lucide-react'

/** The strip above the header: the emergency line, in the critical tone with the word. */
export function EmergencyBanner({ phone }: { phone: string }) {
  return (
    <div
      role="region"
      aria-label="Emergency"
      className="bg-medkit-critical text-background text-sm"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-3 gap-y-1 px-4 py-1.5 sm:px-6">
        <span className="flex items-center gap-1.5 font-semibold">
          <Siren aria-hidden="true" className="size-4" />
          Emergency?
        </span>
        <span>
          Call{' '}
          <a href={`tel:${phone.replace(/\s+/g, '')}`} className="font-semibold underline">
            {phone}
          </a>{' '}
          or walk in. The emergency department is open 24 hours.
        </span>
      </div>
    </div>
  )
}
