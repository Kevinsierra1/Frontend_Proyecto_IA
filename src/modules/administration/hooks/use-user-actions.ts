import { useMutation, useQueryClient } from '@tanstack/react-query'

import { usersService } from '@/modules/administration/services/users.service'
import { usersKeys } from '@/modules/administration/services/admin.keys'
import { notify } from '@/shared/utils/notify'

export function useResetUserPassword() {
  return useMutation({
    mutationFn: (id: string) => usersService.resetPassword(id),
    onSuccess: () => {
      notify.success('Se envió un enlace para restablecer la contraseña.')
    },
  })
}

function useUserStatusMutation(action: (id: string) => Promise<void>, successMessage: string) {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: action,
    onSuccess: async (_data, id) => {
      await queryClient.invalidateQueries({ queryKey: usersKeys.lists() })
      await queryClient.invalidateQueries({ queryKey: usersKeys.detail(id) })
      notify.success(successMessage)
    },
  })
}

export function useBlockUser() {
  return useUserStatusMutation((id) => usersService.block(id), 'Usuario bloqueado.')
}

export function useActivateUser() {
  return useUserStatusMutation((id) => usersService.activate(id), 'Usuario activado.')
}

export function useDeactivateUser() {
  return useUserStatusMutation((id) => usersService.deactivate(id), 'Usuario desactivado.')
}
