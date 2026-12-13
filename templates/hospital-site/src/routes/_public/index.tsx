import { createFileRoute } from '@tanstack/react-router'
import { HomePage } from '@/feature/home'

export const Route = createFileRoute('/_public/')({ component: HomePage })
