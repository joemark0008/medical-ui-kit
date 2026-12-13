import { useState } from 'react'
import { createFileRoute, redirect, useNavigate } from '@tanstack/react-router'
import { Hospital } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { readSession, signIn } from '@/lib/session'

export const Route = createFileRoute('/sign-in')({
  beforeLoad: () => {
    if (readSession()) throw redirect({ to: '/' })
  },
  component: SignInPage,
})

function SignInPage() {
  const navigate = useNavigate()
  const [name, setName] = useState('')
  return (
    <main className="bg-muted/40 flex min-h-svh items-center justify-center p-6">
      <Card className="w-full max-w-sm">
        <CardHeader className="items-center text-center">
          <Hospital aria-hidden="true" className="text-primary size-8" />
          <CardTitle>
            <h1 className="text-lg font-semibold">San Lorenzo General Hospital</h1>
          </CardTitle>
          <CardDescription>
            Starter app. Sign-in is a mock: any name works and nothing is sent anywhere.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form
            className="grid gap-3"
            onSubmit={(event) => {
              event.preventDefault()
              signIn(name)
              void navigate({ to: '/' })
            }}
          >
            <label className="grid gap-1 text-sm font-medium">
              Your name
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Dr. Liwayway Magsaysay"
                autoComplete="name"
              />
            </label>
            <label className="grid gap-1 text-sm font-medium">
              Password
              <Input type="password" autoComplete="current-password" placeholder="anything" />
            </label>
            <Button type="submit">Sign in</Button>
          </form>
        </CardContent>
      </Card>
    </main>
  )
}
