import { useNavigate } from 'react-router'

import { useChatStore } from '@/shared/store/chat.store'
import { useCustomerAuthStore } from '@/shared/store/customerAuth.store'

/** No backend endpoint to call — customer refresh tokens have no server-side revoke exposed yet
 * (mirrors the "no /storefront/auth/refresh" gap). Logging out is purely a local session clear. */
export function useCustomerLogout() {
  const navigate = useNavigate()
  const clearSession = useCustomerAuthStore((state) => state.clearSession)

  return () => {
    clearSession()
    // Whoever logs in next on this tab (guest or a different customer) must not inherit the
    // previous customer's chat transcript or the chatbot's server-side state for that sessionId.
    useChatStore.getState().resetConversation()
    void navigate('/tienda', { replace: true })
  }
}
