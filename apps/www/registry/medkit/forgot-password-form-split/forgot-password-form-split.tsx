import type { ComponentProps, ReactNode } from 'react'
import { cva, type VariantProps } from 'class-variance-authority'
import { ForgotPasswordForm, type ForgotPasswordFormProps } from '@/components/forgot-password-form'
import {
  LoginFormSplitMain,
  LoginFormSplitPanel,
  loginFormSplitLooks,
} from '@/components/login-form-split'
import type { AppBrand } from '@/lib/medkit'
import { cn } from '@/lib/utils'

/**
 * Looks of the page, the same as `login-form-split`. A variant changes the brand panel's
 * surface only: the form, words and behaviour are the same in every one. To add a look, add a
 * key to `loginFormSplitLooks` or here.
 */
export const forgotPasswordFormSplitVariants = cva(loginFormSplitLooks.base, {
  variants: {
    variant: {
      /** Brand panel on the primary colour, the house default. */
      default: loginFormSplitLooks.variant.default,
      /** Brand panel on the muted surface. */
      plain: loginFormSplitLooks.variant.plain,
      /** Brand panel with a border and no fill. */
      outline: loginFormSplitLooks.variant.outline,
    },
    /** Tighter padding and spacing. */
    dense: loginFormSplitLooks.dense,
  },
  defaultVariants: { variant: 'default', dense: false },
})

export type ForgotPasswordFormSplitVariant = NonNullable<
  VariantProps<typeof forgotPasswordFormSplitVariants>['variant']
>

export interface ForgotPasswordFormSplitProps
  extends
    Omit<ComponentProps<'div'>, 'children'>,
    VariantProps<typeof forgotPasswordFormSplitVariants> {
  /** The product, shown large in the brand panel and small above the form. */
  brand: AppBrand
  /** Props of the form (`onSubmit` at least), exactly as `ForgotPasswordForm` takes them. */
  form: Omit<ForgotPasswordFormProps, 'variant' | 'dense' | 'brand'>
  /** Image for the brand panel; decorative, hidden from assistive technology. */
  image?: string
  /** Anything under the tagline in the brand panel (a notice, a quote). */
  children?: ReactNode
  /** Rendered at the bottom of the brand panel (legal links, a version). */
  aside?: ReactNode
  /** Side of the brand panel on wide screens. Defaults to `start`. */
  panel?: 'start' | 'end'
}

/**
 * Split design of the forgot-password page: the product in a full-height brand panel (the one
 * from `login-form-split`) beside `ForgotPasswordForm`, which keeps its fields, states and values. The
 * panel hides on small screens, where the brand name moves above the form.
 */
export function ForgotPasswordFormSplit({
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
}: ForgotPasswordFormSplitProps) {
  const look: ForgotPasswordFormSplitVariant = variant ?? 'default'
  const isDense = dense ?? false

  return (
    <div
      data-slot="forgot-password-form-split"
      data-variant={look}
      data-dense={isDense || undefined}
      className={cn(forgotPasswordFormSplitVariants({ variant: look, dense: isDense }), className)}
      {...props}
    >
      <LoginFormSplitPanel brand={brand} image={image} aside={aside} panel={panel} dense={isDense}>
        {children}
      </LoginFormSplitPanel>
      <LoginFormSplitMain brand={brand}>
        <ForgotPasswordForm {...form} variant="plain" dense={isDense} />
      </LoginFormSplitMain>
    </div>
  )
}
