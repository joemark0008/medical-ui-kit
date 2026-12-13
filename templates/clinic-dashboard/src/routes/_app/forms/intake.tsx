import { useState } from 'react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { AppShell } from '@/components/app-shell'
import { IntakeForm } from '@/components/intake-form'
import { Button } from '@/components/ui/button'
import { createIntake } from '@/api'
import { demoNow } from '@/data/schedule'
import type { Patient } from '@/lib/medkit'

export const Route = createFileRoute('/_app/forms/intake')({ component: IntakePage })

function IntakePage() {
  const [created, setCreated] = useState<Patient>()
  return (
    <AppShell
      title="New patient intake"
      crumbs={[{ label: 'Forms' }, { label: 'New patient intake' }]}
    >
      <div className="max-w-3xl">
        {created?.id ? (
          <div role="status" className="bg-card flex flex-col gap-3 rounded-xl border p-6">
            <p className="font-semibold">
              {created.name} is registered as {created.mrn}.
            </p>
            <div className="flex gap-2">
              <Button asChild size="sm">
                <Link to="/patients/$id" params={{ id: created.id }}>
                  Open chart
                </Link>
              </Button>
              <Button size="sm" variant="outline" onClick={() => setCreated(undefined)}>
                Register another
              </Button>
            </div>
          </div>
        ) : (
          <IntakeForm
            privacyHref="/privacy"
            now={demoNow}
            onSubmit={async (values) => {
              setCreated(await createIntake(values))
            }}
          />
        )}
      </div>
    </AppShell>
  )
}
