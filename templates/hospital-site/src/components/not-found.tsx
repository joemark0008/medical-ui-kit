/** The 404 content, shown inside the site layout for unknown pages and missing records. */
export function NotFound() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-20 text-center sm:px-6">
      <p className="text-muted-foreground text-xs font-semibold tracking-wider uppercase">404</p>
      <h1 className="mt-2 text-2xl font-semibold">Page not found</h1>
      <p className="text-muted-foreground mt-2">
        The page may have moved. Try the menu above or go back to the{' '}
        <a href="/" className="underline underline-offset-4">
          home page
        </a>
        .
      </p>
    </div>
  )
}
