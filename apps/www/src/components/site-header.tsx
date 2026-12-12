import { Link } from '@tanstack/react-router'
import { ExternalLink } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { site } from '@/site'

const nav = [
  { to: '/docs/installation', label: 'Docs' },
  { to: '/components', label: 'Components' },
] as const

export function SiteHeader() {
  return (
    <header className="bg-background/95 sticky top-0 z-40 border-b backdrop-blur">
      <div className="mx-auto flex h-14 max-w-5xl items-center gap-6 px-4 sm:px-6">
        <Link to="/" className="font-semibold tracking-tight">
          {site.name}
        </Link>
        <nav aria-label="Main" className="flex items-center gap-4 text-sm">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-muted-foreground hover:text-foreground transition-colors"
              activeProps={{ className: 'text-foreground' }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto">
          <Button asChild variant="ghost" size="sm">
            <a href={site.github} target="_blank" rel="noreferrer">
              GitHub
              <ExternalLink aria-hidden="true" data-icon="inline-end" />
            </a>
          </Button>
        </div>
      </div>
    </header>
  )
}
