import type { ComponentProps, ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { LoginForm, type LoginFormProps } from '@/components/login-form'
import type { AppBrand } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Class maps of the split page, shared by every split design (`*-form-split`) so the brand
 * panel looks the same in all of them. A variant changes the brand panel's surface only.
 */
export const loginFormSplitLooks = {
  /** Root grid: one column, two from `lg`. */
  base: 'grid min-h-svh w-full min-w-0 lg:grid-cols-2',
  variant: {
    /** Brand panel on the primary colour, the house default. */
    default:
      '[&>[data-slot=login-form-split-panel]]:bg-primary [&>[data-slot=login-form-split-panel]]:text-primary-foreground',
    /** Brand panel on the muted surface. */
    plain:
      '[&>[data-slot=login-form-split-panel]]:bg-muted [&>[data-slot=login-form-split-panel]]:text-foreground',
    /** Brand panel with a border and no fill. */
    outline:
      '[&>[data-slot=login-form-split-panel]]:border-r [&>[data-slot=login-form-split-panel]]:text-foreground',
  },
  /** Tighter padding and spacing. */
  dense: {
    true: '[&>*]:p-6',
    false: '[&>*]:p-8 lg:[&>*]:p-12',
  },
} as const

/**
 * Looks of the page. A variant changes the brand panel's surface only: the form, words and
 * behaviour are the same in every one. To add a look, add a key here.
 */
export const loginFormSplitVariants = cva(loginFormSplitLooks.base, {
  variants: {
    variant: loginFormSplitLooks.variant,
    dense: loginFormSplitLooks.dense,
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type LoginFormSplitVariant = NonNullable<
  VariantProps<typeof loginFormSplitVariants>['variant']
>

export interface LoginFormSplitProps
  extends Omit<ComponentProps<'div'>, 'children'>, VariantProps<typeof loginFormSplitVariants> {
  /** The product, shown large in the brand panel and small above the form. */
  brand: AppBrand
  /** Props of the form on the right (`onSubmit` at least). */
  form: Omit<LoginFormProps, 'variant' | 'dense' | 'brand'>
  /** Image for the brand panel; decorative, hidden from assistive technology. */
  image?: string
  /** Anything under the tagline in the brand panel (a quote, a notice). */
  children?: ReactNode
  /** Rendered at the bottom of the brand panel (legal links, a version). */
  aside?: ReactNode
  /** Side of the brand panel on wide screens. Defaults to `start`. */
  panel?: 'start' | 'end'
}

/**
 * Split design of the sign-in page: the product in a full-height brand panel with its tagline
 * and optional image beside the sign-in form. Same `LoginForm` and the same values.
 */
export function LoginFormSplit({
  brand,
  form,
  image,
  children,
  aside,
  panel = 'start',
  variant,
  dense,
  className,
  ...props
}: LoginFormSplitProps) {
  const look: LoginFormSplitVariant = variant ?? 'default'
  const isDense = dense ?? false

  return (
    <div
      data-slot="login-form-split"
      data-variant={look}
      data-dense={isDense || undefined}
      className={cn(loginFormSplitVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <LoginFormSplitPanel brand={brand} image={image} aside={aside} panel={panel} dense={isDense}>
        {children}
      </LoginFormSplitPanel>
      <LoginFormSplitMain brand={brand}>
        <LoginForm {...form} variant="plain" dense={isDense} />
      </LoginFormSplitMain>
    </div>
  )
}

export interface LoginFormSplitPanelProps {
  /** The product, shown large with its tagline. */
  brand: AppBrand
  /** Image behind the panel; decorative, hidden from assistive technology. */
  image?: string
  /** Anything under the tagline (a quote, a notice). */
  children?: ReactNode
  /** Rendered at the bottom of the panel (legal links, a version). */
  aside?: ReactNode
  /** Side of the panel on wide screens. Defaults to `start`. */
  panel?: 'start' | 'end'
  /** Smaller tagline. */
  dense?: boolean
}

/**
 * The full-height brand panel of the split pages: name, tagline, optional decorative image,
 * free content and a bottom line. Hidden below `lg`. Put it first inside a root that uses
 * `loginFormSplitLooks`, next to a `LoginFormSplitMain`.
 */
export function LoginFormSplitPanel({
  brand,
  image,
  children,
  aside,
  panel = 'start',
  dense = false,
}: LoginFormSplitPanelProps) {
  const isDense = dense
  const Icon = brand.icon
  return (
    <aside
      data-slot="login-form-split-panel"
      aria-label={brand.name}
      className={cn(
        'relative hidden flex-col justify-between overflow-hidden lg:flex',
        panel === 'end' && 'lg:order-last',
      )}
    >
      {image ? (
        <img
          src={image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover opacity-30"
        />
      ) : null}
      <div className="relative flex items-center gap-2 font-semibold">
        {Icon ? <Icon aria-hidden="true" className="size-6" /> : null}
        <span className={isDense ? 'text-base' : 'text-lg'}>{brand.name}</span>
      </div>
      <div className="relative flex flex-col gap-4">
        {brand.tagline ? (
          <p
            className={cn('max-w-md leading-snug font-semibold', isDense ? 'text-2xl' : 'text-3xl')}
          >
            {brand.tagline}
          </p>
        ) : null}
        {children ? <div className="max-w-md text-sm opacity-90">{children}</div> : null}
      </div>
      <div className="relative text-xs opacity-80">{aside}</div>
    </aside>
  )
}

/**
 * The form side of the split pages: centres its children in a narrow column under the brand
 * name, which shows only below `lg` where the brand panel is hidden.
 */
export function LoginFormSplitMain({ brand, children }: { brand: AppBrand; children: ReactNode }) {
  const Icon = brand.icon
  return (
    <main className="flex items-center justify-center">
      <div className="flex w-full max-w-sm flex-col gap-6">
        <div className="flex items-center gap-2 font-semibold lg:hidden">
          {Icon ? <Icon aria-hidden="true" className="text-primary size-6" /> : null}
          <span>{brand.name}</span>
        </div>
        {children}
      </div>
    </main>
  )
}
