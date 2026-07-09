import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router'

import { authService } from '@/modules/auth/services/auth.service'
import { useAuthStore } from '@/shared/store/auth.store'

export function useLogout() {
  const navigate = useNavigate()
  const clearSession = useAuthStore((state) => state.clearSession)

  return useMutation({
    mutationFn: () => authService.logout(),
    onSettled: () => {
      clearSession()
      void navigate('/login', { replace: true })
    },
    meta: {
      silent: true,
    },
  })
}
