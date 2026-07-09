import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'

import { usersService } from '@/modules/administration/services/users.service'
import { usersKeys } from '@/modules/administration/services/admin.keys'
import type { TUserFormValues } from '@/modules/administration/schemas/user.schema'
import { notify } from '@/shared/utils/notify'

export function useUpdateUser(id: string) {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (values: TUserFormValues) => usersService.update(id, values),
    onSuccess: async (user) => {
      await queryClient.invalidateQueries({ queryKey: usersKeys.lists() })
      queryClient.setQueryData(usersKeys.detail(id), user)
      notify.success('Usuario actualizado correctamente.')
      await navigate(`/admin/users/${id}`)
    },
  })
}
