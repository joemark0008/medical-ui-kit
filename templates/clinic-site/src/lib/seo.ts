import { useEffect } from 'react'
import { brand } from '@/data/site'

/** Sets the document title for the page ("Doctors · Sampaguita Family Clinic"). */
export function useDocumentTitle(title?: string) {
  useEffect(() => {
    document.title = title ? `${title} · ${brand.name}` : brand.name
  }, [title])
}
