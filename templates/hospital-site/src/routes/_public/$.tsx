import { createFileRoute } from '@tanstack/react-router'
import { NotFoundPage } from '@/feature/not-found'

/** Catch-all inside the layout, so unknown paths keep the header and footer. */
export const Route = createFileRoute('/_public/$')({ component: NotFoundPage })
