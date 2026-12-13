import { Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { Section } from '@/components/section'
import { useDocumentTitle } from '@/lib/seo'

export function NotFound() {
  useDocumentTitle('Page not found')
  return (
    <Section className="text-center">
      <p className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">404</p>
      <h1 className="mt-2 text-2xl font-semibold">Page not found</h1>
      <p className="text-muted-foreground mt-2">The page may have moved. Try the home page.</p>
      <Button asChild className="mt-6">
        <Link to="/">Back to home</Link>
      </Button>
    </Section>
  )
}
