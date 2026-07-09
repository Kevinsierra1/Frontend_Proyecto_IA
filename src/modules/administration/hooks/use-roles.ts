import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { rolesService, type IListRolesParams } from '@/modules/administration/services/roles.service'
import { rolesKeys } from '@/modules/administration/services/admin.keys'

export function useRoles(params: IListRolesParams) {
  return useQuery({
    queryKey: rolesKeys.list(params),
    queryFn: () => rolesService.list(params),
    placeholderData: keepPreviousData,
  })
}
