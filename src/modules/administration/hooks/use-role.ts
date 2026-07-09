import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router'

import { rolesService } from '@/modules/administration/services/roles.service'
import { rolesKeys } from '@/modules/administration/services/admin.keys'
import type { TRoleFormValues } from '@/modules/administration/schemas/role.schema'
import { notify } from '@/shared/utils/notify'

export function useRole(id: string | undefined) {
  return useQuery({
    queryKey: rolesKeys.detail(id ?? ''),
    queryFn: () => rolesService.getById(id ?? ''),
    enabled: Boolean(id),
  })
}

export function useCreateRole() {
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (values: TRoleFormValues) => rolesService.create(values),
    onSuccess: async (role) => {
      await queryClient.invalidateQueries({ queryKey: rolesKeys.lists() })
      notify.success('Rol creado correctamente.')
      await navigate(`/admin/roles/${role.id}/edit`)
    },
  })
}

export function useUpdateRole(id: string, options: { redirectOnSuccess?: boolean } = {}) {
  const { redirectOnSuccess = true } = options
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (values: TRoleFormValues) => rolesService.update(id, values),
    onSuccess: async (role) => {
      await queryClient.invalidateQueries({ queryKey: rolesKeys.lists() })
      queryClient.setQueryData(rolesKeys.detail(id), role)
      notify.success('Rol actualizado correctamente.')
      if (redirectOnSuccess) {
        await navigate('/admin/roles')
      }
    },
  })
}

export function useDeactivateRole() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: string) => rolesService.deactivate(id),
    onSuccess: async (_data, id) => {
      await queryClient.invalidateQueries({ queryKey: rolesKeys.lists() })
      await queryClient.invalidateQueries({ queryKey: rolesKeys.detail(id) })
      notify.success('Rol desactivado.')
    },
  })
}
