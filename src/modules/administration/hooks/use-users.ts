import { keepPreviousData, useQuery } from '@tanstack/react-query'

import { usersService, type IListUsersParams } from '@/modules/administration/services/users.service'
import { usersKeys } from '@/modules/administration/services/admin.keys'

export function useUsers(params: IListUsersParams) {
  return useQuery({
    queryKey: usersKeys.list(params),
    queryFn: () => usersService.list(params),
    placeholderData: keepPreviousData,
  })
}

export function useRoleOptions() {
  return useQuery({
    queryKey: usersKeys.roleOptions,
    queryFn: () => usersService.getRoleOptions(),
  })
}
