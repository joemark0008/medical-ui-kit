import { Link, createFileRoute } from '@tanstack/react-router'
import { Badge } from '@/components/ui/badge'
import { docsItems } from '@/docs/registry'

export const Route = createFileRoute('/components/')({ component: ComponentsIndex })

function ComponentsIndex() {
  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Components</h1>
        <p className="text-muted-foreground">
          Every item in the {`@medkit`} registry. Pick one from the sidebar or the list below.
        </p>
      </header>
      <ul className="grid gap-4 lg:grid-cols-2">
        {docsItems.map((item) => (
          <li key={item.name}>
            <Link
              to="/components/$name"
              params={{ name: item.name }}
              className="hover:bg-accent focus-visible:ring-ring/50 block rounded-xl border p-4 transition-colors focus-visible:ring-[3px] focus-visible:outline-none"
            >
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-semibold">{item.title}</h2>
                <Badge variant="outline">{item.type}</Badge>
              </div>
              <p className="text-muted-foreground mt-1 text-sm">{item.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
