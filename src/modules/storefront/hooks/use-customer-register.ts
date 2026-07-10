import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'

import { storefrontAuthService } from '@/modules/storefront/services/storefrontAuth.service'
import { useCustomerAuthStore } from '@/shared/store/customerAuth.store'
import type { IRegisterCustomerPayload } from '@/modules/storefront/types/storefront.types'

export function useCustomerRegister() {
  const navigate = useNavigate()
  const setSession = useCustomerAuthStore((state) => state.setSession)

  return useMutation({
    mutationFn: (payload: IRegisterCustomerPayload) => storefrontAuthService.register(payload),
    onSuccess: (session) => {
      setSession(session)
      toast.success(`Cuenta creada. Bienvenido, ${session.firstName}.`)
      void navigate('/tienda', { replace: true })
    },
    meta: {
      silent: true,
    },
  })
}
