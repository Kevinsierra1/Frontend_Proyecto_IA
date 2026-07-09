import { Outlet } from 'react-router'

export function BlankLayout() {
  return (
    <div className="min-h-svh bg-background">
      <Outlet />
    </div>
  )
}
