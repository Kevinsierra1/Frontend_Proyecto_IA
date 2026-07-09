import { LayoutDashboard, Store } from 'lucide-react'
import { Link, Outlet } from 'react-router'

import { Button } from '@/components/ui/button'
import { useAuthStore } from '@/shared/store/auth.store'

/**
 * Dedicated full-screen layout for the POS (FDS-006 §2). No sidebar — the
 * cashier stays on one screen for the entire sale flow. Shows the cashier's
 * name and a way back to the regular dashboard shell.
 */
export function POSLayout() {
  const user = useAuthStore((state) => state.user)

  return (
    <div className="flex h-svh flex-col bg-background">
      <header className="flex h-14 shrink-0 items-center justify-between border-b bg-card px-4">
        <div className="flex items-center gap-2">
          <Store className="size-5 text-primary" aria-hidden="true" />
          <span className="text-sm font-semibold text-foreground">SmartLiquor POS</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="text-sm text-muted-foreground">
            {user?.fullName ?? 'Cajero'} <span className="mx-1">·</span> Caja 1
          </span>
          <Button asChild variant="ghost" size="sm" leftIcon={<LayoutDashboard className="size-4" />}>
            <Link to="/dashboard">Salir</Link>
          </Button>
        </div>
      </header>

      <main className="min-h-0 flex-1 overflow-hidden">
        <Outlet />
      </main>
    </div>
  )
}
