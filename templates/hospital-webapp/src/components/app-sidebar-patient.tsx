import type { ComponentProps, MouseEvent } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { ArrowLeft, ShieldAlert, ShieldCheck } from 'lucide-react'
import { UserMenu } from '@/components/app-sidebar'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuBadge,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
} from '@/components/ui/sidebar'
import { TooltipProvider } from '@/components/ui/tooltip'
import { formatAge, initials, type AppUser, type NavItem, type Patient } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * App Sidebar, patient design: the chart's sidebar. The patient at the top (avatar, name, MRN,
 * age, sex, an explicit allergy line), the chart's sections with counts, a way back to the
 * list, and the signed-in user. Same `Patient` record as the other patient items. Needs a
 * `SidebarProvider` above it.
 */

export const appSidebarPatientVariants = cva('', {
  variants: {
    variant: {
      /** Flush against the window edge with a border, the house default. */
      default: '',
      /** A floating card with a margin and a shadow. */
      floating: '',
      /** Inset: the page content sits in a rounded panel beside it. */
      inset: '',
    },
    /** Smaller type and shorter rows. */
    dense: {
      true: 'text-xs',
      false: '',
    },
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type AppSidebarPatientVariant = NonNullable<
  VariantProps<typeof appSidebarPatientVariants>['variant']
>

const sidebarVariant: Record<AppSidebarPatientVariant, 'sidebar' | 'floating' | 'inset'> = {
  default: 'sidebar',
  floating: 'floating',
  inset: 'inset',
}

export const patientSexLabel: Record<NonNullable<Patient['sex']>, string> = {
  female: 'Female',
  male: 'Male',
  other: 'Other',
  unknown: 'Sex unknown',
}

export type PatientNavigateHandler = (item: NavItem, event: MouseEvent<HTMLElement>) => void

export interface AppSidebarPatientProps
  extends
    Omit<ComponentProps<typeof Sidebar>, 'variant'>,
    VariantProps<typeof appSidebarPatientVariants> {
  patient: Patient
  /** The chart's sections; `badge` is the count shown after the label. */
  sections?: NavItem[]
  sectionsLabel?: string
  activeId?: string
  onNavigate?: PatientNavigateHandler
  /** Back to the list: a link when `backHref` is given, a button when only `onBack` is. */
  onBack?: (event: MouseEvent<HTMLElement>) => void
  backHref?: string
  backLabel?: string
  user?: AppUser
  userMenu?: NavItem[]
  /** Reference date for the age; defaults to today. */
  now?: Date
  collapsible?: 'icon' | 'offcanvas' | 'none'
}

export function AppSidebarPatient({
  patient,
  sections = [],
  sectionsLabel = 'Chart',
  activeId,
  onNavigate,
  onBack,
  backHref,
  backLabel = 'Back to patients',
  user,
  userMenu = [],
  now,
  collapsible = 'icon',
  variant,
  dense,
  className,
  ...props
}: AppSidebarPatientProps) {
  const look: AppSidebarPatientVariant = variant ?? 'default'
  const isDense = dense ?? false
  const size = isDense ? 'sm' : 'default'
  const age = safeAge(patient.dateOfBirth, now)
  const identity = [patient.mrn, age, patient.sex ? patientSexLabel[patient.sex] : undefined]
    .filter(Boolean)
    .join(' · ')
  const allergyCount = patient.allergies?.length

  return (
    <TooltipProvider delayDuration={0}>
      <Sidebar
        variant={sidebarVariant[look]}
        collapsible={collapsible}
        data-slot="app-sidebar-patient"
        data-variant={look}
        data-dense={isDense || undefined}
        aria-label={`Chart of ${patient.name}`}
        className={cn(appSidebarPatientVariants({ variant: look, dense: isDense }), className)}
        {...props}
      >
        <SidebarHeader>
          <SidebarMenu>
            <SidebarMenuItem>
              <SidebarMenuButton size="lg" asChild tooltip={patient.name}>
                <div>
                  <Avatar className="size-8 rounded-lg">
                    <AvatarImage src={patient.photoUrl} alt="" />
                    <AvatarFallback className="rounded-lg">{initials(patient.name)}</AvatarFallback>
                  </Avatar>
                  <div className="grid flex-1 text-left leading-tight">
                    <h2 className="truncate text-sm font-semibold">{patient.name}</h2>
                    <span className="truncate text-xs">{identity}</span>
                  </div>
                </div>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
          {patient.allergies ? (
            allergyCount === 0 ? (
              <p className="text-muted-foreground flex items-center gap-2 px-2 text-xs group-data-[collapsible=icon]:hidden">
                <ShieldCheck aria-hidden="true" className="text-medkit-normal size-4 shrink-0" />
                No known allergies
              </p>
            ) : (
              <p
                className="text-medkit-abnormal flex items-center gap-2 px-2 text-xs font-medium group-data-[collapsible=icon]:hidden"
                title={patient.allergies.join(', ')}
              >
                <ShieldAlert aria-hidden="true" className="size-4 shrink-0" />
                {allergyCount === 1 ? '1 allergy' : `${allergyCount} allergies`}
                <span className="sr-only">: {patient.allergies.join(', ')}</span>
              </p>
            )
          ) : null}
        </SidebarHeader>

        <SidebarContent role="navigation" aria-label={sectionsLabel}>
          {sections.length > 0 ? (
            <SidebarGroup>
              <SidebarGroupLabel>{sectionsLabel}</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {sections.map((item) => {
                    const active = item.id === activeId
                    const Icon = item.icon
                    const showBadge =
                      item.badge !== undefined && item.badge !== 0 && item.badge !== ''
                    const content = (
                      <>
                        {Icon ? <Icon aria-hidden="true" /> : null}
                        <span>{item.label}</span>
                      </>
                    )
                    return (
                      <SidebarMenuItem key={item.id}>
                        {item.href ? (
                          <SidebarMenuButton
                            asChild
                            isActive={active}
                            tooltip={item.label}
                            size={size}
                          >
                            <a
                              href={item.href}
                              aria-current={active ? 'page' : undefined}
                              aria-disabled={item.disabled || undefined}
                              onClick={(event) => onNavigate?.(item, event)}
                            >
                              {content}
                            </a>
                          </SidebarMenuButton>
                        ) : (
                          <SidebarMenuButton
                            isActive={active}
                            tooltip={item.label}
                            size={size}
                            disabled={item.disabled}
                            aria-current={active ? 'page' : undefined}
                            onClick={(event) => onNavigate?.(item, event)}
                          >
                            {content}
                          </SidebarMenuButton>
                        )}
                        {showBadge ? (
                          <SidebarMenuBadge aria-label={`${item.badge} ${item.label}`}>
                            {item.badge}
                          </SidebarMenuBadge>
                        ) : null}
                      </SidebarMenuItem>
                    )
                  })}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          ) : null}
        </SidebarContent>

        <SidebarFooter>
          <SidebarMenu>
            {onBack || backHref ? (
              <SidebarMenuItem>
                {backHref ? (
                  <SidebarMenuButton asChild tooltip={backLabel} size={size}>
                    <a href={backHref} onClick={onBack}>
                      <ArrowLeft aria-hidden="true" />
                      <span>{backLabel}</span>
                    </a>
                  </SidebarMenuButton>
                ) : (
                  <SidebarMenuButton tooltip={backLabel} size={size} onClick={onBack}>
                    <ArrowLeft aria-hidden="true" />
                    <span>{backLabel}</span>
                  </SidebarMenuButton>
                )}
              </SidebarMenuItem>
            ) : null}
            {user ? (
              <>
                {onBack || backHref ? <SidebarSeparator className="mx-0" /> : null}
                <SidebarMenuItem>
                  <UserMenu user={user} items={userMenu} onNavigate={onNavigate} />
                </SidebarMenuItem>
              </>
            ) : null}
          </SidebarMenu>
        </SidebarFooter>
        {collapsible === 'none' ? null : <SidebarRail />}
      </Sidebar>
    </TooltipProvider>
  )
}

/** Age text, or nothing when the date of birth is malformed. */
function safeAge(dateOfBirth: Patient['dateOfBirth'], now?: Date): string | undefined {
  try {
    return formatAge(dateOfBirth, now)
  } catch {
    return undefined
  }
}
