import { createFileRoute } from '@tanstack/react-router'
import { TasksPage } from '@/feature/tasks'

export const Route = createFileRoute('/_protected/tasks')({ component: TasksPage })
