import { createFileRoute } from '@tanstack/react-router'
import { LocationsPage } from '@/feature/locations'

export const Route = createFileRoute('/_public/locations')({ component: LocationsPage })
