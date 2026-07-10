import { useNavigate } from 'react-router'

import { useCustomerAuthStore } from '@/shared/store/customerAuth.store'

/** No backend endpoint to call — customer refresh tokens have no server-side revoke exposed yet
 * (mirrors the "no /storefront/auth/refresh" gap). Logging out is purely a local session clear. */
export function useCustomerLogout() {
  const navigate = useNavigate()
  const clearSession = useCustomerAuthStore((state) => state.clearSession)

  return () => {
    clearSession()
    void navigate('/tienda', { replace: true })
  }
}
