import type { MouseEvent, ReactNode } from 'react'
import { useRouter } from '@tanstack/react-router'
import { Footer } from '@/layout/Footer'
import { Header } from '@/layout/Header'

/**
 * Header, main and footer around every page. Internal links inside the MedKit blocks are plain
 * anchors; one click handler turns them into client-side navigations so the app never reloads.
 */
export function SiteLayout({ children }: { children: ReactNode }) {
  const router = useRouter()

  function onClick(event: MouseEvent<HTMLElement>) {
    if (event.defaultPrevented || event.button !== 0) return
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const anchor = (event.target as HTMLElement).closest('a')
    if (!anchor || anchor.target === '_blank' || anchor.hasAttribute('download')) return
    const href = anchor.getAttribute('href')
    if (!href || !href.startsWith('/') || href.startsWith('//')) return
    event.preventDefault()
    void router.navigate({ href })
  }

  return (
    <div className="flex min-h-svh flex-col" onClick={onClick}>
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
