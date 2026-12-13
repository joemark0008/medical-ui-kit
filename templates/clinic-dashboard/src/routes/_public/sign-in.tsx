import { createFileRoute, redirect } from '@tanstack/react-router'
import { SignInPage } from '@/feature/auth/sign-in'

export const Route = createFileRoute('/_public/sign-in')({
  beforeLoad: ({ context }) => {
    if (context.auth.getUser()) throw redirect({ to: '/' })
  },
  component: SignInPage,
})
