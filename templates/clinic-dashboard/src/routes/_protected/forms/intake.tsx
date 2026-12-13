import { createFileRoute } from '@tanstack/react-router'
import { IntakePage } from '@/feature/intake'

export const Route = createFileRoute('/_protected/forms/intake')({ component: IntakePage })
