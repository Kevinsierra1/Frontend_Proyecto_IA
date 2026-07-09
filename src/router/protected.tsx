import { Navigate, Outlet, useLocation } from 'react-router'

import { useAuthStore } from '@/shared/store/auth.store'

export function AuthGuard() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const location = useLocation()

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }

  return <Outlet />
}
