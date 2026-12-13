import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/')({
  component: () => (
    <main className="p-8">
      <h1 className="text-xl font-semibold">Sampaguita Family Clinic</h1>
      <p className="text-muted-foreground mt-2 text-sm">Starter skeleton. Pages come next.</p>
    </main>
  ),
})
