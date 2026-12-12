import { Outlet, createFileRoute } from '@tanstack/react-router'
import { ComponentsSidebar } from '@/components/components-sidebar'

export const Route = createFileRoute('/components')({ component: ComponentsLayout })

function ComponentsLayout() {
  return (
    <div className="flex flex-col gap-8 md:flex-row md:gap-10">
      <ComponentsSidebar />
      <div className="min-w-0 flex-1">
        <Outlet />
      </div>
    </div>
  )
}
