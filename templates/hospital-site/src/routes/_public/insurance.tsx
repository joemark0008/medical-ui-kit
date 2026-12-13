import { createFileRoute } from '@tanstack/react-router'
import { InsurancePage } from '@/feature/insurance'

export const Route = createFileRoute('/_public/insurance')({ component: InsurancePage })
