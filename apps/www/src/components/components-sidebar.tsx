import { Link } from '@tanstack/react-router'
import { Badge } from '@/components/ui/badge'
import { docsCategories, docsItems, type DocsCategory } from '@/docs/registry'

const linkClass =
  'text-muted-foreground hover:text-foreground hover:bg-accent focus-visible:ring-ring/50 flex items-center justify-between gap-2 rounded-md px-2 py-1.5 text-sm transition-colors focus-visible:ring-[3px] focus-visible:outline-none'
const activeClass = 'bg-accent text-foreground font-medium'

export function ComponentsSidebar() {
  return (
    <aside className="md:sticky md:top-20 md:w-56 md:shrink-0 md:self-start">
      <nav aria-label="Components" className="space-y-6">
        <div className="space-y-1">
          <h2 className="px-2 text-xs font-semibold tracking-wide uppercase">Getting started</h2>
          <ul>
            <li>
              <Link
                to="/docs/installation"
                className={linkClass}
                activeProps={{ className: activeClass }}
              >
                Installation
              </Link>
            </li>
            <li>
              <Link
                to="/components"
                activeOptions={{ exact: true }}
                className={linkClass}
                activeProps={{ className: activeClass }}
              >
                All components
                <Badge variant="secondary" className="tabular-nums">
                  {docsItems.length}
                </Badge>
              </Link>
            </li>
          </ul>
        </div>

        {docsCategories.map((category) => (
          <CategoryGroup key={category.id} category={category} />
        ))}
      </nav>
    </aside>
  )
}

function CategoryGroup({ category }: { category: DocsCategory }) {
  const items = docsItems.filter((item) => item.category === category.id)
  if (items.length === 0) return null
  return (
    <div className="space-y-1">
      <h2 className="px-2 text-xs font-semibold tracking-wide uppercase">{category.title}</h2>
      <ul>
        {items.map((item) => (
          <li key={item.name}>
            <Link
              to="/components/$name"
              params={{ name: item.name }}
              className={linkClass}
              activeProps={{ className: activeClass }}
            >
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
