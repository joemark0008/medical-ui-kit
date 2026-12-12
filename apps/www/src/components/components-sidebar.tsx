import { Link } from '@tanstack/react-router'
import { designsOf, docsCategories, docsItems, type DocsCategory } from '@/docs/registry'

const linkClass =
  'text-muted-foreground hover:text-foreground hover:bg-accent focus-visible:ring-ring/50 flex items-center justify-between gap-2 rounded-lg border-l-2 border-transparent px-2.5 py-1.5 text-sm transition-colors focus-visible:ring-[3px] focus-visible:outline-none'
const activeClass = 'bg-accent text-accent-foreground border-primary rounded-l-none font-medium'

export function ComponentsSidebar() {
  return (
    <aside className="md:sticky md:top-20 md:w-56 md:shrink-0 md:self-start">
      <nav aria-label="Components" className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <h2 className="type-eyebrow px-2.5 pb-1">Getting started</h2>
          <ul className="flex flex-col gap-0.5">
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
              <Link to="/docs/brand" className={linkClass} activeProps={{ className: activeClass }}>
                Brand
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
                <span className="text-muted-foreground font-mono text-xs">{docsItems.length}</span>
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
  const items = docsItems.filter((item) => item.category === category.id && !item.designOf)
  if (items.length === 0) return null
  return (
    <div className="flex flex-col gap-1">
      <h2 className="type-eyebrow px-2.5 pb-1">{category.title}</h2>
      <ul className="flex flex-col gap-0.5">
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
            <DesignLinks name={item.name} />
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Alternative designs, indented under the base item. */
function DesignLinks({ name }: { name: string }) {
  const designs = designsOf(name)
  if (designs.length === 0) return null
  return (
    <ul className="mt-0.5 ml-3 flex flex-col gap-0.5 border-l pl-1">
      {designs.map((design) => (
        <li key={design.name}>
          <Link
            to="/components/$name"
            params={{ name: design.name }}
            className={linkClass}
            activeProps={{ className: activeClass }}
          >
            {design.design ?? design.title}
          </Link>
        </li>
      ))}
    </ul>
  )
}
