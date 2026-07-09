import { useSearchParams } from 'react-router'

import { DEFAULT_ADMIN_PAGE_SIZE } from '@/modules/administration/constants/admin.constants'
import type { IListUsersParams } from '@/modules/administration/services/users.service'
import type { EUserStatus } from '@/modules/administration/types/user.types'

export function useUserQueryParams() {
  const [searchParams, setSearchParams] = useSearchParams()

  const params: IListUsersParams = {
    page: Number(searchParams.get('page') ?? '1'),
    pageSize: Number(searchParams.get('pageSize') ?? String(DEFAULT_ADMIN_PAGE_SIZE)),
    search: searchParams.get('search') ?? '',
    roleId: searchParams.get('roleId'),
    status: (searchParams.get('status') as EUserStatus | null) ?? null,
    createdFrom: searchParams.get('createdFrom'),
    createdTo: searchParams.get('createdTo'),
  }

  const setParams = (patch: Partial<IListUsersParams>) => {
    setSearchParams((previous) => {
      const next = new URLSearchParams(previous)

      for (const [key, value] of Object.entries(patch)) {
        if (value === null || value === undefined || value === '') {
          next.delete(key)
        } else {
          next.set(key, String(value))
        }
      }

      if (!('page' in patch)) {
        next.set('page', '1')
      }

      return next
    })
  }

  return { params, setParams }
}
