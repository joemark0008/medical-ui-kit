import { useEffect, useRef, useState, type ComponentProps, type RefObject } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { SearchIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { CommandDialog } from '@/components/ui/command'
import { Kbd, KbdGroup } from '@/components/ui/kbd'
import {
  PatientSearch,
  patientSearchText,
  type PatientSearchProps,
} from '@/components/patient-search'
import type { Patient } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/*
 * Patient Search, command-palette design: the same controlled contract as `patient-search`
 * (the consumer owns the query and the results; rows, states and keyboard come from the base)
 * behind a trigger button and a Ctrl/⌘ K shortcut, in the shadcn `CommandDialog`. Picking a
 * patient closes the dialog and puts focus back on the trigger, which then names the patient.
 */

/** Words of the trigger and the dialog. The rows and states use `patientSearchText`. */
export const patientSearchDialogText = {
  description: 'Type a name or MRN, then pick a patient with Enter or a click.',
  selected: 'Selected patient',
}

/**
 * Looks of the trigger. A variant changes the surface only; the dialog, rows, states and
 * keyboard are the same in every one. The root (the trigger) carries `data-variant` and
 * `data-dense`. To add a look, add a key here and in `buttonLook`.
 */
export const patientSearchDialogVariants = cva(
  'w-full max-w-sm min-w-0 justify-start gap-2 font-normal',
  {
    variants: {
      variant: {
        /** Outlined, like a search field: the house default for page headers. */
        default: 'bg-background text-muted-foreground',
        /** Muted fill, for toolbars on the card surface. */
        secondary: 'text-muted-foreground',
        /** No frame until hovered, for sidebars and dense shells. */
        ghost: 'text-muted-foreground',
      },
      /** A smaller trigger and one-line result rows. */
      dense: {
        true: '',
        false: '',
      },
    },
    defaultVariants: { variant: 'default', dense: false },
  },
)

export type PatientSearchDialogVariant = NonNullable<
  VariantProps<typeof patientSearchDialogVariants>['variant']
>

const buttonLook: Record<PatientSearchDialogVariant, 'outline' | 'secondary' | 'ghost'> = {
  default: 'outline',
  secondary: 'secondary',
  ghost: 'ghost',
}

/** The base's own props: query, results, states and rows, passed through unchanged. */
type PatientSearchContract = Pick<
  PatientSearchProps,
  | 'results'
  | 'query'
  | 'defaultQuery'
  | 'onQueryChange'
  | 'onSelect'
  | 'recent'
  | 'loading'
  | 'loadingRows'
  | 'emptyMessage'
  | 'minLength'
  | 'maxResults'
  | 'placeholder'
  | 'label'
  | 'highlight'
  | 'now'
  | 'renderResult'
>

export interface PatientSearchDialogProps
  extends
    PatientSearchContract,
    Omit<
      ComponentProps<typeof Button>,
      keyof PatientSearchContract | 'variant' | 'size' | 'asChild'
    >,
    VariantProps<typeof patientSearchDialogVariants> {
  /** Controlled open state of the dialog. Omit to let the trigger and shortcut own it. */
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  /**
   * The letter that opens the dialog with Ctrl (or ⌘ on a Mac), shown as a hint on the
   * trigger. `false` turns the shortcut and the hint off. Defaults to `k`.
   */
  shortcut?: string | false
  /** The patient the trigger names. Omit to show the last one picked here; `null` shows none. */
  selected?: Patient | null
}

function isApple() {
  if (typeof navigator === 'undefined') return false
  return /Mac|iPhone|iPad|iPod/.test(navigator.platform || navigator.userAgent)
}

/** Puts focus back on the trigger once the dialog content has unmounted. */
function ReturnFocus({ to }: { to: RefObject<HTMLButtonElement | null> }) {
  useEffect(() => {
    const target = to
    return () => {
      // Radix finishes its own close handling in a timeout; run after it.
      setTimeout(() => target.current?.focus(), 0)
    }
  }, [to])
  return null
}

export function PatientSearchDialog({
  results,
  query,
  defaultQuery,
  onQueryChange,
  onSelect,
  recent,
  loading,
  loadingRows,
  emptyMessage,
  minLength,
  maxResults,
  placeholder,
  label = patientSearchText.label,
  highlight,
  now,
  renderResult,
  open,
  defaultOpen = false,
  onOpenChange,
  shortcut = 'k',
  selected,
  variant,
  dense,
  className,
  onClick,
  ...props
}: PatientSearchDialogProps) {
  const look: PatientSearchDialogVariant = variant ?? 'default'
  const isDense = dense ?? false
  const triggerRef = useRef<HTMLButtonElement>(null)
  const [innerOpen, setInnerOpen] = useState(defaultOpen)
  const isOpen = open ?? innerOpen
  const [picked, setPicked] = useState<Patient | null>(null)
  const shown = selected === undefined ? picked : selected
  const [apple] = useState(isApple)
  const key = shortcut ? shortcut.toLowerCase() : ''

  function setOpen(next: boolean) {
    if (open === undefined) setInnerOpen(next)
    onOpenChange?.(next)
  }

  // Keep the latest open state and setter for the document listener.
  const latest = useRef({ isOpen, setOpen })
  useEffect(() => {
    latest.current = { isOpen, setOpen }
  })

  useEffect(() => {
    if (!key) return
    function onKeyDown(event: KeyboardEvent) {
      if (!(event.metaKey || event.ctrlKey) || event.altKey || event.shiftKey) return
      if (event.key.toLowerCase() !== key) return
      event.preventDefault()
      latest.current.setOpen(!latest.current.isOpen)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [key])

  function pick(patient: Patient) {
    setPicked(patient)
    onSelect?.(patient)
    setOpen(false)
  }

  return (
    <>
      <Button
        ref={triggerRef}
        type="button"
        data-slot="patient-search-dialog"
        data-variant={look}
        data-dense={isDense || undefined}
        variant={buttonLook[look]}
        size={isDense ? 'sm' : 'default'}
        aria-label={
          shown ? `${patientSearchDialogText.selected}: ${shown.name}, MRN ${shown.mrn}` : undefined
        }
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        aria-keyshortcuts={key ? `${apple ? 'Meta' : 'Control'}+${key.toUpperCase()}` : undefined}
        className={cn(patientSearchDialogVariants({ variant: look, dense: isDense }), className)}
        onClick={(event) => {
          onClick?.(event)
          if (!event.defaultPrevented) setOpen(true)
        }}
        {...props}
      >
        <SearchIcon data-icon="inline-start" aria-hidden="true" />
        {shown ? (
          <span className="flex min-w-0 flex-1 items-baseline gap-2 text-left">
            <span className="text-foreground truncate font-medium" title={shown.name}>
              {shown.name}
            </span>
            <span className="font-mono text-xs">{shown.mrn}</span>
          </span>
        ) : (
          <span className="flex-1 truncate text-left">{label}</span>
        )}
        {key ? (
          <KbdGroup aria-hidden="true" data-slot="patient-search-dialog-shortcut">
            <Kbd>{apple ? '⌘' : 'Ctrl'}</Kbd>
            <Kbd>{key.toUpperCase()}</Kbd>
          </KbdGroup>
        ) : null}
      </Button>
      <CommandDialog
        open={isOpen}
        onOpenChange={setOpen}
        title={label}
        description={patientSearchDialogText.description}
        className="sm:max-w-xl"
      >
        <ReturnFocus to={triggerRef} />
        <PatientSearch
          variant="plain"
          dense={isDense}
          className="p-1"
          results={results}
          query={query}
          defaultQuery={defaultQuery}
          onQueryChange={onQueryChange}
          onSelect={pick}
          recent={recent}
          loading={loading}
          loadingRows={loadingRows}
          emptyMessage={emptyMessage}
          minLength={minLength}
          maxResults={maxResults}
          placeholder={placeholder}
          label={label}
          highlight={highlight}
          now={now}
          renderResult={renderResult}
        />
      </CommandDialog>
    </>
  )
}
