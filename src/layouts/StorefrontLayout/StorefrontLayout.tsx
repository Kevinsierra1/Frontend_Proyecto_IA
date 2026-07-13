import { Link, Outlet } from 'react-router'
import { GlassWater, LogOut, Package, ShoppingCart, User } from 'lucide-react'

import { Button } from '@/components/ui/button'
import { BottlePattern } from '@/shared/components/decorative'
import { cartItemCount, useCartStore } from '@/shared/store/cart.store'
import { useCustomerAuthStore } from '@/shared/store/customerAuth.store'
import { useCustomerLogout } from '@/modules/storefront/hooks'
import { ChatWidget } from '@/modules/storefront/components/ChatWidget'

export function StorefrontLayout() {
  const items = useCartStore((state) => state.items)
  const customer = useCustomerAuthStore((state) => state.customer)
  const isAuthenticated = useCustomerAuthStore((state) => state.isAuthenticated)
  const logout = useCustomerLogout()

  const itemCount = cartItemCount(items)

  return (
    <div className="flex min-h-svh flex-col bg-background">
      <BottlePattern />

      <header className="sticky top-0 z-10 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <Link to="/tienda" className="flex items-center gap-2">
            <GlassWater className="size-6 text-premium" aria-hidden="true" />
            <span className="text-lg font-semibold tracking-tight text-foreground">SmartLiquor</span>
          </Link>

          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <>
                <Button asChild variant="ghost" size="icon" aria-label="Mis pedidos">
                  <Link to="/tienda/pedidos">
                    <Package className="size-5" />
                  </Link>
                </Button>
                <span className="hidden text-sm text-muted-foreground sm:inline">
                  Hola, {customer?.firstName}
                </span>
                <Button variant="ghost" size="icon" aria-label="Cerrar sesión" onClick={logout}>
                  <LogOut className="size-5" />
                </Button>
              </>
            ) : (
              <Button asChild variant="ghost" size="icon" aria-label="Iniciar sesión">
                <Link to="/tienda/login">
                  <User className="size-5" />
                </Link>
              </Button>
            )}

            <Button asChild variant="ghost" size="icon" className="relative" aria-label="Carrito">
              <Link to="/tienda/carrito">
                <ShoppingCart className="size-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1 flex size-4 items-center justify-center rounded-full bg-primary text-[10px] font-medium text-primary-foreground">
                    {itemCount > 9 ? '9+' : itemCount}
                  </span>
                )}
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t px-6 py-4 text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} SmartLiquor · Tu licorera de confianza
      </footer>

      <ChatWidget />
    </div>
  )
}
