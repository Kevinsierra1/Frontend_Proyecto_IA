import { useMutation } from '@tanstack/react-query'
import { useLocation, useNavigate } from 'react-router'
import { toast } from 'sonner'

import { storefrontAuthService } from '@/modules/storefront/services/storefrontAuth.service'
import { useChatStore } from '@/shared/store/chat.store'
import { useCustomerAuthStore } from '@/shared/store/customerAuth.store'
import type { ILoginCustomerPayload } from '@/modules/storefront/types/storefront.types'

export function useCustomerLogin() {
  const navigate = useNavigate()
  const location = useLocation()
  const setSession = useCustomerAuthStore((state) => state.setSession)

  return useMutation({
    mutationFn: (payload: ILoginCustomerPayload) => storefrontAuthService.login(payload),
    onSuccess: (session) => {
      setSession(session)
      // A different customer may have been chatting on this same tab/session before — never let
      // their conversation (or the chatbot's server-side state tied to that sessionId) leak in.
      useChatStore.getState().resetConversation()
      toast.success(`Bienvenido, ${session.firstName}.`)
      const from = (location.state as { from?: { pathname: string; search: string } } | null)?.from
      void navigate(from ? `${from.pathname}${from.search}` : '/tienda', { replace: true })
    },
    meta: {
      silent: true,
    },
  })
}
