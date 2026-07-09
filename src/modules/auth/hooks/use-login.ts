import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'

import { authService } from '@/modules/auth/services/auth.service'
import { useAuthStore } from '@/shared/store/auth.store'
import type { ILoginCredentials } from '@/modules/auth/types/auth.types'

export function useLogin() {
  const navigate = useNavigate()
  const setSession = useAuthStore((state) => state.setSession)

  return useMutation({
    mutationFn: (credentials: ILoginCredentials) => authService.login(credentials),
    onSuccess: (session) => {
      setSession(session)
      toast.success(`Bienvenido, ${session.user.fullName.split(' ')[0]}.`)
      void navigate('/', { replace: true })
    },
    meta: {
      silent: true,
    },
  })
}
