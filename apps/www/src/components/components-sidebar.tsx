import { useEffect, useId, useMemo, useRef, useState } from 'react'
import { Link, useRouterState } from '@tanstack/react-router'
import { ChevronDown, Search, X } from 'lucide-react'
import { cn } from 'cn'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import {
  designsOf,
  docsCategories,
  docsItems,
  type DocsCategory,
  type DocsItem,
} from '@/docs/registry'

const linkClass =
  'text-muted-foreground hover:text-foreground hover:bg-accent focus-visible:ring-ring/50 flex items-center justify-between gap-2 rounded-lg border-l-2 border-transparent px-2.5 py-1.5 text-sm transition-colors focus-visible:ring-[3px] focus-visible:outline-none'
const activeClass = 'bg-accent text-accent-foreground border-primary rounded-l-none font-medium'

const categoryTitle = new Map(docsCategories.map((category) => [category.id, category.title]))

/** Lower-cased text each item is searched in: title, registry name, export, category, description. */
const haystacks = new Map(
  docsItems.map((item) => [
    item.name,
    [
      item.title,
      item.name,
      item.exportName,
      item.design ?? '',
      categoryTitle.get(item.category) ?? '',
      item.description,
    ]
      .join(' ')
      .toLowerCase(),
  ]),
)

function matches(item: DocsItem, terms: string[]) {
  const text = haystacks.get(item.name) ?? ''
  return terms.every((term) => text.includes(term))
}

/**
 * Names of the items a query keeps. A base item stays when it or one of its designs matches;
 * a design stays when it or its base matches, so a hit is never shown without its parent.
 */
function filterItems(terms: string[]): Set<string> {
  if (terms.length === 0) return new Set(docsItems.map((item) => item.name))
  const self = new Set(docsItems.filter((item) => matches(item, terms)).map((item) => item.name))
  const visible = new Set(self)
  for (const item of docsItems) {
    if (!item.designOf) continue
    if (self.has(item.name)) visible.add(item.designOf)
    if (self.has(item.designOf)) visible.add(item.name)
  }
  return visible
}

export function ComponentsSidebar() {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const navRef = useRef<HTMLElement>(null)
  const listId = useId()
  const pathname = useRouterState({ select: (state) => state.location.pathname })

  const terms = useMemo(() => query.toLowerCase().split(/\s+/).filter(Boolean), [query])
  const searching = terms.length > 0
  const visible = useMemo(() => filterItems(terms), [terms])
  // On small screens the list is folded away until asked for; a query always unfolds it.
  const expanded = open || searching

  // A new page folds the list on small screens (state adjusted during render, as React
  // recommends for derived resets) and brings the current link into view.
  const [seenPathname, setSeenPathname] = useState(pathname)
  if (seenPathname !== pathname) {
    setSeenPathname(pathname)
    setOpen(false)
  }
  useEffect(() => {
    const active = navRef.current?.querySelector<HTMLElement>('a[data-status="active"]')
    active?.scrollIntoView?.({ block: 'nearest' })
  }, [pathname])

  // "/" focuses the search from anywhere on the page that is not already a text field.
  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== '/' || event.metaKey || event.ctrlKey || event.altKey) return
      const target = event.target as HTMLElement | null
      if (target?.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target?.tagName ?? '')) {
        return
      }
      event.preventDefault()
      setOpen(true)
      inputRef.current?.focus()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  function clear() {
    setQuery('')
    inputRef.current?.focus()
  }

  return (
    <aside className="md:sticky md:top-20 md:max-h-[calc(100svh-6.5rem)] md:w-56 md:shrink-0 md:self-start md:overflow-y-auto md:overscroll-contain md:pr-1 md:[scrollbar-width:thin]">
      <div className="bg-background flex flex-col gap-2 pb-3 md:sticky md:top-0 md:z-10 md:pb-2">
        <div className="relative">
          <Search
            aria-hidden="true"
            className="text-muted-foreground pointer-events-none absolute top-1/2 left-2.5 size-4 -translate-y-1/2"
          />
          <Input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search components"
            aria-label="Search components"
            aria-controls={listId}
            autoComplete="off"
            spellCheck={false}
            className="pr-8 pl-8 [&::-webkit-search-cancel-button]:hidden"
          />
          {query ? (
            <button
              type="button"
              onClick={clear}
              aria-label="Clear search"
              className="text-muted-foreground hover:text-foreground focus-visible:ring-ring/50 absolute top-1/2 right-1.5 -translate-y-1/2 rounded-md p-1 transition-colors focus-visible:ring-[3px] focus-visible:outline-none"
            >
              <X aria-hidden="true" className="size-3.5" />
            </button>
          ) : (
            <kbd
              aria-hidden="true"
              className="bg-muted text-muted-foreground pointer-events-none absolute top-1/2 right-2 hidden -translate-y-1/2 rounded border px-1.5 font-mono text-[10px] leading-4 md:inline-block"
            >
              /
            </kbd>
          )}
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => setOpen((value) => !value)}
          className="justify-between md:hidden"
        >
          Browse components
          <ChevronDown
            aria-hidden="true"
            data-icon="inline-end"
            className={cn('transition-transform', expanded && 'rotate-180')}
          />
        </Button>
      </div>

      <nav
        id={listId}
        ref={navRef}
        aria-label="Components"
        className={cn('flex-col gap-6 pb-2 md:flex', expanded ? 'flex' : 'hidden')}
      >
        {searching ? (
          <p role="status" className="text-muted-foreground px-2.5 text-xs">
            {visible.size === 0
              ? `No components match “${query.trim()}”.`
              : `${visible.size} of ${docsItems.length} components`}
          </p>
        ) : (
          <GettingStarted />
        )}

        {docsCategories.map((category) => (
          <CategoryGroup key={category.id} category={category} visible={visible} />
        ))}

        {searching && visible.size === 0 && (
          <Button type="button" variant="outline" size="sm" onClick={clear} className="self-start">
            Show all components
          </Button>
        )}
      </nav>
    </aside>
  )
}

function GettingStarted() {
  return (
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
          <Link to="/docs/theming" className={linkClass} activeProps={{ className: activeClass }}>
            Theming
          </Link>
        </li>
        <li>
          <Link
            to="/docs/customizer"
            className={linkClass}
            activeProps={{ className: activeClass }}
          >
            Customizer
          </Link>
        </li>
        <li>
          <Link to="/docs/ai" className={linkClass} activeProps={{ className: activeClass }}>
            AI tools
          </Link>
        </li>
        <li>
          <Link to="/docs/starters" className={linkClass} activeProps={{ className: activeClass }}>
            Starters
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
  )
}

function CategoryGroup({ category, visible }: { category: DocsCategory; visible: Set<string> }) {
  const items = docsItems.filter(
    (item) => item.category === category.id && !item.designOf && visible.has(item.name),
  )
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
            <DesignLinks name={item.name} visible={visible} />
          </li>
        ))}
      </ul>
    </div>
  )
}

/** Alternative designs, indented under the base item. */
function DesignLinks({ name, visible }: { name: string; visible: Set<string> }) {
  const designs = designsOf(name).filter((design) => visible.has(design.name))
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
