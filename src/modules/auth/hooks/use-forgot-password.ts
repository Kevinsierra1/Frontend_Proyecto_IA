import { useMutation } from '@tanstack/react-query'

import { authService } from '@/modules/auth/services/auth.service'
import type { IForgotPasswordPayload } from '@/modules/auth/types/auth.types'

export function useForgotPassword() {
  return useMutation({
    mutationFn: (payload: IForgotPasswordPayload) => authService.forgotPassword(payload),
    meta: {
      silent: true,
    },
  })
}
