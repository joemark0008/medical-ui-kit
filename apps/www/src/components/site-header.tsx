import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { Coffee, ExternalLink, Menu } from 'lucide-react'
import { Logo } from '@/components/logo'
import { ThemeToggle } from '@/components/theme-toggle'
import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { site } from '@/site'

const nav = [
  { to: '/docs/installation', label: 'Docs' },
  { to: '/components', label: 'Components' },
  { to: '/docs/theming', label: 'Theming' },
] as const

export function SiteHeader() {
  return (
    <header className="bg-background/90 sticky top-0 z-40 border-b backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center gap-3 px-4 sm:gap-6 sm:px-6">
        <Link to="/" className="flex shrink-0 items-center gap-2.5 font-semibold tracking-tight">
          <Logo />
          <span>{site.name}</span>
          <span className="type-eyebrow hidden sm:inline">registry</span>
        </Link>
        <nav aria-label="Main" className="hidden min-w-0 items-center gap-1 text-sm md:flex">
          {nav.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className="text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg px-2.5 py-1.5 whitespace-nowrap transition-colors"
              activeProps={{ className: 'text-foreground bg-accent' }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1">
          <ThemeToggle />
          <Button
            asChild
            variant="ghost"
            size="sm"
            aria-label="Buy me a coffee"
            className="hidden md:inline-flex"
          >
            <a href={site.sponsor} target="_blank" rel="noreferrer">
              <Coffee aria-hidden="true" data-icon="inline-start" />
              <span className="hidden lg:inline">Buy me a coffee</span>
            </a>
          </Button>
          <Button
            asChild
            variant="ghost"
            size="sm"
            aria-label="GitHub repository"
            className="hidden md:inline-flex"
          >
            <a href={site.github} target="_blank" rel="noreferrer">
              <span>GitHub</span>
              <ExternalLink aria-hidden="true" data-icon="inline-end" />
            </a>
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  )
}

/** Below md the main nav and the outbound links move into a sheet behind a menu button. */
function MobileNav() {
  const [open, setOpen] = useState(false)
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon-sm" aria-label="Open menu" className="md:hidden">
          <Menu aria-hidden="true" />
        </Button>
      </SheetTrigger>
      <SheetContent side="right" className="w-72">
        <SheetHeader>
          <SheetTitle>{site.name}</SheetTitle>
          <SheetDescription className="sr-only">Site navigation</SheetDescription>
        </SheetHeader>
        <nav aria-label="Mobile" className="flex flex-col gap-1 px-4">
          {nav.map((item) => (
            <SheetClose asChild key={item.to}>
              <Link
                to={item.to}
                className="text-muted-foreground hover:text-foreground hover:bg-accent rounded-lg px-3 py-2 text-base transition-colors"
                activeProps={{ className: 'text-foreground bg-accent' }}
              >
                {item.label}
              </Link>
            </SheetClose>
          ))}
        </nav>
        <div className="mt-auto flex flex-col gap-1 border-t p-4">
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground hover:text-foreground hover:bg-accent flex items-center gap-2 rounded-lg px-3 py-2 transition-colors"
          >
            <ExternalLink aria-hidden="true" className="size-4" />
            GitHub
          </a>
          <a
            href={site.sponsor}
            target="_blank"
            rel="noreferrer"
            className="text-muted-foreground hover:text-foreground hover:bg-accent flex items-center gap-2 rounded-lg px-3 py-2 transition-colors"
          >
            <Coffee aria-hidden="true" className="size-4" />
            Buy me a coffee
          </a>
        </div>
      </SheetContent>
    </Sheet>
  )
}
