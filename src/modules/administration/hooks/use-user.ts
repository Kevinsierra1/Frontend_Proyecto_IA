import { useQuery } from '@tanstack/react-query'

import { usersService } from '@/modules/administration/services/users.service'
import { usersKeys } from '@/modules/administration/services/admin.keys'

export function useUser(id: string | undefined) {
  return useQuery({
    queryKey: usersKeys.detail(id ?? ''),
    queryFn: () => usersService.getById(id ?? ''),
    enabled: Boolean(id),
  })
}
