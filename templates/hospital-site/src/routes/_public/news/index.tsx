import { createFileRoute } from '@tanstack/react-router'
import { NewsPage } from '@/feature/news/list'

export const Route = createFileRoute('/_public/news/')({ component: NewsPage })
