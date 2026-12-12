import { Link } from '@tanstack/react-router'
import { Coffee, ExternalLink } from 'lucide-react'
import { Logo } from '@/components/logo'
import { ThemeToggle } from '@/components/theme-toggle'
import { Button } from '@/components/ui/button'
import { site } from '@/site'

const nav = [
  { to: '/docs/installation', label: 'Docs' },
  { to: '/components', label: 'Components' },
  { to: '/docs/theming', label: 'Theming' },
  { to: '/docs/brand', label: 'Brand' },
] as const

export function SiteHeader() {
  return (
    <header className="bg-background/90 sticky top-0 z-40 border-b backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4 sm:gap-6 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5 font-semibold tracking-tight">
          <Logo />
          <span>{site.name}</span>
          <span className="type-eyebrow hidden sm:inline">registry</span>
        </Link>
        <nav aria-label="Main" className="flex min-w-0 items-center gap-0.5 text-sm sm:gap-1">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg px-2 py-1.5 whitespace-nowrap transition-colors sm:px-2.5"
              activeProps={{ className: 'text-foreground bg-accent' }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <ThemeToggle />
          <Button asChild variant="ghost" size="sm" aria-label="Buy me a coffee">
            <a href={site.sponsor} target="_blank" rel="noreferrer">
              <Coffee aria-hidden="true" data-icon="inline-start" />
              <span className="hidden sm:inline">Buy me a coffee</span>
            </a>
          </Button>
          <Button asChild variant="ghost" size="sm" aria-label="GitHub repository">
            <a href={site.github} target="_blank" rel="noreferrer">
              <span className="hidden sm:inline">GitHub</span>
              <ExternalLink aria-hidden="true" data-icon="inline-end" />
            </a>
          </Button>
        </div>
      </div>
    </header>
  )
}
