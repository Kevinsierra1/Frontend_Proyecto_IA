import { Navigate, Outlet } from 'react-router'

import { useAuthStore } from '@/shared/store/auth.store'

export function GuestGuard() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)

  if (isAuthenticated) {
    return <Navigate to="/" replace />
  }

  return <Outlet />
}
