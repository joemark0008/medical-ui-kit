import { createFileRoute } from '@tanstack/react-router'
import { FaqPage } from '@/feature/faq'

export const Route = createFileRoute('/_public/faq')({ component: FaqPage })
