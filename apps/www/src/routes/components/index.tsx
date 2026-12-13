import { Link, createFileRoute } from '@tanstack/react-router'
import { Badge } from '@/components/ui/badge'
import { designsOf, docsCategories, pageItems } from '@/docs/registry'

export const Route = createFileRoute('/components/')({ component: ComponentsIndex })

function ComponentsIndex() {
  return (
    <div className="flex flex-col gap-8">
      <header className="flex flex-col gap-2">
        <p className="type-eyebrow">Registry · {`@medkit`}</p>
        <h1 className="type-display">Components</h1>
        <p className="text-muted-foreground max-w-prose">
          Every item in the registry. Pick one from the sidebar or the list below.
        </p>
      </header>
      {docsCategories.map((category) => {
        const items = pageItems.filter((item) => item.category === category.id)
        if (items.length === 0) return null
        return (
          <section key={category.id} className="flex flex-col gap-3">
            <h2 className="type-eyebrow">{category.title}</h2>
            <ul className="grid gap-4 lg:grid-cols-2">
              {items.map((item) => (
                <li key={item.name}>
                  <Link
                    to="/components/$name"
                    params={{ name: item.name }}
                    className="bg-card hover:border-primary/40 focus-visible:ring-ring/50 flex h-full flex-col gap-2 rounded-xl border p-4 transition-colors focus-visible:ring-[3px] focus-visible:outline-none"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-semibold">{item.title}</h3>
                      <Badge variant="outline">
                        {designsOf(item.name).length > 0
                          ? `${designsOf(item.name).length + 1} designs`
                          : item.type}
                      </Badge>
                    </div>
                    <p className="text-muted-foreground text-sm">{item.description}</p>
                    <code className="text-muted-foreground mt-auto font-mono text-xs">
                      @medkit/{item.name}
                    </code>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )
      })}
    </div>
  )
}
