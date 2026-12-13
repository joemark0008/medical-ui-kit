import { useEffect } from 'react'

export const siteName = 'San Lorenzo General Hospital'

/** Sets the document title for the page: "<title> · San Lorenzo General Hospital". */
export function useDocumentTitle(title?: string): void {
  useEffect(() => {
    document.title = title ? `${title} · ${siteName}` : siteName
  }, [title])
}
