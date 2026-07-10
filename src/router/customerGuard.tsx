import { Navigate, Outlet, useLocation } from 'react-router'

import { useCustomerAuthStore } from '@/shared/store/customerAuth.store'

/** Protects only storefront checkout/order-history — the catalog/cart stay public. Independent of
 * `AuthGuard` (staff): a customer session never grants access to admin routes and vice versa. */
export function CustomerAuthGuard() {
  const isAuthenticated = useCustomerAuthStore((state) => state.isAuthenticated)
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/tienda/login" replace state={{ from: location }} />
  }

  return <Outlet />
}
