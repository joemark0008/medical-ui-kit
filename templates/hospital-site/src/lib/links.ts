import type { MouseEvent } from 'react'
import { useNavigate } from '@tanstack/react-router'

/**
 * Routes clicks on internal links (`href` starting with "/") through the router instead of a
 * full page load. MedKit blocks render plain anchors from the `href` fields of their records,
 * so one handler on the layout makes every one of them client-side.
 */
export function useInternalLinks(): (event: MouseEvent<HTMLElement>) => void {
  const navigate = useNavigate()
  return (event) => {
    if (event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const anchor = (event.target as HTMLElement).closest('a[href]')
    if (!(anchor instanceof HTMLAnchorElement)) return
    if (anchor.target && anchor.target !== '_self') return
    const href = anchor.getAttribute('href') ?? ''
    if (!href.startsWith('/') || href.startsWith('//')) return
    event.preventDefault()
    void navigate({ to: href })
  }
}
