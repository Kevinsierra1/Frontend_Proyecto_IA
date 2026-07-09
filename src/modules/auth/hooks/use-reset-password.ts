import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router'
import { toast } from 'sonner'

import { authService } from '@/modules/auth/services/auth.service'
import type { IResetPasswordPayload } from '@/modules/auth/types/auth.types'

export function useResetPassword() {
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (payload: IResetPasswordPayload) => authService.resetPassword(payload),
    onSuccess: () => {
      toast.success('Contraseña actualizada correctamente.')
      void navigate('/login', { replace: true })
    },
    meta: {
      silent: true,
    },
  })
}
