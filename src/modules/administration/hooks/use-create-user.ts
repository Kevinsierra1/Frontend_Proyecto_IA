import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'

import { usersService } from '@/modules/administration/services/users.service'
import { usersKeys } from '@/modules/administration/services/admin.keys'
import type { TUserFormValues } from '@/modules/administration/schemas/user.schema'
import { notify } from '@/shared/utils/notify'

export function useCreateUser() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (values: TUserFormValues) => usersService.create(values),
    onSuccess: async (user) => {
      await queryClient.invalidateQueries({ queryKey: usersKeys.lists() })
      notify.success('Usuario creado correctamente.')
      await navigate(`/admin/users/${user.id}`)
    },
  })
}
