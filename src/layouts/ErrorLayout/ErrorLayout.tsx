import { Outlet } from 'react-router'
import { GlassWater } from 'lucide-react'

export function ErrorLayout() {
  return (
    <div className="flex min-h-svh flex-col items-center justify-center gap-10 bg-background px-6 py-12">
      <div className="flex items-center gap-2">
        <GlassWater className="size-6 text-premium" aria-hidden="true" />
        <span className="text-lg font-semibold tracking-tight">SmartLiquor ERP</span>
      </div>
      <Outlet />
    </div>
  )
}
